// Shared frontend types — these mirror what the API returns.

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
}

export interface CartLine {
  productId: number;
  quantity: number;
  product: Product | null;
  lineTotal: number;
}

export interface CartResponse {
  items: CartLine[];
  total: number;
}

export interface SortState {
  field: "name" | "price";
  order: "asc" | "desc";
}
