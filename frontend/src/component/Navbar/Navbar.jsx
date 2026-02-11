import React, { useState } from 'react'
import './navbar.css'
import {assets} from '../../assets/assets'
 
import { Link } from 'react-router-dom'

const Navbar = () => {
  const[menu,setMenu]= useState("home")
  return (
      <> 
       <div className="top-bar">
          <img src={assets.telephone} alt="" className='phone'/>
          <div className='numero'>+21633668877</div>
          <img src={assets.localisation} alt="" className='local'/>
          <div className='localis'>Tunis 2000</div>
       </div>

      
      <div className="navbar">
        <img src={assets.logo} alt="" className='logo'/>
        <ul className="navbar-menu">
          <li onClick={()=>setMenu("home")} className={menu =='home'?"active":""}>home</li>
          <li onClick={()=>setMenu("productus")} className={menu=='products'?"active":""}>products</li>
          <li onClick={()=>setMenu("contact us")} className={menu=='contact us'?"active":""}>contact us</li>
        </ul>
        <div className="navbar-right">
          <img src={assets.search} alt=""/>
          <div className="navbar-search">
              <img src={assets.panier} alt=""/>
          </div>
          <button>sign</button>
        </div>
       </div>
      </> 
    
  )
}

export default Navbar
