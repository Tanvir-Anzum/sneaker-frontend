import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './pages/Hero'
import ProductCard from './pages/ProductCard'
import About from './pages/About'
import Cart from './components/Cart'
import CartPage from './pages/CartPage'
import ProtectedRoute from './components/ProtectedRoute'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import Signup from './pages/Signup'
import FilterBar from './components/FilterBar'
import Footer from './components/Footer'

function App() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem('cart')) || []
  )
  const [cartOpen, setCartOpen] = useState(false)
  const [filters, setFilters] = useState({
    search: '', brand: '', minPrice: '', maxPrice: '', sort: ''
  })

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const params = new URLSearchParams()
        if (filters.search) params.append('search', filters.search)
        if (filters.brand) params.append('brand', filters.brand)
        if (filters.minPrice) params.append('minPrice', filters.minPrice)
        if (filters.maxPrice) params.append('maxPrice', filters.maxPrice)
        if (filters.sort) params.append('sort', filters.sort)

        const res = await fetch(`http://localhost:5000/api/products?${params.toString()}`)
        const data = await res.json()
        setProducts(data)
      } catch (err) {
        console.log(err)
      }
    }
    fetchProducts()
  }, [filters])

  const addToCart = (product) => {
    const existingItem = cart.find(item => item._id === product._id)
    let updatedCart
    if (existingItem) {
      updatedCart = cart.map(item =>
        item._id === product._id
          ? { ...item, quantity: (item.quantity ?? 1) + 1 }
          : item
      )
    } else {
      updatedCart = [...cart, { ...product, quantity: 1 }]
    }
    setCart(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart))
  }

  function removeFromCart(id) {
    setCart(cart.filter(item => item._id !== id))
  }

  function clearCart() {
    setCart([])
    localStorage.removeItem('cart')
  }

  return (
    <BrowserRouter>
      <Navbar
        cartCount={cart.reduce((sum, item) => sum + (item.quantity ?? 1), 0)}
        onCartClick={() => setCartOpen(true)}
        onCartClose={() => setCartOpen(false)}
      />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <div style={{ padding: '0 1.5rem' }}>
               <FilterBar filters={filters} setFilters={setFilters} />
            </div>
            <div className="container">
              {products.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#888', marginTop: '2rem' }}>
                  No products found.
                </p>
              ) : (
                products.map(product => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    onAddToCart={addToCart}
                    onCartClose={() => setCartOpen(false)}
                  />
                ))
              )}
            </div>
          </>
        } />
        <Route path="/about" element={<About />} />
        <Route path="/cart" element={
          <CartPage cart={cart} onRemove={removeFromCart} />
        } />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/checkout" element={
          <ProtectedRoute>
            <Checkout cart={cart} onOrderPlaced={clearCart} />
          </ProtectedRoute>
        } />
      </Routes>

      {cartOpen && (
        <Cart cart={cart} onClose={() => setCartOpen(false)} />
      )}
      <Footer/>
    </BrowserRouter>
  )
}

export default App