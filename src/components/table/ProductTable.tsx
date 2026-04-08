import {
  Alert,
  Button,
  Chip,
  Paper,
  Skeleton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import type { ProductListItem } from "../../types/models/product";

interface ProductTableProps {
  products: ProductListItem[];
  loading: boolean;
  errorMessage?: string;
  onEdit: (productId: number) => void;
  onDelete: (productId: number) => void;
  onStockIn: (productId: number) => void;
  onStockOut: (productId: number) => void;
}

const ProductTable = ({
  products,
  loading,
  errorMessage,
  onEdit,
  onDelete,
  onStockIn,
  onStockOut,
}: ProductTableProps) => {
  if (loading) {
    return (
      <Paper elevation={2} sx={{ p: 2, borderRadius: 3 }}>
        <Stack spacing={1.5}>
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton
              key={index}
              variant="rectangular"
              height={48}
              sx={{ borderRadius: 2 }}
            />
          ))}
        </Stack>
      </Paper>
    );
  }

  if (errorMessage) {
    return <Alert severity="error">{errorMessage}</Alert>;
  }

  if (!products.length) {
    return (
      <Paper elevation={2} sx={{ p: 3, borderRadius: 3 }}>
        <Typography variant="body1" color="text.secondary">
          Gösterilecek ürün bulunamadı.
        </Typography>
      </Paper>
    );
  }

  return (
    <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 3 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>
              <strong>Ürün Kodu</strong>
            </TableCell>
            <TableCell>
              <strong>Ürün Adı</strong>
            </TableCell>
            <TableCell>
              <strong>Kategori</strong>
            </TableCell>
            <TableCell>
              <strong>Birim</strong>
            </TableCell>
            <TableCell align="right">
              <strong>Minimum Stok</strong>
            </TableCell>
            <TableCell align="right">
              <strong>Mevcut Stok</strong>
            </TableCell>
            <TableCell>
              <strong>Durum</strong>
            </TableCell>
            <TableCell align="right">
              <strong>İşlemler</strong>
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {products.map((product) => {
            const isCritical =
              product.currentStock <= product.minimumStockLevel;

            return (
              <TableRow key={product.id} hover>
                <TableCell>{product.productCode}</TableCell>
                <TableCell>{product.productName}</TableCell>
                <TableCell>{product.categoryName}</TableCell>
                <TableCell>{product.unitType}</TableCell>
                <TableCell align="right">
                  {product.minimumStockLevel}
                </TableCell>
                <TableCell align="right">{product.currentStock}</TableCell>
                <TableCell>
                  <Chip
                    label={isCritical ? "Kritik" : "Normal"}
                    color={isCritical ? "warning" : "success"}
                    size="small"
                  />
                </TableCell>
                <TableCell align="right">
                  <Stack
                    spacing={1}
                    sx={{
                      flexDirection: "row",
                      justifyContent: "flex-end",
                      flexWrap: "wrap",
                    }}
                  >
                    <Button
                      size="small"
                      variant="text"
                      onClick={() => onStockIn(product.id)}
                    >
                      Stok Girişi
                    </Button>

                    <Button
                      size="small"
                      variant="text"
                      color="warning"
                      onClick={() => onStockOut(product.id)}
                    >
                      Stok Çıkışı
                    </Button>

                    <Button
                      size="small"
                      variant="text"
                      onClick={() => onEdit(product.id)}
                    >
                      Düzenle
                    </Button>

                    <Button
                      size="small"
                      variant="text"
                      color="error"
                      onClick={() => onDelete(product.id)}
                    >
                      Sil
                    </Button>
                  </Stack>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ProductTable;