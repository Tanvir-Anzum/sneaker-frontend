import { useNavigate } from 'react-router-dom'
import './CartPage.css'

function CartPage({ cart, onRemove }) {
  const navigate = useNavigate()

  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity ?? 1), 0
  )

  if (cart.length === 0) {
    return (
      <div className="cartpage-empty">
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <button onClick={() => navigate('/')}>Shop Now</button>
      </div>
    )
  }

  return (
    <div className="cartpage-container">
      <h1 className="cartpage-title">Your Cart</h1>

      <div className="cartpage-layout">
        <div className="cartpage-items">
          {cart.map((item, i) => (
            <div className="cartpage-item" key={i}>
              <img src={item.image} alt={item.name} />
              <div className="cartpage-item-info">
                <p className="cartpage-item-brand">{item.brand}</p>
                <p className="cartpage-item-name">{item.name}</p>
                <p className="cartpage-item-price">
                  ${(item.price * (item.quantity ?? 1)).toFixed(2)}
                </p>
              </div>
              <div className="cartpage-item-right">
                <p className="cartpage-item-qty">Qty: {item.quantity ?? 1}</p>
                <button
                  className="cartpage-remove-btn"
                  onClick={() => onRemove(item._id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cartpage-summary">
          <h2>Order Summary</h2>
          <div className="cartpage-summary-row">
            <span>Items ({cart.length})</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="cartpage-summary-row">
            <span>Delivery</span>
            <span>{total >= 100 ? 'Free' : '$10.00'}</span>
          </div>
          <div className="cartpage-summary-total">
            <span>Total</span>
            <span>${total >= 100 ? total.toFixed(2) : (total + 10).toFixed(2)}</span>
          </div>
          <button
            className="cartpage-checkout-btn"
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout
          </button>
          <button
            className="cartpage-continue-btn"
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  )
}

export default CartPage