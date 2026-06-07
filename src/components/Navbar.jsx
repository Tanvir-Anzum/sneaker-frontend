import { Link, useNavigate } from 'react-router-dom'
import './Navbar.css'
import { useAuth } from '../context/AuthContext'

function Navbar({ cartCount, onCartClick, onCartClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
    onCartClose()
  }

  return (
    <header className="header">

      {/* Top utility bar */}
      <div className="top-bar">
        <div className="top-bar-inner">
          <span className="top-bar-left">Free delivery on orders over $100</span>
          <div className="top-bar-right">
            {user ? (
              <>
                <span className="top-user">👋 {user.name}</span>
                <span className="top-divider">|</span>
                <button className="top-btn" onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="top-btn" onClick={onCartClose}>Login</Link>
                <span className="top-divider">|</span>
                <Link to="/signup" className="top-btn" onClick={onCartClose}>Sign Up</Link>
              </>
            )}
            <span className="top-divider">|</span>
            <div className="top-cart" onClick={onCartClick}>
              🛒 <span className="top-cart-count">{cartCount}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="logo-link" onClick={onCartClose}>
            <h1 className="logo">Sneaker<span>Hub</span></h1>
          </Link>
          <nav>
            <Link to="/" onClick={onCartClose}>Home</Link>
            <Link to="/cart" onClick={onCartClose}>Cart</Link>
            <Link to="/about" onClick={onCartClose}>About</Link>
          </nav>
        </div>
      </div>

    </header>
  )
}

export default Navbar