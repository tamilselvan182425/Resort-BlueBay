import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import { useState } from "react";

function Login() {
    
    const [open, setOpen] = useState(false);

    const navigate = useNavigate();
   
  return (
    <div className="login">
      <nav className="navbar">
  <div className="container-fluid" >
    <Link to={'/'} className="name">BlueBay</Link>

    <div className="hamburger" onClick={() => setOpen(!open)}>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    </div>
    <ul className= {`nav-links ${open ? 'active' : ''}`} >
  
  <li className=" navbar nav-item">
    <Link to={"/"} className="color">Home</Link>
  </li>
  <li className="navbar nav-item">
    <Link to={"/About"} className="color">About</Link>
  </li>
  <li className="navbar nav-item">
    <Link to={"/Resorts"} className="color">Resorts</Link>
  </li>
  <li className="navbar nav-item">
    <Link to={"/Service"} className="color">Service</Link>
  </li>


  <form className="d-flex" role="login">

    <button type="button" className="btn1 btn-primary"  onClick={() => navigate("/LoginPage")}>Login</button>
  </form>
  </ul>
  </div>
</nav>

     
    </div> 
  )
}

export default Login