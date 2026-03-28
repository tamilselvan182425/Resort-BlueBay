import React from 'react'
import { useNavigate } from "react-router-dom";
import "./FamilyResort.css";

function FamilyResorts() {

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
      <img src="/resort1.jpg" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Where every corner holds a family memory in the making.</p>
       <h4><strong>₹3000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("FamilyResort", 3000)}>
              Book Now
            </button>
        
        
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/resort2.webp" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Comfort for parents, fun for kids, and joy for everyone.</p>
       <h4><strong>₹3000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("FamilyResort", 3000)}>
              Book Now
            </button>
       
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/villaimage1.avif" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">A home away from home, built for family moments.</p>
        <h4><strong>₹3000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("FamilyResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/villaimage2.webp" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Wake up to smiles, stories, and shared adventures.</p>
       <h4><strong>₹3000 / room</strong></h4>   
        <button className="btn btn-primary"
              onClick={() => bookNow("FamilyResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/villaimage3.jpeg" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Where family time becomes the best part of the stay.</p>
       <h4><strong>₹3000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("FamilyResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/villaimage4.webp" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <p className="card-text">Rest, play, and reconnect under one cozy roof.</p>
       <h4><strong>₹3000 / room</strong></h4>
        <button className="btn btn-primary"
              onClick={() => bookNow("FamilyResort", 3000)}>
              Book Now
            </button>
      </div>
    </div>
  </div>
</div>
    </div>
  )
}

export default FamilyResorts