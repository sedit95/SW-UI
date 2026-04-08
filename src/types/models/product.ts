export interface ProductListItem {
  id: number;
  productCode: string;
  productName: string;
  categoryName: string;
  unitType: string;
  minimumStockLevel: number;
  currentStock: number;
}

export interface ProductDetail {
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

export interface ProductFormModel {
  id?: number;
  productCode: string;
  productName: string;
  productCategoryId: number;
  unitType: string;
  minimumStockLevel: number;
}

export interface ProductListQuery {
  companyId: string;
  page: number;
  pageSize: number;
  searchText?: string;
  productCategoryId?: number;
  warehouseId?: number;
  isCriticalStock?: boolean;
}