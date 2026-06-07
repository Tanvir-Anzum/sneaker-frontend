import './About.css'
import { useNavigate } from 'react-router-dom'

function About() {
  const navigate = useNavigate()

  return (
    <div className="about">

      <div className="about-hero">
        <p className="about-hero-tag">Our Story</p>
        <h1>Born to <span>Move.</span><br />Built to Last.</h1>
        <p>SneakerHub started with one idea — premium sneakers shouldn't cost a fortune. We bring you the best in footwear, curated for those who move with purpose.</p>
      </div>

      <div className="about-stats">
        <div className="about-stat">
          <div className="about-stat-num">12K+</div>
          <div className="about-stat-label">Happy Customers</div>
        </div>
        <div className="about-stat">
          <div className="about-stat-num">300+</div>
          <div className="about-stat-label">Products</div>
        </div>
        <div className="about-stat">
          <div className="about-stat-num">50+</div>
          <div className="about-stat-label">Brands</div>
        </div>
        <div className="about-stat">
          <div className="about-stat-num">2019</div>
          <div className="about-stat-label">Founded</div>
        </div>
      </div>

      <div className="about-section">
        <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" alt="sneaker" />
        <div>
          <p className="about-section-tag">Who We Are</p>
          <h2>Sneakers Are More Than Shoes</h2>
          <p>We believe footwear is self-expression. Every pair we carry is handpicked for quality, comfort, and style. From runners to lifestyle kicks, we obsess over every detail so you don't have to.</p>
        </div>
      </div>

      <div className="about-section alt">
        <img src="https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=500" alt="sneaker" />
        <div>
          <p className="about-section-tag">Our Mission</p>
          <h2>Quality You Can Feel With Every Step</h2>
          <p>From the first click to the last mile, we stand behind every product we sell. Free returns, fast shipping, and a team that actually cares — that's the SneakerHub promise.</p>
        </div>
      </div>

      <div className="about-values">
        <h2>What We Stand For</h2>
        <div className="about-values-grid">
          <div className="about-value">
            <div className="about-value-icon">✦</div>
            <h3>Quality First</h3>
            <p>Every product is vetted for materials, build, and comfort before it hits our shelves.</p>
          </div>
          <div className="about-value">
            <div className="about-value-icon">✦</div>
            <h3>Fast Delivery</h3>
            <p>We ship fast and free on orders over $100. Your sneakers shouldn't wait.</p>
          </div>
          <div className="about-value">
            <div className="about-value-icon">✦</div>
            <h3>Customer Love</h3>
            <p>Real support from real people. We're here every step of the way.</p>
          </div>
        </div>
      </div>

      <div className="about-cta">
        <h2>Ready to Find Your Pair?</h2>
        <p>Explore our latest collection and step into something great.</p>
        <button onClick={() => navigate('/')}>Shop Now</button>
      </div>

    </div>
  )
}

export default About