import React from 'react'
import './about.css'
import ME from '../../assets/me-about.jpg'
import { FaAward } from "react-icons/fa";
import { FiUsers } from "react-icons/fi";
import { PiFoldersBold } from "react-icons/pi";
const About = () => {
  return (
  <section id='about'>
  <h5> Get To Know</h5>
  <h2> About Me</h2>
  <div className="container about_container">
    <div className="about_me">
      <div className="about_me-image">
        <img src={ME} alt="About Image"/>
      </div>
    </div>
    <div className="about_content">
      <div className="about_cards">
        <article className="about_card">
        <FaAward className='about_icon'/>
          <h5>Experience</h5>
          <small> 1 year Working</small>
        </article>
        <article className="about_card">
        <FiUsers className='about_icon'/>
          <h5>Clients</h5>
          <small> 20+ VietNam</small>
        </article>
        <article className="about_card">
        <PiFoldersBold className='about_icon'/>
          <h5>Projects</h5>
          <small> 10+ completed</small>
        </article>
      </div>
      <p>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Qui temporibus aliquid, 
        est cumque eaque eius veritatis soluta iste, vitae autem voluptas? Libero deserunt,
         expedita consectetur accusantium saepe quo temporibus consequuntur!
      </p>
      <a href='#contact' className='btn btn-primary'>Let's Talk</a>
    </div>
  </div>
  </section>
  )
}

export default About
