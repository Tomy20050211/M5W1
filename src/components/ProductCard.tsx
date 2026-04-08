import { Product } from '../interfaces';

export interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      {/* La tarjeta muestra la informacion basica pedida en la actividad. */}
      <img className="product-card__image" src={product.imageUrl} alt={product.name} />
      <div className="product-card__content">
        <span className="product-card__category">{product.category}</span>
        <h3>{product.name}</h3>
        <p className="product-card__price">${product.price.toFixed(2)}</p>
      </div>
    </article>
  );
}

export default ProductCard;
