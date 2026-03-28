import React from 'react'

import {BrowserRouter as Router, Routes,Route,  } from 'react-router-dom';
import About from './About';
import Home from './Home';
import Login from './Login';
import Resorts from './Resorts';
import BeachResorts from './BeachResorts';
import FamilyResorts from './FamilyResorts';
import MountainResorts from './MountainResorts';
import WeddingResorts from './WeddingResorts';
import SpaResorts from './SpaResorts';
import GolfResorts from './GolfResorts';
import Service from './Service';
import Booking from './Booking';
import LoginPage from './LoginPage';
import SignupPage from './SignupPage';
import AdminPanel from './Admin/AdminPanel';
function App() {
 

  return (
    <div>
     
  <Login/>
  <Routes>
  <Route path='/' element={<Home/>}></Route>
  <Route path='/About' element={<About/>}></Route>
  <Route path='/Resorts' element={<Resorts/>}></Route>
  <Route path='/BeachResorts' element={<BeachResorts/>}></Route>
  <Route path='/FamilyResorts' element={<FamilyResorts/>}></Route>
  <Route path='/MountainResorts' element={<MountainResorts/>}></Route>
  <Route path='/WeddingResorts' element={<WeddingResorts/>}></Route>
  <Route path='/SpaResorts' element={<SpaResorts/>}></Route>
  <Route path='/GolfResorts' element={<GolfResorts/>}></Route>
  <Route path='/Service' element={<Service/>}></Route>
  <Route path='/Booking' element={<Booking/>}></Route>
  <Route path='/LoginPage' element={<LoginPage/>}></Route>
  <Route path='/SignupPage' element={<SignupPage/>}></Route>
  <Route path='/AdminPanel' element={<AdminPanel/>}></Route>
  </Routes>
  

    </div>
  )
}

export default App
