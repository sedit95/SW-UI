import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";
import type { ProductFormModel } from "../../types/models/product";

interface ProductDialogProps {
  open: boolean;
  mode: "create" | "edit";
  initialData: ProductFormModel | null;
  loading: boolean;
  onClose: () => void;
  onSubmit: (form: ProductFormModel) => Promise<void>;
}

const getInitialForm = (
  mode: "create" | "edit",
  initialData: ProductFormModel | null
): ProductFormModel => {
  if (mode === "edit" && initialData) {
    return {
      id: initialData.id,
      productCode: initialData.productCode,
      productName: initialData.productName,
      productCategoryId: initialData.productCategoryId,
      unitType: initialData.unitType,
      minimumStockLevel: initialData.minimumStockLevel,
    };
  }

  return {
    id: undefined,
    productCode: "",
    productName: "",
    productCategoryId: 1,
    unitType: "Adet",
    minimumStockLevel: 0,
  };
};

const ProductDialog = ({
  open,
  mode,
  initialData,
  loading,
  onClose,
  onSubmit,
}: ProductDialogProps) => {
  const [form, setForm] = useState<ProductFormModel>(() =>
    getInitialForm(mode, initialData)
  );

  const handleChange = <K extends keyof ProductFormModel>(
    key: K,
    value: ProductFormModel[K]
  ) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }) as ProductFormModel);
  };

  const handleSubmit = async () => {
    await onSubmit(form);
  };

  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {mode === "create" ? "Ürün Ekle" : "Ürün Düzenle"}
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2}>
          <TextField
            label="Ürün Kodu"
            value={form.productCode}
            onChange={(e) => handleChange("productCode", e.target.value)}
            fullWidth
          />

          <TextField
            label="Ürün Adı"
            value={form.productName}
            onChange={(e) => handleChange("productName", e.target.value)}
            fullWidth
          />

          <TextField
            label="Kategori"
            select
            value={form.productCategoryId}
            onChange={(e) =>
              handleChange("productCategoryId", Number(e.target.value))
            }
            fullWidth
          >
            <MenuItem value={1}>Elektronik</MenuItem>
          </TextField>

          <TextField
            label="Birim Tipi"
            select
            value={form.unitType}
            onChange={(e) => handleChange("unitType", e.target.value)}
            fullWidth
          >
            <MenuItem value="Adet">Adet</MenuItem>
            <MenuItem value="Kutu">Kutu</MenuItem>
            <MenuItem value="Paket">Paket</MenuItem>
          </TextField>

          <TextField
            label="Minimum Stok Seviyesi"
            type="number"
            value={form.minimumStockLevel}
            onChange={(e) =>
              handleChange("minimumStockLevel", Number(e.target.value))
            }
            fullWidth
            slotProps={{
              htmlInput: {
                min: 0,
              },
            }}
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Vazgeç
        </Button>
        <Button variant="contained" onClick={handleSubmit} disabled={loading}>
          {mode === "create" ? "Kaydet" : "Güncelle"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProductDialog;