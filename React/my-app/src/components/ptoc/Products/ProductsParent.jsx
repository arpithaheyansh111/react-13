
import { Product } from "./Product";
import "./Product.css";

export const ProductsParent = () => {
  const data = [
    { id: 1, name: "Smart TV", price: "10K", image: "tv.webp" },
    { id: 2, name: "Washing Machine", price: "30K", image: "wm.webp" },
    { id: 3, name: "Smartphone", price: "80K", image: "mobile.webp" },
    { id: 4, name: "Tablet", price: "70K", image: "tablett.webp" },
    { id: 5, name: "Earphones", price: "2K", image: "ep.png" }
  ];

  return (
    <div className="products-container">
      <h1>Our Products</h1>

      <div className="products-grid">
        {data.map((obj) => {
          return (
            <Product
              key={obj.id}
              name={obj.name}
              price={obj.price}
              image={obj.image}
            />
          );
        })}
      </div>
    </div>
  );
};
