import Footer from './Footer';
import './Service.css';

function Service() {
  return (
    <div>
    
    <div className="services-page">
      <h1 className="services-title">Our Services</h1>
      <p className="services-subtitle">
        Experience comfort, luxury, and unforgettable moments at our resort.
      </p>

      <div className="services-container">
        <div className="service-card">
          <h3>Luxury Rooms</h3>
          <p>
            Spacious, air-conditioned rooms with ocean views, premium bedding,
            free Wi-Fi, and 24/7 room service for a relaxing stay.
          </p>
        </div>

        <div className="service-card">
          <h3>Swimming Pool</h3>
          <p>
            Enjoy our crystal-clear swimming pool with poolside loungers,
            safety-trained staff, and a peaceful tropical atmosphere.
          </p>
        </div>

        <div className="service-card">
          <h3>Beach Access</h3>
          <p>
            Direct access to a private beach where you can relax, walk along the
            shore, or enjoy beautiful sunset views.
          </p>
        </div>

        <div className="service-card">
          <h3>Restaurant & Dining</h3>
          <p>
            Multi-cuisine restaurant serving fresh seafood, local specialties,
            and international dishes prepared by expert chefs.
          </p>
        </div>

        <div className="service-card">
          <h3>Spa & Wellness</h3>
          <p>
            Rejuvenate your body and mind with our spa therapies, massages, and
            wellness programs in a calm environment.
          </p>
        </div>

        <div className="service-card">
          <h3>24/7 Support</h3>
          <p>
            Our friendly staff is available around the clock to assist with
            bookings, travel arrangements, and guest requests.
          </p>
        </div>
      </div>
    </div>
    <Footer/>
    </div>
  );
}



export default Service;