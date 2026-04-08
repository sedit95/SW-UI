import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  Pagination,
  Paper,
  Snackbar,
  Stack,
  Typography,
  Divider,
  Chip,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import SummarySection from "../components/summary/SummarySection";
import ProductFilters from "../components/filters/ProductFilters";
import ProductTable from "../components/table/ProductTable";
import ProductDialog from "../components/dialogs/ProductDialog";
import DeleteConfirmDialog from "../components/dialogs/DeleteConfirmDialog";
import StockActionDialog from "../components/dialogs/StockActionDialog";
import dashboardService from "../services/dashboardService";
import productService from "../services/productService";
import stockService from "../services/stockService";
import type { DashboardSummary } from "../types/models/dashboard";
import type {
  ProductFormModel,
  ProductListItem,
} from "../types/models/product";
import { DEFAULT_COMPANY_ID, DEFAULT_PAGE_SIZE } from "../utils/constants";

const DEFAULT_WAREHOUSE_ID = 1;
const DEFAULT_STORAGE_LOCATION_ID = 1;

const SmartWarehousePage = () => {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [summaryLoading, setSummaryLoading] = useState<boolean>(true);
  const [summaryError, setSummaryError] = useState<string>("");

  const [products, setProducts] = useState<ProductListItem[]>([]);
  const [productsLoading, setProductsLoading] = useState<boolean>(true);
  const [productsError, setProductsError] = useState<string>("");

  const [page, setPage] = useState<number>(1);
  const [pageSize] = useState<number>(DEFAULT_PAGE_SIZE);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [totalCount, setTotalCount] = useState<number>(0);

  const [searchText, setSearchText] = useState<string>("");
  const [appliedSearchText, setAppliedSearchText] = useState<string>("");

  const [productDialogOpen, setProductDialogOpen] = useState<boolean>(false);
  const [productDialogMode, setProductDialogMode] = useState<"create" | "edit">(
    "create"
  );
  const [productDialogLoading, setProductDialogLoading] =
    useState<boolean>(false);
  const [editingProduct, setEditingProduct] = useState<ProductFormModel | null>(
    null
  );

  const [deleteDialogOpen, setDeleteDialogOpen] = useState<boolean>(false);
  const [deleteLoading, setDeleteLoading] = useState<boolean>(false);
  const [deletingProductId, setDeletingProductId] = useState<number | null>(
    null
  );

  const [stockDialogOpen, setStockDialogOpen] = useState<boolean>(false);
  const [stockDialogMode, setStockDialogMode] = useState<"in" | "out">("in");
  const [stockDialogLoading, setStockDialogLoading] = useState<boolean>(false);
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);

  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);

  const selectedProduct = useMemo(
    () => products.find((x) => x.id === selectedProductId) ?? null,
    [products, selectedProductId]
  );

  const showSnackbar = (message: string) => {
    setSnackbarMessage(message);
    setSnackbarOpen(true);
  };

  const loadSummary = useCallback(async () => {
    try {
      setSummaryLoading(true);
      setSummaryError("");

      const response = await dashboardService.getSummary(DEFAULT_COMPANY_ID);

      if (!response.isSuccess) {
        setSummaryError(response.message || "Özet verileri alınamadı.");
        setSummary(null);
        return;
      }

      setSummary(response.data);
    } catch (error) {
      console.error("Dashboard summary yüklenirken hata oluştu:", error);
      setSummaryError("Özet verileri alınırken bir hata oluştu.");
      setSummary(null);
    } finally {
      setSummaryLoading(false);
    }
  }, []);

  const loadProducts = useCallback(
    async (targetPage: number, targetSearchText: string) => {
      try {
        setProductsLoading(true);
        setProductsError("");

        const response = await productService.getPaged({
          CompanyId: DEFAULT_COMPANY_ID,
          Page: targetPage,
          PageSize: pageSize,
          SearchText: targetSearchText || undefined,
        });

        if (!response.isSuccess) {
          setProductsError(response.message || "Ürün listesi alınamadı.");
          setProducts([]);
          setTotalCount(0);
          setTotalPages(0);
          return;
        }

        setProducts(response.data);
        setTotalCount(response.totalCount);
        setTotalPages(response.totalPages);
      } catch (error) {
        console.error("Ürün listesi yüklenirken hata oluştu:", error);
        setProductsError("Ürün listesi alınırken bir hata oluştu.");
        setProducts([]);
        setTotalCount(0);
        setTotalPages(0);
      } finally {
        setProductsLoading(false);
      }
    },
    [pageSize]
  );

  useEffect(() => {
    void loadSummary();
  }, [loadSummary]);

  useEffect(() => {
    void loadProducts(page, appliedSearchText);
  }, [loadProducts, page, appliedSearchText]);

  const refreshAll = async () => {
    await Promise.all([loadSummary(), loadProducts(page, appliedSearchText)]);
  };

  const handleSearch = () => {
    setPage(1);
    setAppliedSearchText(searchText.trim());
  };

  const handleClearFilters = () => {
    setSearchText("");
    setAppliedSearchText("");
    setPage(1);
  };

  const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  const handleOpenCreateDialog = () => {
    setProductDialogMode("create");
    setEditingProduct(null);
    setProductDialogOpen(true);
  };

  const handleEditProduct = async (productId: number) => {
    try {
      setProductDialogLoading(true);

      const response = await productService.getById(
        productId,
        DEFAULT_COMPANY_ID
      );

      if (!response.isSuccess) {
        showSnackbar(response.message || "Ürün detayı alınamadı.");
        return;
      }

      setEditingProduct({
        id: response.data.id,
        productCode: response.data.productCode,
        productName: response.data.productName,
        productCategoryId: response.data.productCategoryId,
        unitType: response.data.unitType,
        minimumStockLevel: response.data.minimumStockLevel,
      });

      setProductDialogMode("edit");
      setProductDialogOpen(true);
    } catch (error) {
      console.error("Ürün detayı alınırken hata oluştu:", error);
      showSnackbar("Ürün detayı alınırken bir hata oluştu.");
    } finally {
      setProductDialogLoading(false);
    }
  };

  const handleDeleteProduct = (productId: number) => {
    setDeletingProductId(productId);
    setDeleteDialogOpen(true);
  };

  const handleCloseDeleteDialog = () => {
    if (deleteLoading) return;

    setDeleteDialogOpen(false);
    setDeletingProductId(null);
  };

  const handleConfirmDelete = async () => {
    if (!deletingProductId) {
      showSnackbar("Silinecek ürün bulunamadı.");
      return;
    }

    try {
      setDeleteLoading(true);

      const response = await productService.delete({
        Id: deletingProductId,
        CompanyId: DEFAULT_COMPANY_ID,
      });

      if (!response.isSuccess) {
        showSnackbar(response.message || "Ürün silinemedi.");
        return;
      }

      showSnackbar(response.message || "Ürün başarıyla silindi.");

      setDeleteDialogOpen(false);
      setDeletingProductId(null);

      await loadSummary();

      if (products.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        await loadProducts(page, appliedSearchText);
      }
    } catch (error) {
      console.error("Ürün silinirken hata oluştu:", error);
      showSnackbar("Ürün silinirken bir hata oluştu.");
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleCloseProductDialog = () => {
    if (productDialogLoading) return;

    setProductDialogOpen(false);
    setEditingProduct(null);
  };

  const handleSubmitProductDialog = async (form: ProductFormModel) => {
    try {
      setProductDialogLoading(true);

      if (productDialogMode === "create") {
        const response = await productService.create({
          CompanyId: DEFAULT_COMPANY_ID,
          ProductCode: form.productCode,
          ProductName: form.productName,
          ProductCategoryId: form.productCategoryId,
          UnitType: form.unitType,
          MinimumStockLevel: form.minimumStockLevel,
        });

        if (!response.isSuccess) {
          showSnackbar(response.message || "Ürün oluşturulamadı.");
          return;
        }

        showSnackbar(response.message || "Ürün başarıyla oluşturuldu.");
      } else {
        if (!form.id) {
          showSnackbar("Güncellenecek ürün bulunamadı.");
          return;
        }

        const response = await productService.update({
          Id: form.id,
          CompanyId: DEFAULT_COMPANY_ID,
          ProductCode: form.productCode,
          ProductName: form.productName,
          ProductCategoryId: form.productCategoryId,
          UnitType: form.unitType,
          MinimumStockLevel: form.minimumStockLevel,
        });

        if (!response.isSuccess) {
          showSnackbar(response.message || "Ürün güncellenemedi.");
          return;
        }

        showSnackbar(response.message || "Ürün başarıyla güncellendi.");
      }

      setProductDialogOpen(false);
      setEditingProduct(null);

      await refreshAll();
    } catch (error) {
      console.error("Ürün kaydetme sırasında hata oluştu:", error);
      showSnackbar("Ürün kaydedilirken bir hata oluştu.");
    } finally {
      setProductDialogLoading(false);
    }
  };

  const handleOpenStockInDialog = (productId: number) => {
    setSelectedProductId(productId);
    setStockDialogMode("in");
    setStockDialogOpen(true);
  };

  const handleOpenStockOutDialog = (productId: number) => {
    setSelectedProductId(productId);
    setStockDialogMode("out");
    setStockDialogOpen(true);
  };

  const handleCloseStockDialog = () => {
    if (stockDialogLoading) return;

    setStockDialogOpen(false);
    setSelectedProductId(null);
  };

  const handleSubmitStockDialog = async (payload: {
    quantity: number;
    description?: string;
  }) => {
    if (!selectedProductId) {
      showSnackbar("İşlem yapılacak ürün bulunamadı.");
      return;
    }

    if (payload.quantity <= 0) {
      showSnackbar("Miktar sıfırdan büyük olmalıdır.");
      return;
    }

    try {
      setStockDialogLoading(true);

      if (stockDialogMode === "in") {
        const response = await stockService.stockIn({
          CompanyId: DEFAULT_COMPANY_ID,
          ProductId: selectedProductId,
          WarehouseId: DEFAULT_WAREHOUSE_ID,
          StorageLocationId: DEFAULT_STORAGE_LOCATION_ID,
          Quantity: payload.quantity,
          Description: payload.description,
        });

        if (!response.isSuccess) {
          showSnackbar(response.message || "Stok girişi yapılamadı.");
          return;
        }

        showSnackbar(response.message || "Stok girişi başarıyla yapıldı.");
      } else {
        const response = await stockService.stockOut({
          CompanyId: DEFAULT_COMPANY_ID,
          ProductId: selectedProductId,
          WarehouseId: DEFAULT_WAREHOUSE_ID,
          StorageLocationId: DEFAULT_STORAGE_LOCATION_ID,
          Quantity: payload.quantity,
          Description: payload.description,
        });

        if (!response.isSuccess) {
          showSnackbar(response.message || "Stok çıkışı yapılamadı.");
          return;
        }

        showSnackbar(response.message || "Stok çıkışı başarıyla yapıldı.");
      }

      setStockDialogOpen(false);
      setSelectedProductId(null);

      await refreshAll();
    } catch (error) {
      console.error("Stok işlemi sırasında hata oluştu:", error);
      showSnackbar("Stok işlemi sırasında bir hata oluştu.");
    } finally {
      setStockDialogLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg, #f4f7fb 0%, #eef3f9 45%, #f8fafc 100%)",
        py: { xs: 2.5, md: 4 },
      }}
    >
      <Container maxWidth="xl">
        <Stack spacing={3}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, md: 3 },
              borderRadius: 5,
              border: "1px solid rgba(15, 23, 42, 0.08)",
              background:
                "linear-gradient(135deg, rgba(15,23,42,0.98) 0%, rgba(30,41,59,0.95) 45%, rgba(37,99,235,0.90) 100%)",
              color: "#fff",
              boxShadow: "0 20px 45px rgba(15, 23, 42, 0.18)",
              overflow: "hidden",
              position: "relative",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                top: -60,
                right: -40,
                width: 180,
                height: 180,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.08)",
                filter: "blur(2px)",
              }}
            />
            <Box
              sx={{
                position: "absolute",
                bottom: -50,
                left: -30,
                width: 140,
                height: 140,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.06)",
              }}
            />

            <Stack
              spacing={3}
              sx={{
                position: "relative",
                zIndex: 1,
                flexDirection: { xs: "column", lg: "row" },
                justifyContent: "space-between",
                alignItems: { xs: "flex-start", lg: "center" },
              }}
            >
              <Stack spacing={1.5} sx={{ maxWidth: 760 }}>
                <Stack
                  spacing={1.2}
                  sx={{
                    flexDirection: "row",
                    alignItems: "center",
                    flexWrap: "wrap",
                  }}
                >
                  <Chip
                    icon={<Inventory2OutlinedIcon />}
                    label="Akıllı Depo Modülü"
                    sx={{
                      color: "#fff",
                      backgroundColor: "rgba(255,255,255,0.12)",
                      border: "1px solid rgba(255,255,255,0.18)",
                      ".MuiChip-icon": { color: "#fff" },
                    }}
                  />
                  <Chip
                    label="Canlı Yönetim"
                    sx={{
                      color: "#fff",
                      backgroundColor: "rgba(59,130,246,0.22)",
                      border: "1px solid rgba(255,255,255,0.10)",
                    }}
                  />
                </Stack>

                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 800,
                    lineHeight: 1.1,
                    letterSpacing: "-0.02em",
                    fontSize: { xs: "1.9rem", md: "2.6rem" },
                  }}
                >
                  Akıllı Depo Yönetimi
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: "rgba(255,255,255,0.82)",
                    maxWidth: 700,
                    lineHeight: 1.75,
                    fontSize: { xs: "0.96rem", md: "1.02rem" },
                  }}
                >
                  Ürünleri tek ekranda yönetin, stok giriş-çıkış hareketlerini
                  izleyin, kritik seviyeleri görün ve operasyonel süreci sade,
                  hızlı ve anlaşılır bir arayüzle yönetin.
                </Typography>
              </Stack>

              <Stack
                spacing={1.5}
                sx={{
                  width: { xs: "100%", lg: "auto" },
                  minWidth: { lg: 220 },
                }}
              >
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  sx={{
                    borderRadius: 3,
                    px: 2.75,
                    py: 1.35,
                    fontWeight: 700,
                    backgroundColor: "#ffffff",
                    color: "#0f172a",
                    boxShadow: "none",
                    "&:hover": {
                      backgroundColor: "#e2e8f0",
                      boxShadow: "none",
                    },
                  }}
                  onClick={handleOpenCreateDialog}
                >
                  Yeni Ürün Ekle
                </Button>

                <Typography
                  variant="caption"
                  sx={{
                    color: "rgba(255,255,255,0.70)",
                    textAlign: { xs: "left", lg: "center" },
                    px: 0.5,
                  }}
                >
                  Ürün kartlarını, stok hareketlerini ve liste görünümünü aşağıdan
                  yönetebilirsin.
                </Typography>
              </Stack>
            </Stack>
          </Paper>

          <SummarySection
            summary={summary}
            loading={summaryLoading}
            errorMessage={summaryError}
          />

          {summaryError ? (
            <Alert
              severity="warning"
              sx={{
                borderRadius: 3,
                border: "1px solid rgba(245, 158, 11, 0.20)",
              }}
            >
              Dashboard verisi yüklenemediği için ekranın bazı bölümleri eksik
              görünebilir.
            </Alert>
          ) : null}

          <Paper
            elevation={0}
            sx={{
              p: { xs: 1.5, md: 2 },
              borderRadius: 4,
              border: "1px solid rgba(15, 23, 42, 0.08)",
              backgroundColor: "#ffffff",
              boxShadow: "0 8px 24px rgba(15, 23, 42, 0.05)",
            }}
          >
            <ProductFilters
              searchText={searchText}
              onSearchTextChange={setSearchText}
              onSearch={handleSearch}
              onClear={handleClearFilters}
            />
          </Paper>

          <Paper
            elevation={0}
            sx={{
              borderRadius: 4,
              border: "1px solid rgba(15, 23, 42, 0.08)",
              backgroundColor: "#ffffff",
              boxShadow: "0 10px 28px rgba(15, 23, 42, 0.05)",
              overflow: "hidden",
            }}
          >
            <Stack
              spacing={2}
              sx={{
                p: { xs: 1.5, md: 2.25 },
              }}
            >
              <Stack
                spacing={1.25}
                sx={{
                  flexDirection: { xs: "column", md: "row" },
                  justifyContent: "space-between",
                  alignItems: { xs: "flex-start", md: "center" },
                }}
              >
                <Box>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 800, color: "#0f172a" }}
                  >
                    Ürün Envanteri
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "text.secondary", mt: 0.5 }}
                  >
                    Satır bazlı stok girişi, stok çıkışı, düzenleme ve silme
                    işlemlerini buradan yönetebilirsin.
                  </Typography>
                </Box>

                <Chip
                  label={`Toplam ${totalCount} kayıt`}
                  sx={{
                    fontWeight: 700,
                    color: "#1e293b",
                    backgroundColor: "#eef2ff",
                    border: "1px solid rgba(99, 102, 241, 0.12)",
                  }}
                />
              </Stack>

              <Divider />

              <ProductTable
                products={products}
                loading={productsLoading}
                errorMessage={productsError}
                onEdit={handleEditProduct}
                onDelete={handleDeleteProduct}
                onStockIn={handleOpenStockInDialog}
                onStockOut={handleOpenStockOutDialog}
              />
            </Stack>
          </Paper>

          {!productsLoading && !productsError && totalPages > 0 ? (
            <Paper
              elevation={0}
              sx={{
                p: { xs: 1.5, md: 2 },
                borderRadius: 4,
                border: "1px solid rgba(15, 23, 42, 0.08)",
                backgroundColor: "#ffffff",
                boxShadow: "0 8px 24px rgba(15, 23, 42, 0.05)",
              }}
            >
              <Stack
                spacing={2}
                sx={{
                  flexDirection: { xs: "column", md: "row" },
                  justifyContent: "space-between",
                  alignItems: { xs: "flex-start", md: "center" },
                }}
              >
                <Typography
                  variant="body2"
                  sx={{ color: "text.secondary", fontWeight: 600 }}
                >
                  Toplam kayıt: {totalCount}
                </Typography>

                <Pagination
                  page={page}
                  count={totalPages}
                  color="primary"
                  onChange={handlePageChange}
                  shape="rounded"
                  siblingCount={0}
                  boundaryCount={1}
                />
              </Stack>
            </Paper>
          ) : null}
        </Stack>
      </Container>

      <ProductDialog
        key={`${productDialogMode}-${editingProduct?.id ?? "new"}-${
          productDialogOpen ? "open" : "closed"
        }`}
        open={productDialogOpen}
        mode={productDialogMode}
        initialData={editingProduct}
        loading={productDialogLoading}
        onClose={handleCloseProductDialog}
        onSubmit={handleSubmitProductDialog}
      />

      <DeleteConfirmDialog
        open={deleteDialogOpen}
        loading={deleteLoading}
        title="Ürünü Sil"
        content="Bu ürünü silmek istediğinize emin misiniz? Bu işlem soft delete olarak uygulanacaktır."
        onClose={handleCloseDeleteDialog}
        onConfirm={handleConfirmDelete}
      />

      <StockActionDialog
        key={`${stockDialogMode}-${selectedProductId ?? "none"}-${
          stockDialogOpen ? "open" : "closed"
        }`}
        open={stockDialogOpen}
        mode={stockDialogMode}
        loading={stockDialogLoading}
        productLabel={
          selectedProduct
            ? `${selectedProduct.productCode} - ${selectedProduct.productName}`
            : undefined
        }
        onClose={handleCloseStockDialog}
        onSubmit={handleSubmitStockDialog}
      />

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        message={snackbarMessage}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      />
    </Box>
  );
};

export default SmartWarehousePage;