import { Link } from 'react-router-dom';
import './About.css'
import Footer from './Footer';
function About() {


  return (
    <div className="about-container" id='About'>
      <section className="about-hero">
        <h1>Welcome to <span>Blue Bay</span> Resort</h1>
        <p>
          Experience luxury, comfort, and nature in one unforgettable stay.
        </p>
      </section>

      <section className="about-content">
        <div className="about-text">
          <h2>About Our Resort</h2>
          <p>
            BlueBay Resort is located amidst breathtaking landscapes,
            offering world-class hospitality with modern amenities.
            Our mission is to provide guests with peace, relaxation,
            and premium comfort.
          </p>

          <p>
            From luxury rooms to adventure activities, we ensure every
            moment of your stay is memorable.
          </p>

          <p>Our in-house restaurant offers a delightful culinary experience, 
          serving a wide selection of local and international cuisines. Fresh ingredients, 
          expert chefs, and carefully curated menus ensure every meal is both flavorful and satisfying.
          </p>

          <p>BlueBay Resort offers a variety of activities designed to enhance your stay. 
          From swimming and spa relaxation to nature walks and adventure experiences, 
          there is something for every guest to enjoy.
          </p>
        </div>

        <div className="about-image">
          <img
            src="/image4.webp"
            alt="Resort View"
          />
        </div>
      </section>

      <section className="about-features">
        <h2>Why Choose Us</h2>
        <div className="features-grid">
          <div className="feature-card"><Link to="/Resorts">🌴 Scenic Location </Link></div>
          <div className="feature-card"><Link to="/Resorts">🏊 Luxury Swimming Pool</Link></div>
          <div className="feature-card"><Link to="/Resorts">🍽 Fine Dining</Link></div>
          <div className="feature-card"><Link to="/Resorts">🛏 Premium Rooms</Link></div>
        </div>
      </section>
      <Footer/> 
    </div>
  );

}

export default About