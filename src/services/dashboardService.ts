import apiClient from "./apiClient";
import { mapDashboardSummary } from "../mappers/dashboardMapper";
import type { DashboardSummaryResponseApi } from "../types/api/dashboardApiTypes";

const dashboardService = {
  async getSummary(companyId: string) {
    const response = await apiClient.get<DashboardSummaryResponseApi>(
      "/Dashboard/summary",
      {
        params: { companyId },
      }
    );

    return {
      isSuccess: response.data.isSuccess,
      message: response.data.message,
      data: mapDashboardSummary(response.data.data),
    };
  },
};

export default dashboardService;