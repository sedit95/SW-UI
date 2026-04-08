import type {
  ProductDetailApiDto,
  ProductListItemApiDto,
} from "../types/api/productApiTypes";
import type { ProductDetail, ProductListItem } from "../types/models/product";

export const mapProductListItem = (
  apiItem: ProductListItemApiDto
): ProductListItem => {
  return {
    id: apiItem.id,
    productCode: apiItem.productCode,
    productName: apiItem.productName,
    categoryName: apiItem.categoryName,
    unitType: apiItem.unitType,
    minimumStockLevel: apiItem.minimumStockLevel,
    currentStock: apiItem.currentStock,
  };
};

export const mapProductDetail = (
  apiItem: ProductDetailApiDto
): ProductDetail => {
  return {
    id: apiItem.id,
    companyId: apiItem.companyId,
    productCode: apiItem.productCode,
    productName: apiItem.productName,
    productCategoryId: apiItem.productCategoryId,
    categoryName: apiItem.categoryName,
    unitType: apiItem.unitType,
    minimumStockLevel: apiItem.minimumStockLevel,
    currentStock: apiItem.currentStock,
  };
};