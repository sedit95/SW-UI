import apiClient from "./apiClient";
import type { BaseResponseDto } from "../types/api/commonApiTypes";
import type {
  StockInRequestDto,
  StockOutRequestDto,
} from "../types/api/stockApiTypes";

const stockService = {
  async stockIn(request: StockInRequestDto) {
    const response = await apiClient.post<BaseResponseDto>("/Stock/in", request);
    return response.data;
  },

  async stockOut(request: StockOutRequestDto) {
    const response = await apiClient.post<BaseResponseDto>("/Stock/out", request);
    return response.data;
  },
};

export default stockService;