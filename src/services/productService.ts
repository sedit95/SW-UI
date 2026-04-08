import apiClient from "./apiClient";
import { mapProductDetail, mapProductListItem } from "../mappers/productMapper";
import type {
  ProductCreateRequestDto,
  ProductDeleteRequestDto,
  ProductPagedApiResponse,
  ProductPagedRequestDto,
  ProductUpdateRequestDto,
  ProductDetailResponseApi,
} from "../types/api/productApiTypes";
import type { BaseResponseDto } from "../types/api/commonApiTypes";

const productService = {
  async getPaged(request: ProductPagedRequestDto) {
    const response = await apiClient.get<ProductPagedApiResponse>(
      "/Product/list",
      {
        params: request,
      }
    );

    return {
      isSuccess: response.data.isSuccess,
      message: response.data.message,
      totalCount: response.data.totalCount,
      page: response.data.page,
      pageSize: response.data.pageSize,
      totalPages: response.data.totalPages,
      data: response.data.data.map(mapProductListItem),
    };
  },

  async getById(id: number, companyId: string) {
    const response = await apiClient.get<ProductDetailResponseApi>(
      `/Product/${id}`,
      {
        params: { companyId },
      }
    );

    return {
      isSuccess: response.data.isSuccess,
      message: response.data.message,
      data: mapProductDetail(response.data.data),
    };
  },

  async create(request: ProductCreateRequestDto) {
    const response = await apiClient.post<BaseResponseDto>(
      "/Product/create",
      request
    );
    return response.data;
  },

  async update(request: ProductUpdateRequestDto) {
    const response = await apiClient.post<BaseResponseDto>(
      "/Product/update",
      request
    );
    return response.data;
  },

  async delete(request: ProductDeleteRequestDto) {
    const response = await apiClient.post<BaseResponseDto>(
      "/Product/delete",
      request
    );
    return response.data;
  },
};

export default productService;