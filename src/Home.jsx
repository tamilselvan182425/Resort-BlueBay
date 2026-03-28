import Footer from './Footer';
import './Home.css';

function Home() {
  return (
    <div id='Home'>
    <div id="carouselExampleDark" className="carousel carousel-dark slide">
  <div className="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div className="carousel-inner">
    <div className="carousel-item active" data-bs-interval="10000">
      <img src="/hotel7.webp" className="image d-block w-100" alt="..." />
      <div className="carousel-caption d-none d-md-block">
        <h5>Your Escape Starts Here</h5>
        <p>Experience luxury, comfort, and breathtaking ocean views at BlueBay Resort.</p>
      </div>
    </div>
    <div className="carousel-item" data-bs-interval="2000">
      <img src="/hotel2.jpg" className="image d-block w-100" alt="..." />
      <div className="carousel-caption d-none d-md-block">
        <h5>Where Every Stay Feels Special</h5>
        <p>Relax in elegant rooms, enjoy world-class service, and create unforgettable memories</p>
      </div>
    </div>
    <div className="carousel-item">
      <img src="/hotel3.jfif" className="image d-block w-100" alt="..." />
      <div className="carousel-caption d-none d-md-block">
        <h5>Your Perfect Beach Getaway</h5>
        <p>Private beaches, crystal-clear pools, and peaceful surroundings await you.</p>
      </div>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
<Footer/>
    </div>
    
  )
}

export default Home