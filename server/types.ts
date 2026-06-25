// ---------------------------------------------------------------------------
// types.ts — shared data shapes used across the API.
//
// This file is COMPLETE. These types describe what a Product and a Cart look
// like in our JSON "database". Use them in the route files for nice
// autocomplete and compile-time safety.
// ---------------------------------------------------------------------------

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
}

export interface CartItem {
  productId: number;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
}
