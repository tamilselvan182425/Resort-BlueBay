import { useNavigate } from "react-router-dom";
import "./WeddingResort.css"

function WeddingResorts() {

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
      <img src="/wedding1.jpg" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">A room wrapped in romance and quiet promises.</p>
        <h4><strong>₹3000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("WeddingResort", 3000)}>
              Book Now
            </button>
        
        
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/wedding2.jpg" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Soft lights, gentle moments, and hearts joined as one.</p>
        <h4><strong>₹3000 / room</strong></h4>
         <button className="btn btn-primary"
              onClick={() => bookNow("WeddingResort", 3000)}>
              Book Now
            </button>
      
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/wedding3.webp" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">A peaceful space for newly written love stories.</p>
        <h4><strong>₹3000 / room</strong></h4> 
        <button className="btn btn-primary"
              onClick={() => bookNow("WeddingResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/wedding4.webp" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Where every sunset feels like a blessing on your union.</p>
        <h4><strong>₹3000 / room</strong></h4> 
        <button className="btn btn-primary"
              onClick={() => bookNow("WeddingResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/wedding5.webp" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Luxury designed for love, laughter, and lifelong memories.</p>
        <h4><strong>₹3000 / room</strong></h4> 
        <button className="btn btn-primary"
              onClick={() => bookNow("WeddingResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/wedding6.avif" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Every love story deserves a beautiful beginning.</p>
        <h4><strong>₹3000 / room</strong></h4> 
        <button className="btn btn-primary"
              onClick={() => bookNow("WeddingResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
</div>
    </div>
  )
}

export default WeddingResorts