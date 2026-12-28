function Cart({
  cart,
  totalItems,
  totalPrice,
  onUpdateQuantity,
  onRemove
}) {
  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>

      <p className="item-count">
        Total Items: {totalItems}
      </p>

      {cart.length === 0 && (
        <p className="empty-cart">
          Your cart is empty
        </p>
      )}

      {cart.map(item => (
        <div className="cart-item" key={item.id}>
          <h3>{item.name}</h3>

          <p>Price: ₹{item.price}</p>

          <div className="quantity-controls">
            <button
              onClick={() =>
                onUpdateQuantity(item.id, -1)
              }
            >
              -
            </button>

            <span>{item.quantity}</span>

            <button
              onClick={() =>
                onUpdateQuantity(item.id, 1)
              }
            >
              +
            </button>
          </div>

          <p className="subtotal">
            Subtotal: ₹{item.price * item.quantity}
          </p>

          <button
            className="remove-button"
            onClick={() => onRemove(item.id)}
          >
            Remove
          </button>
        </div>
      ))}

      <div className="cart-footer">
        <h3>
          Total: ₹{totalPrice.toLocaleString("en-IN")}
        </h3>
      </div>
    </div>
  );
}

export default Cart;