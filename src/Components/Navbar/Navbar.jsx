import React from 'react'
import './Navbar.css'
import Logo from '../../assets/logo.png'
import Search_icon from '../../assets/search_icon.svg'
import Bell_icon from '../../assets/bell_icon.svg'
import Profile_img from '../../assets/profile_img.png'
import caret_icon from '../../assets/caret_icon.svg'

const Navbar = () => {
  return (
    <div className='Navbar'>
      <div className="navbar-left">
        <img src={Logo} alt="" />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browes By Languages</li>
        </ul>
      </div>
      <div className="navbar-right">
        <img src={Search_icon} alt="" className='icons' />
        <p>Children</p>
        <img src={Bell_icon} alt="" className='icons' />
        <div className="navbar-profile">
        <img src={Profile_img} alt="" className='Profile'/>
        <img src={caret_icon} alt="" />
        <div className="dropdown">
          <p>Sign Out Of Netflex</p>
        </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar