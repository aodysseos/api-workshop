import type { Product } from "../types.js";

interface Props {
  product: Product;
  onAdd: (productId: number) => void;
}

export default function ProductCard({ product, onAdd }: Props) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} className="card-img" />
      <div className="card-body">
        <h3 className="card-title">{product.name}</h3>
        <p className="card-desc">{product.description}</p>
        <div className="card-meta">
          <span className="badge">{product.category}</span>
          <span className="price">${product.price.toFixed(2)}</span>
        </div>
        <button className="btn" onClick={() => onAdd(product.id)}>
          Add to cart
        </button>
      </div>
    </div>
  );
}
