import React from 'react'
import './testimonials.css'
import AVT1 from '../../assets/avatar1.jpg'
import AVT2 from '../../assets/avatar2.jpg'
import AVT3 from '../../assets/avatar3.jpg'
import AVT4 from '../../assets/avatar4.jpg'

// import Swiper core and required modules
import {  Pagination } from 'swiper/modules';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination';

const client = [
  {
    id: 1,
    image: AVT1,
    client_name: "Tina Snow",
    review: "The website is friendly to user, easy to interact and the visual is just perfect as it seem"
  },
  {
    id: 2,
    image: AVT2,
    client_name: "Ernest RiArchiver",
    review: "The website is friendly to user, easy to interact and the visual is just perfect as it seem"
  },
  {
    id: 3,
    image: AVT3,
    client_name: "Lucas Frendy",
    review: "The website is friendly to user, easy to interact and the visual is just perfect as it seem"
  },
  {
    id: 4,
    image: AVT4,
    client_name: "Jasmine Christina",
    review: "The website is friendly to user, easy to interact and the visual is just perfect as it seem"
  }
]
const Testimonials = () => {
  return (
    <section id='testimonials'>
<h5> Review from clients </h5>
<h2> Testimonials</h2>
<Swiper className="container testimonials_container"
 // install Swiper modules
 modules={[Pagination]}
      spaceBetween={40}
      slidesPerView={1}
      pagination={{ clickable: true }}
    >

{
  
  client.map(({id,image,client_name,review})=> {
    return(
      <SwiperSlide key={id} className="testimonial">
    <div className="client_avatar">
      <img src={image} alt ={ client_name}/>
    </div>
    <h5 className='client_name'>{ client_name}</h5>
    <small className='client_review'> {review} </small>
  </SwiperSlide>
    )
  })
}
</Swiper>


    </section>
  )
}

export default Testimonials
