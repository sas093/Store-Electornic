import { useState, useEffect } from "react";
import "./Products.css";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(stored);
  }, []);

  return (
    <div className="container">
      <h2>Products</h2>

      <div className="product-row">
        {products.length === 0 ? (
          <p>No products available</p>
        ) : (
          products.map((p) => {
            const offer = Math.round(p.price - p.price * 0.1);
            return (
              <div className="product-card" key={p.id}>
                <img src={p.img} alt={p.name} />
                <h3>{p.name}</h3>
                <p>₹{p.price}</p>
                <b>Offer: ₹{offer}</b>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
