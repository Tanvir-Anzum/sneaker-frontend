import { Link, useNavigate } from 'react-router-dom'
import './Cart.css'

function Cart({ cart, onClose, onRemove }) {
  const navigate = useNavigate()

  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity ?? 1),
    0
  )

  function handleCheckout() {
    onClose()
    navigate('/checkout')
  }

  return (
    <div className="cart-sidebar">
      <div className="cart-header">
        <h2>Your Cart 🛒</h2>
        <button className="close-btn" onClick={onClose}>✕</button>
      </div>

      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty!</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item, index) => (
              <div className="cart-item" key={index}>
                     <img src={item.image} alt={item.name} />
            <div className="cart-item-info">
                      <p className="cart-item-brand">{item.brand}</p>
    <p className="cart-item-name">{item.name}</p>
    <p className="cart-item-price">${(item.price * (item.quantity ?? 1)).toFixed(2)}</p>
                  </div>
                  <p className="cart-item-quantity">x{item.quantity ?? 1}</p>
                </div>
  
            ))}
          </div>
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <Link to="/cart" onClick={onClose}>
              <button className="view-cart-btn">View Full Cart</button>
            </Link>
            <button className="checkout-btn" onClick={handleCheckout}>
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default Cart