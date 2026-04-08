import './App.css';
import ProductCard from './components/ProductCard';
import { products, users } from './data/data';

function App() {
  return (
    <main className="app">
      <section className="hero">
        <p className="hero__eyebrow">ecommerce-lite</p>
        <h1>Catalogo de productos</h1>
        <p className="hero__text">
          Ejemplo basico en React con TypeScript usando interfaces, mock data y renderizado con
          .map().
        </p>
        <div className="hero__stats">
          <span>{products.length} productos</span>
          <span>{users.length} usuarios</span>
        </div>
      </section>

      <section className="products-section">
        <h2>Productos disponibles</h2>
        <p className="products-section__text">
          Cada tarjeta muestra nombre, precio, categoria e imagen del producto.
        </p>

        <div className="products-grid">
          {/* El listado se genera con map para recorrer el mock data. */}
          {products.map((product) => (
            <ProductCard key={product.sku} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
