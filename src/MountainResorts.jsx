import { useNavigate } from "react-router-dom";
import "./MountainResort.css"

function MountainResorts() {

    const navigate = useNavigate();

   const bookNow = (resortName, price) => {
    navigate("/Booking", {
      state: {
        name: resortName,
        price: price,
      },
    });
  };
  return (
    <div>
    <div className="row row-cols-1 row-cols-md-3 g-4">
  <div className="col cards">
    <div className="card">
      <img src="/mountainroom1.avif" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Wake up above the clouds, surrounded by silent peaks.</p>
        <h4><strong>₹3000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("MountainResort", 3000)}>
              Book Now
            </button>
        
        
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/mountainroom2.jpg" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Fresh air, quiet nights, and endless horizons outside your window.</p>
        <h4><strong>₹3000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("MountainResort", 3000)}>
              Book Now
            </button>
        
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/mountainroom3.jpg" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Comfort tucked into the heart of nature’s beauty.</p>
        <h4><strong>₹3000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("MountainResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/mountainroom4.jpg" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Where every sunrise feels closer to the sky.</p>
        <h4><strong>₹3000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("MountainResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/mountainroom5.webp" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">A cozy retreat after a day of mountain adventures.</p>
        <h4><strong>₹3000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("MountainResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/mountainroom6.jpg" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">A peaceful escape wrapped in cool breezes and warm comfort.</p>
        <h4><strong>₹3000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("MountainResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
</div>
    </div>
  )
}

export default MountainResorts