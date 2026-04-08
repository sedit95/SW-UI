import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

interface StockActionDialogProps {
  open: boolean;
  mode: "in" | "out";
  loading: boolean;
  productLabel?: string;
  onClose: () => void;
  onSubmit: (payload: { quantity: number; description?: string }) => Promise<void>;
}

const StockActionDialog = ({
  open,
  mode,
  loading,
  productLabel,
  onClose,
  onSubmit,
}: StockActionDialogProps) => {
  const [quantity, setQuantity] = useState<number>(0);
  const [description, setDescription] = useState<string>("");

  const handleClose = () => {
    if (loading) return;

    setQuantity(0);
    setDescription("");
    onClose();
  };

  const handleSubmit = async () => {
    await onSubmit({
      quantity,
      description: description.trim() || undefined,
    });

    setQuantity(0);
    setDescription("");
  };

  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : handleClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {mode === "in" ? "Stok Girişi" : "Stok Çıkışı"}
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2}>
          {productLabel ? (
            <Typography variant="body2" color="text.secondary">
              Seçilen Ürün: <strong>{productLabel}</strong>
            </Typography>
          ) : null}

          <TextField
            label="Miktar"
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            fullWidth
            slotProps={{
              htmlInput: {
                min: 0,
              },
            }}
          />

          <TextField
            label="Açıklama"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            multiline
            minRows={3}
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose} disabled={loading}>
          Vazgeç
        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={loading}
          color={mode === "in" ? "primary" : "warning"}
        >
          {mode === "in" ? "Stok Girişi Yap" : "Stok Çıkışı Yap"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default StockActionDialog;