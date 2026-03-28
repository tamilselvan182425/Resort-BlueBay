import { useNavigate } from "react-router-dom";
import "./BeachResort.css"

function BeachResorts() {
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
      <img src="/pool image1.jpg" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <h6>Where every room opens to a view that feels like a dream.</h6>
       <h4><strong>₹3000 / room</strong></h4>
            <button className="btn btn-primary"
              onClick={() => bookNow("BeachResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/image2.avif" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <h6>Your private escape, just steps away from the shoreline.</h6>
        <h5><strong>₹4500 / room</strong></h5>
        <button className="btn btn-primary"
              onClick={() => bookNow("BeachResort", 4500)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/image3.avif" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <h6>A room designed for relaxation, with the beach as your backyard.</h6>
       <h4><strong>₹5000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("BeachResort", 5000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/resort4.webp" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <h6>Sun, sand, and serenity — all from your doorstep.</h6>
       <h4><strong>₹3500 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("BeachResort", 3500)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/resort5.webp" className="card-img-top imgs" alt="..." />
      <div className="card-body">
       <h6>Every sunrise here feels like a personal gift from the ocean.</h6>
       <h4><strong>₹7000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("BeachResort", 7000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/resort2.webp" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <h6>Where luxury meets the endless blue horizon.</h6>
       <h4><strong>₹5000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("BeachResort", 5000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
</div>
    </div>
  )
}

export default BeachResorts