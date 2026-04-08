export interface BaseResponseDto {
  isSuccess: boolean;
  message: string;
  statusCode?: number;
}

export interface PagedResponseDto<T> {
  isSuccess: boolean;
  data: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  message: string;
}