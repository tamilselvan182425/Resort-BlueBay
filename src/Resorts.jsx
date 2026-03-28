
import { Link} from 'react-router-dom';
import './Resorts.css'


function Resorts() {
   
   
    return (
    <div className='Resorts'>
    <div className="row row-cols-1 row-cols-md-3 g-4">
  <div className="col cards">
    <div className="card">
      <img src="/Beachresort.webp" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <h5 className="card-title">Beach Resorts</h5>
        <p className="card-text">Where the ocean meets the sky,
my worries fade into the tide.
Soft sand, salty air, and quiet mornings,
this resort feels like a dream I don’t want to wake from.
Here, time slows down,
and peace finally finds me.</p>
        <Link to="/BeachResorts" className="btn btn-primary">See More</Link>
       
       
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/Sparesort.jpg" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <h5 className="card-title">Spa Resorts</h5>
        <p className="card-text">It is a short-range lodging facility with the main idea of providing spa services to extend healthy habits of visitors. 
        Traditionally, such spas were located near natural hot springs or sources of mineral waters.</p>
        <Link to="/SpaResorts" className="btn btn-primary">See More</Link>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/golfresort.avif" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <h5 className="card-title">Golf Resorts</h5>
        <p className="card-text">These resorts specifically cater to the sport of Golf, 
        and take in one or more golf course and or clubhouse. 
        Golf resorts typically offers Golf packages to visitors that consist of cart fees, range balls, luxury accommodations and meals</p>
        <Link to="/GolfResorts" className="btn btn-primary">See More</Link>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/familyresort.avif" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <h5 className="card-title">Family Resorts</h5>
        <p className="card-text">Where laughter fills every corner,
and love feels as wide as the open sky.
A family resort is not just a place to stay,
it’s where memories are made and hearts feel at home.
Here, every moment becomes a story,
we’ll tell for a lifetime.</p>
        
        <Link to="/FamilyResorts" className="btn btn-primary">See More</Link>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/weddingresort.webp" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <h5 className="card-title">Wedding Resorts</h5>
        <p className="card-text">Where love meets the open sky,
and promises are written in the breeze.
A wedding resort becomes our forever place,
decorated with laughter, dreams.
Here, two hearts become one story,
and every sunset blesses our beginning.</p>
        <Link to="/WeddingResorts" className="btn btn-primary">See More</Link>
      </div>
    </div>
  </div>
  <div className="col cards">
    <div className="card">
      <img src="/mountainresorts.avif" className="card-img-top imgs" alt="..." />
      <div className="card-body">
        <h5 className="card-title">Mountain Resort</h5>
        <p className="card-text">Mountain resorts are situated across the base of a mountain. 
        Such resort offers activities like snowmobiling, downhill skiing, sightseeing, cross country skiing and more.</p>
        <Link to="/MountainResorts" className="btn btn-primary">See More</Link>
      </div>
    </div>
  </div>
</div>
    </div>
  )
}

export default Resorts