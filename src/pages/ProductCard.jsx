import './ProductCard.css'

function ProductCard({ product, onAddToCart, onCartClose }) {
  const { image, name, price, oldPrice } = product

  function handleClick() {
    onAddToCart(product)
    onCartClose()
  }

  return (
    <div className="card" onClick={handleClick}>
      <div className="card-image">
        <img src={image} alt={name} />
        <div className="card-hover-btn">Add to Cart</div>
      </div>
      <div className="card-body">
        <h2 className="product-name">{name}</h2>
        <p className="description">Lightweight comfort with maximum cushioning.</p>
        <div className="card-pricing">
          <span className="old-price">{oldPrice}</span>
          <span className="price">{price}</span>
        </div>
      </div>
    </div>
  )
}

export default ProductCard