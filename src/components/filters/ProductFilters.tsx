import { Button, Paper, Stack, TextField, Typography, Box } from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";

interface ProductFiltersProps {
  searchText: string;
  onSearchTextChange: (value: string) => void;
  onSearch: () => void;
  onClear: () => void;
}

const ProductFilters = ({
  searchText,
  onSearchTextChange,
  onSearch,
  onClear,
}: ProductFiltersProps) => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 1.75, md: 2.25 },
        borderRadius: 4,
        border: "1px solid rgba(15, 23, 42, 0.08)",
        backgroundColor: "#ffffff",
        boxShadow: "0 8px 24px rgba(15, 23, 42, 0.05)",
      }}
    >
      <Stack spacing={2}>
        <Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              color: "#0f172a",
              mb: 0.5,
            }}
          >
            Filtreler
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              lineHeight: 1.6,
            }}
          >
            Ürün adı, ürün kodu veya kategori bilgisine göre hızlı arama yaparak
            listeyi daraltabilirsin.
          </Typography>
        </Box>

        <Stack
          spacing={1.5}
          sx={{
            flexDirection: { xs: "column", lg: "row" },
            alignItems: { xs: "stretch", lg: "center" },
          }}
        >
          <TextField
            fullWidth
            label="Ürün ara"
            placeholder="Ürün adı, ürün kodu veya kategori ile ara"
            value={searchText}
            onChange={(e) => onSearchTextChange(e.target.value)}
            size="medium"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
                backgroundColor: "#fcfdff",
              },
            }}
          />

          <Stack
            spacing={1.25}
            sx={{
              flexDirection: { xs: "column", sm: "row" },
              width: { xs: "100%", lg: "auto" },
              minWidth: { lg: 240 },
            }}
          >
            <Button
              variant="contained"
              onClick={onSearch}
              startIcon={<SearchRoundedIcon />}
              sx={{
                borderRadius: 3,
                px: 2.5,
                py: 1.2,
                textTransform: "none",
                fontWeight: 700,
                boxShadow: "none",
                minWidth: { lg: 110 },
                "&:hover": {
                  boxShadow: "none",
                },
              }}
            >
              Ara
            </Button>

            <Button
              variant="outlined"
              onClick={onClear}
              startIcon={<RestartAltRoundedIcon />}
              sx={{
                borderRadius: 3,
                px: 2.5,
                py: 1.2,
                textTransform: "none",
                fontWeight: 700,
                borderColor: "rgba(15, 23, 42, 0.12)",
                color: "#334155",
                minWidth: { lg: 110 },
                "&:hover": {
                  borderColor: "rgba(15, 23, 42, 0.24)",
                  backgroundColor: "#f8fafc",
                },
              }}
            >
              Temizle
            </Button>
          </Stack>
        </Stack>
      </Stack>
    </Paper>
  );
};

export default ProductFilters;