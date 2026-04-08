import { Alert, Grid, Paper, Skeleton, Stack } from "@mui/material";
import SummaryCard from "./SummaryCard";
import type { DashboardSummary } from "../../types/models/dashboard";
import { formatNumber } from "../../utils/formatters";

interface SummarySectionProps {
  summary: DashboardSummary | null;
  loading: boolean;
  errorMessage?: string;
}

const SummarySection = ({
  summary,
  loading,
  errorMessage,
}: SummarySectionProps) => {
  if (loading) {
    return (
      <Grid container spacing={2}>
        {Array.from({ length: 7 }).map((_, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={index}>
            <Paper elevation={2} sx={{ p: 2.5, borderRadius: 3 }}>
              <Stack spacing={1.5}>
                <Skeleton variant="text" width="40%" />
                <Skeleton variant="text" width="60%" height={40} />
                <Skeleton variant="text" width="50%" />
              </Stack>
            </Paper>
          </Grid>
        ))}
      </Grid>
    );
  }

  if (errorMessage) {
    return <Alert severity="error">{errorMessage}</Alert>;
  }

  if (!summary) {
    return (
      <Alert severity="info">
        Özet verisi bulunamadı.
      </Alert>
    );
  }

  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <SummaryCard
          title="Toplam Ürün"
          value={formatNumber(summary.totalProductCount)}
          subtitle="Sistemde kayıtlı ürün adedi"
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <SummaryCard
          title="Toplam Stok"
          value={formatNumber(summary.totalStockCount)}
          subtitle="Mevcut toplam stok miktarı"
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <SummaryCard
          title="Kritik Stok"
          value={formatNumber(summary.criticalStockProductCount)}
          subtitle="Minimum seviyeye düşen ürünler"
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <SummaryCard
          title="Bugünkü Giriş"
          value={formatNumber(summary.todayStockInCount)}
          subtitle="Bugün yapılan stok girişleri"
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <SummaryCard
          title="Bugünkü Çıkış"
          value={formatNumber(summary.todayStockOutCount)}
          subtitle="Bugün yapılan stok çıkışları"
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <SummaryCard
          title="Depo Sayısı"
          value={formatNumber(summary.totalWarehouseCount)}
          subtitle="Aktif depo adedi"
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <SummaryCard
          title="Lokasyon Sayısı"
          value={formatNumber(summary.totalLocationCount)}
          subtitle="Aktif lokasyon adedi"
        />
      </Grid>
    </Grid>
  );
};

export default SummarySection;