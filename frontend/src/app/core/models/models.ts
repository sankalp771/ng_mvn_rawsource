export interface Consumer {
  consumerId: number;
  name: string;
  email: string;
  phone?: string;
  org?: string;
}

export interface RawMaterial {
  materialId: number;
  name: string;
  description?: string;
  category?: string;
}

export interface OrderItem {
  itemId: number;
  materialId: number;
  quantity: number;
  pricePerUnit: number;
  rawMaterial?: RawMaterial;
}

export interface Order {
  orderId: number;
  consumerId: number;
  orderDate: string;
  totalAmount: number;
  orderItems?: OrderItem[];
}

export interface QualityRating {
  qualityId: number;
  materialId: number;
  supplierId: number;
  aggregateScore: number;
}

export interface AuthResponse {
  errorCode: string;
  token?: string;
  consumer?: Consumer;
  errorDesc?: string;
}
