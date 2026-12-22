
export const Product = ({ name, price, image }) => {
  return (
    <div className="product-card">

      <img src={image} alt={name} className="product-image" />

      <div className="product-details">
        <h3>{name}</h3>

        <p className="product-price">₹{price}</p>

        <p className="product-rating">★★★★☆ (4.5)</p>

        <button className="buy-button">
          Add to Cart
        </button>
      </div>

    </div>
  );
};
