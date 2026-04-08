import type { DashboardSummaryApiDto } from "../types/api/dashboardApiTypes";
import type { DashboardSummary } from "../types/models/dashboard";

export const mapDashboardSummary = (
  apiData: DashboardSummaryApiDto
): DashboardSummary => {
  return {
    totalProductCount: apiData.totalProductCount,
    totalStockCount: apiData.totalStockCount,
    criticalStockProductCount: apiData.criticalStockProductCount,
    todayStockInCount: apiData.todayStockInCount,
    todayStockOutCount: apiData.todayStockOutCount,
    totalWarehouseCount: apiData.totalWarehouseCount,
    totalLocationCount: apiData.totalLocationCount,
  };
};