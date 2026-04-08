import type { BaseResponseDto } from "./commonApiTypes";

export interface StockInRequestDto {
  CompanyId: string;
  ProductId: number;
  WarehouseId: number;
  StorageLocationId: number;
  Quantity: number;
  Description?: string;
}

export interface StockOutRequestDto {
  CompanyId: string;
  ProductId: number;
  WarehouseId: number;
  StorageLocationId: number;
  Quantity: number;
  Description?: string;
}

export type StockActionResponseDto = BaseResponseDto;