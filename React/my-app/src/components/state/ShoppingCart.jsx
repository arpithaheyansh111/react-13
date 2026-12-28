import { useState } from "react";

export function ShoppingCart() {
  const [items, setItems] = useState(0);

  const addToCart=()=> {
    setItems(items + 1);
  }

  return (
    <div>
      <h2>Cart Items: {items}</h2>

      <button onClick={addToCart}>
        Add to Cart
      </button>
    </div>
  );
}

