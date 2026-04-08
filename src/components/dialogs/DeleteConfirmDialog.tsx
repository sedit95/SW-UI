import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";

interface DeleteConfirmDialogProps {
  open: boolean;
  loading: boolean;
  title?: string;
  content?: string;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}

const DeleteConfirmDialog = ({
  open,
  loading,
  title = "Silme Onayı",
  content = "Bu kaydı silmek istediğinize emin misiniz?",
  onClose,
  onConfirm,
}: DeleteConfirmDialogProps) => {
  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      fullWidth
      maxWidth="xs"
    >
      <DialogTitle>{title}</DialogTitle>

      <DialogContent dividers>
        <Typography variant="body1">{content}</Typography>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Vazgeç
        </Button>

        <Button
          variant="contained"
          color="error"
          onClick={() => void onConfirm()}
          disabled={loading}
        >
          Sil
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmDialog;