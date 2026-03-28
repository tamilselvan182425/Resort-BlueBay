import { useNavigate } from "react-router-dom";
import "./GolfResort.css"

function GolfResorts() {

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
      <img src="/golf1.jpg" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Wake up to fairway views and fresh morning greens.</p>
       <h4><strong>₹3000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("GolfResort", 3000)}>
              Book Now
            </button>
        
        
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/golf22.jpg" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">A perfect stay, just steps from your next great swing.</p>
       <h4><strong>₹3000 / room</strong></h4>
         <button className="btn btn-primary"
              onClick={() => bookNow("GolfResort", 3000)}>
              Book Now
            </button>
       
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/golf3.avif" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Relax in luxury after a day on the greens.</p>
        <h4><strong>₹3000 / room</strong></h4> 
        <button className="btn btn-primary"
              onClick={() => bookNow("GolfResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/golf4.cms" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Rooms designed for champions of comfort.</p>
        <h4><strong>₹3000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("GolfResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/golf5.jpg" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Where every morning begins with a winning view.</p>
        <h4><strong>₹3000 / room</strong></h4>  
        <button className="btn btn-primary"
              onClick={() => bookNow("GolfResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/golf6.jpg" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Premium comfort surrounded by endless green horizons.</p>
        <h4><strong>₹3000 / room</strong></h4> 
        <button className="btn btn-primary"
              onClick={() => bookNow("GolfResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
</div>
    </div>
  )
}

export default GolfResorts