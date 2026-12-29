function Product({ product, onAdd }) {
  const handleClick=(data)=>{
    console.log("clicked",data)
  }
  return (
    <div className="product-card">
      <div className="product-icon">
        🛍️
      </div>

      <h3>{product.name}</h3>

      <p className="product-price">
        ₹{product.price}
      </p>

      <button
        className="add-button"
        onClick={()=>handleClick(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default Product;