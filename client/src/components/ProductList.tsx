import type { Product } from "../types.js";
import ProductCard from "./ProductCard.js";

interface Props {
  products: Product[];
  onAdd: (productId: number) => void;
}

export default function ProductList({ products, onAdd }: Props) {
  if (products.length === 0) {
    return <p className="empty">No products to show.</p>;
  }

  return (
    <div className="grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAdd={onAdd} />
      ))}
    </div>
  );
}
