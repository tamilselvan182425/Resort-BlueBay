import { useNavigate } from "react-router-dom";
import "./SpaResort.css"

function SpaResorts() {
    const navigate = useNavigate();

   const bookNow = (room, price) => {
    navigate("/Booking", {
      state: {
        name: room,
        price: price,
      },
    });
  };
  return (
    <div>
    <div className="row row-cols-1 row-cols-md-3 g-4">
  <div className="col cards">
    <div className="card">
      <img src="/spa1.webp" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Wake up to waves, fall asleep to the sound of the sea.</p>
       <h4><strong>₹3000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("SpaResort", 3000)}>
              Book Now
            </button>
        
        
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/spa2.jpg" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Comfort wrapped in ocean breeze and golden sunsets.</p>
        <h4><strong>₹3000 / room</strong></h4>
         <button className="btn btn-primary"
              onClick={() => bookNow("SpaResort", 3000)}>
              Book Now
            </button>
        
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/spa3.jpg" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Your private sanctuary for rest, renewal, and relaxation.</p>
        <h4><strong>₹3000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("SpaResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/spa4.webp" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Let every breath feel lighter in a space made for healing.</p>
       <h4><strong>₹3000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("SpaResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/spa5.jpg" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Where comfort meets calm and stress has no address.</p>
        <h4><strong>₹3000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("SpaResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/spa6.avif" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Designed for deep rest and gentle mornings.</p>
        <h4><strong>₹3000 / room</strong></h4> 
        <button className="btn btn-primary"
              onClick={() => bookNow("SpaResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
</div>
    </div>
  )
}

export default SpaResorts