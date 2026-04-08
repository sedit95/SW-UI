export interface DashboardSummaryApiDto {
  totalProductCount: number;
  totalStockCount: number;
  criticalStockProductCount: number;
  todayStockInCount: number;
  todayStockOutCount: number;
  totalWarehouseCount: number;
  totalLocationCount: number;
}

export interface DashboardSummaryResponseApi {
  isSuccess: boolean;
  message: string;
  data: DashboardSummaryApiDto;
}