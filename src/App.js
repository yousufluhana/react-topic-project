import "./App.css";
import Cart from "./redux/components/Cart";
import Product from "./redux/components/Product";
import { products } from "./products";

function App() {
  return (
    <div className="App row">
      <Cart />
      {products.map((product) => (
        <Product key={product.id} product={product} />
      ))}
    </div>
  );
}

export default App;
