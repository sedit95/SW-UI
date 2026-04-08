export interface ProductCreateRequestDto {
  CompanyId: string;
  ProductCode: string;
  ProductName: string;
  ProductCategoryId: number;
  UnitType: string;
  MinimumStockLevel: number;
}

export interface ProductUpdateRequestDto {
  Id: number;
  CompanyId: string;
  ProductCode: string;
  ProductName: string;
  ProductCategoryId: number;
  UnitType: string;
  MinimumStockLevel: number;
}

export interface ProductDeleteRequestDto {
  Id: number;
  CompanyId: string;
}

export interface ProductPagedRequestDto {
  CompanyId: string;
  Page: number;
  PageSize: number;
  SearchText?: string;
  ProductCategoryId?: number;
  WarehouseId?: number;
  IsCriticalStock?: boolean;
}

export interface ProductListItemApiDto {
  id: number;
  productCode: string;
  productName: string;
  categoryName: string;
  unitType: string;
  minimumStockLevel: number;
  currentStock: number;
}

export interface ProductDetailApiDto {
  id: number;
  companyId: string;
  productCode: string;
  productName: string;
  productCategoryId: number;
  categoryName: string;
  unitType: string;
  minimumStockLevel: number;
  currentStock: number;
}

export interface ProductPagedApiResponse {
  isSuccess: boolean;
  data: ProductListItemApiDto[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  message: string;
}

export interface ProductDetailResponseApi {
  isSuccess: boolean;
  message: string;
  data: ProductDetailApiDto;
}