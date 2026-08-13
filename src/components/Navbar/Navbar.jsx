import React from 'react'
import './Navbar.css'
import logo from '../../assets/Foody Zone.svg'

const Navbar = () => {
  return (
    <div className='navbar'>
        <div className="logo">
        <img src={logo} alt="" />   
        <input type="text" />
        </div>
        <ul>
            
                <li>ALL</li>
                <li>BREAKFAST</li>
                <li>LUNCH</li>
                <li>DINNER</li>
        
        </ul>

    </div>
  )
}

export default Navbar
