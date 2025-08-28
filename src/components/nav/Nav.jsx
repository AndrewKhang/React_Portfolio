import React from 'react'
import { AiOutlineHome } from "react-icons/ai";
import { FaRegCircleUser } from "react-icons/fa6";
import { LuBook,LuMessageSquareMore } from "react-icons/lu";
import { RiServiceLine } from "react-icons/ri";
import './nav.css'
import { useState } from 'react';
const Nav = () => {
  const[activeNav, setActiveNav] = useState('#')
  return (
    <nav>
      <a href='#'  onClick={()=> setActiveNav('#')} className={activeNav === '#' ? 'active' : ''}><AiOutlineHome/></a>
      <a href='#about' onClick={()=> setActiveNav('#about')} className={activeNav === '#about' ? 'active' : ''}><FaRegCircleUser/></a>
      <a href='#experience' onClick={()=> setActiveNav('#experience')} className={activeNav === '#experience' ? 'active' : ''}><LuBook/></a>
      <a href='#services' onClick={()=> setActiveNav('#services')} className={activeNav === '#services' ? 'active' : ''}><RiServiceLine/></a>
      <a href='#contact' onClick={()=> setActiveNav('#contact')} className={activeNav === '#contact' ? 'active' : ''}><LuMessageSquareMore/></a>

    </nav>
  )
}

export default Nav
