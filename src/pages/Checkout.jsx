import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js'
import './Checkout.css'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY)

function CheckoutForm({ cart, onOrderPlaced }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const stripe = useStripe()
  const elements = useElements()

  const [form, setForm] = useState({
    name: '', email: '', address: '', building: '',
    area: '', city: '', region: '', country: ''
  })
  const [saved, setSaved] = useState(false)
  const [placed, setPlaced] = useState(false)
  const [loading, setLoading] = useState(true)
  const [paying, setPaying] = useState(false)
  const [payError, setPayError] = useState(null)

  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity ?? 1), 0
  )

  useEffect(() => {
    if (!user || !user.token) { setLoading(false); return }
    const fetchAddress = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/users/address', {
          headers: { Authorization: `Bearer ${user.token}` }
        })
        if (!res.ok) { setLoading(false); return }
        const data = await res.json()
        if (data && data.name) {
          setForm(prev => ({ ...prev, ...data }))
          setSaved(true)
        }
      } catch (err) {
        console.log(err)
      } finally {
        setLoading(false)
      }
    }
    fetchAddress()
  }, [])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setSaved(false)
  }

  async function handleSave(e) {
    e.preventDefault()
    const { name, email, address, building, area, city, region, country } = form
    if (!name || !email || !address || !building || !area || !city || !region || !country) {
      alert('Please fill in all shipping fields')
      return
    }
    try {
      const res = await fetch('http://localhost:5000/api/users/address', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify({ name, email, address, building, area, city, region, country })
      })
      if (res.ok) setSaved(true)
    } catch (err) {
      alert('Could not save address')
    }
  }

  async function handlePay() {
    if (!saved || !stripe || !elements) return
    setPaying(true)
    setPayError(null)

    try {
      const res = await fetch('http://localhost:5000/api/create-payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: total })
      })
      const data = await res.json()
      console.log('Payment intent:', data)
      const { clientSecret } = data

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: {
            name: form.name,
            email: form.email,
          }
        }
      })

      console.log('Stripe result:', result)

      if (result.error) {
        setPayError(result.error.message)
        setPaying(false)
        return
      }

      const orderRes = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify({ items: cart, shippingInfo: form, total })
      })
      const orderData = await orderRes.json()
      console.log('Order response:', orderData)

      if (!orderRes.ok) {
        alert(orderData.message)
        setPaying(false)
        return
      }

      onOrderPlaced()
      setPlaced(true)
    } catch (err) {
      console.log('Full error:', err)
      setPayError('Something went wrong. Please try again.')
    }

    setPaying(false)
  }

  if (loading) return <p style={{ textAlign: 'center', marginTop: '2rem' }}>Loading...</p>

  if (placed) {
    return (
      <div className="checkout-success">
        <h2>✅ Order Placed!</h2>
        <p>Thanks for your purchase. Your sneakers are on the way!</p>
        <button onClick={() => navigate('/')}>Back to Home</button>
      </div>
    )
  }

  return (
    <div className="checkout-container">
      <div className="checkout-left">
        <h2>Shipping Info</h2>
        <form onSubmit={handleSave}>
          <div className="checkout-section">
            <div className="checkout-field">
              <label>Full Name</label>
              <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} />
            </div>
            <div className="checkout-field">
              <label>Email</label>
              <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
            </div>
            <div className="checkout-field">
              <label>Street Address</label>
              <input name="address" placeholder="Street Address" value={form.address} onChange={handleChange} />
            </div>
            <div className="checkout-field">
              <label>Building / Apartment</label>
              <input name="building" placeholder="Building / Apartment" value={form.building} onChange={handleChange} />
            </div>
            <div className="checkout-field">
              <label>Area / Neighborhood</label>
              <input name="area" placeholder="Area" value={form.area} onChange={handleChange} />
            </div>
            <div className="checkout-field">
              <label>City</label>
              <input name="city" placeholder="City" value={form.city} onChange={handleChange} />
            </div>
            <div className="checkout-field">
              <label>Region / State</label>
              <input name="region" placeholder="Region" value={form.region} onChange={handleChange} />
            </div>
            <div className="checkout-field">
              <label>Country</label>
              <input name="country" placeholder="Country" value={form.country} onChange={handleChange} />
            </div>
          </div>
          <button type="submit" className="save-btn">
            {saved ? '✅ Saved' : 'Save Address'}
          </button>
        </form>

        <div className="stripe-section">
          <h2>Payment Details</h2>
          <div className="card-element-wrapper">
            <CardElement options={{
              style: {
                base: {
                  fontSize: '15px',
                  color: '#111',
                  '::placeholder': { color: '#aaa' }
                }
              }
            }} />
          </div>
          {payError && <p className="pay-error">{payError}</p>}
        </div>
      </div>

      <div className="checkout-right">
        <h2>Order Summary</h2>
        {cart.length === 0 ? (
          <p className="empty">Your cart is empty!</p>
        ) : (
          <>
            {cart.map((item, i) => (
              <div className="checkout-item" key={i}>
                <img src={item.image} alt={item.name} />
                <div className="checkout-item-info">
                  <p className="checkout-item-brand">{item.brand}</p>
                  <p className="checkout-item-name">{item.name}</p>
                  <p className="item-price">${(item.price * (item.quantity ?? 1)).toFixed(2)}</p>
                </div>
                <p className="item-qty">x {item.quantity ?? 1}</p>
              </div>
            ))}
            <div className="checkout-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button
              className="checkout-btn"
              onClick={handlePay}
              disabled={!saved || paying}
            >
              {paying ? 'Processing...' : `Pay $${total.toFixed(2)}`}
            </button>
          </>
        )}
      </div>
    </div>
  )
}

function Checkout({ cart, onOrderPlaced }) {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm cart={cart} onOrderPlaced={onOrderPlaced} />
    </Elements>
  )
}

export default Checkout