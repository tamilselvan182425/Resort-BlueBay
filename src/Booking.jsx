
import "./Booking.css";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();

  // Get data from BeachResorts page
  const { name, price } = location.state || {};

  const [rooms, setRooms] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: "1",
    roomType: name || "Standard",
  });

    const calculateDays = () => {
  if (!formData.checkIn || !formData.checkOut) return 1;

  const checkInDate = new Date(formData.checkIn);
  const checkOutDate = new Date(formData.checkOut);

  const diffTime = checkOutDate - checkInDate;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays > 0 ? diffDays : 1;
};

  const days = calculateDays();
const totalPrice = price ? price * rooms * days : 0;


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.checkIn ||
      !formData.checkOut
    ) {
      alert("Please fill all required fields");
      return;
    }

    alert(
      `Booking Confirmed!\n\n` +
      `Resort: ${formData.roomType}\n` +
      `Rooms: ${rooms}\n` +
      `Total Price: ₹${totalPrice}\n\n` +
      `Thank you, ${formData.name}!`
    );

    setFormData({
      name: "",
      email: "",
      phone: "",
      checkIn: "",
      checkOut: "",
      guests: "1",
      roomType: "Standard",
    });

    setRooms(1);
  };






  // If user opens booking page directly
  if (!name || !price) {
    return (
      <div className="booking-page">
        <h2>No resort selected</h2>
        <button className="booking-btn" onClick={() => navigate("/")}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="booking-page">

      <form className="booking-form" onSubmit={handleSubmit}>
       <h1 className="booking-title">Book Your Stay</h1>
      <p className="booking-subtitle">
        Plan your perfect getaway with us at BlueBay Resort
      </p>

      <div className="price-box">
        <h3>Selected Resort: {name}</h3>
        <p>Price per Room: ₹{price}</p>

        <label>Number of Rooms:</label>
        <input
          type="number"
          min="1"
          value={rooms}
          onChange={(e) => setRooms(Number(e.target.value))}
        />
        <h2>Number of Days: {days}</h2>
        <h2>Total Price: ₹{totalPrice}</h2>
      </div>
        <div className="form-group">
          <label>Full Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
          />
        </div>

        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
        </div>

        <div className="form-group">
          <label>Phone *</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Check-in *</label>
            <input
              type="date"
              name="checkIn"
              value={formData.checkIn}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Check-out *</label>
            <input
              type="date"
              name="checkOut"
              value={formData.checkOut}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Guests</label>
            <select
              name="guests"
              value={formData.guests}
              onChange={handleChange}
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
            </select>
          </div>

          <div className="form-group">
            <label>Room Type</label>
            <select
              name="roomType"
              value={formData.roomType}
              onChange={handleChange}
            >
              <option>{name}</option>
              <option>Standard</option>
              <option>Deluxe</option>
              <option>Sea View</option>
              <option>Luxury Suite</option>
            </select>
          </div>
        </div>

        <button type="submit" className="booking-btn">
          Confirm Booking
        </button>
      </form>
    </div>
  );
}

export default Booking;
