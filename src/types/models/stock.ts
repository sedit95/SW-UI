export interface StockActionModel {
  companyId: string;
  productId: number;
  warehouseId: number;
  storageLocationId: number;
  quantity: number;
  description?: string;
}