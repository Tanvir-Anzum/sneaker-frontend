import './Hero.css'

function Hero() {
  return (
    <div className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <span className="hero-tag">New Collection 2026</span>
          <h1>Step Into <br/><span>Greatness</span></h1>
          <p>Premium sneakers crafted for those who dare to stand out. Elevate your style.</p>
          <div className="hero-buttons">
            <button className="hero-btn-primary">Shop Now</button>
            <button className="hero-btn-secondary">View All</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero