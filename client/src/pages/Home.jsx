import React from 'react'
import Banner from '../components/Home/Banner'
import Hero from '../components/Home/Hero'
import Features from '../components/Home/Features'
import Testimonial from '../components/Home/Testimonial'
import CallToAction from '../components/Home/CallToAction'
import Footer from '../components/Home/Footer'
import Title from '../components/Home/Title'
// import Navbar from '../components/Home/Navbar'

const Home = () => {
  return (
    <div>
      
      <Banner/>
      <Hero/>
      <Features/>
      <Testimonial/>
      <CallToAction/>
      {/* <Navbar/> */}
      <Footer/>
   
      <Title/>
      

    </div>
  )
}

export default Home
