import { useState } from "react";
import Product from "./Product";
import Cart from "./Cart";
import "./stylesMain.css"

function EcommerceComp() {
  const [products] = useState([
    { id: 1, name: "TV", price: 10000 },
    { id: 2, name: "Washing Machine", price: 30000 },
    { id: 3, name: "Mobile", price: 80000 },
    { id: 4, name: "Tablet", price: 70000 },
    { id: 5, name: "Earphones", price: 2000 }
  ]);

  const [cart, setCart] = useState([]);

  // Add product to cart
  function addToCart(selectedProduct) {
    console.log(selectedProduct,"selectedProduct")
    // setCart(prevCart => {
    //   const existingProduct = prevCart.find(
    //     item => item.id === selectedProduct.id
    //   );

    //   if (existingProduct) {
    //     return prevCart.map(item =>
    //       item.id === selectedProduct.id
    //         ? { ...item, quantity: item.quantity + 1 }
    //         : item
    //     );
    //   }

    //   return [
    //     ...prevCart,
    //     { ...selectedProduct, quantity: 1 }
    //   ];
    // });
    setCart([...cart,selectedProduct])
  }

  // Increase or decrease quantity
  function updateQuantity(id, value) {
    setCart(prevCart =>
      prevCart
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + value }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  }

  // Remove product from cart
  function removeFromCart(id) {
    setCart(prevCart =>
      prevCart.filter(item => item.id !== id)
    );
  }

  // Calculate total number of items
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate total price
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
     <div className="app-container">
      <header className="header">
        <h1>My Shopping Store</h1>
        <span className="cart-badge">
          Cart: {totalItems}
        </span>
      </header>

      <div className="shopping-layout">
        <section className="products-section">
          <h2>Our Products</h2>

          <div className="products-grid">
          {
            products.map((product)=><Product product={product} onAdd={addToCart}/>)
          }
          </div>
        </section>

        <Cart
          cart={cart}
          totalItems={totalItems}
          totalPrice={totalPrice}
          onUpdateQuantity={updateQuantity}
          onRemove={removeFromCart}
        />
      </div>
    </div>
  );
}

export default EcommerceComp;