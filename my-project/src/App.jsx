import React from 'react'
import Navbar from './container/Navbar/Navbar.jsx'
import NavbarBaner from './container/Navbar/NavbarBaner.jsx'
import Hero from "./container/Hero/Hero.jsx"
import NumberScroll from './NumberScroll/NumberScroll.jsx'
import WhyChoose from './container/WhyChoose/WhyChoose.jsx'
import Banner from './container/Banner/Banner.jsx'
import image2 from './assets/image2.png'
import image3 from './assets/image3.png'
import SubjectCard from './container/SubjectCard/SubjectCard.jsx'
import Testemonial from './container/Testemonial/Testemonial.jsx'
import Footer from './container/Footer/Footer.jsx'

const BannerData = 
  {
    image:image2,
    tag:"CUSTOMIZE WITH YOUR SCHEDULE",
    title: '100% satisfaction Guarantee',
    description: "We are committed to providing the best possible service to our clients.Lorem ipsum dolor sit amet consectetur adipisicing elit Quisquam, quos We are committed to providing the best possible service to our clients.",
    link :"#",
  };
  const BannerData2 = 
  {
    image:image3,
    tag:" Talent and qualified tutor",
    title: '100% satisfaction Guarantee',
    description: "We are committed to providing the best possible service to our clients.Lorem ipsum dolor sit amet consectetur adipisicing elit Quisquam, quos We are committed to providing the best possible service to our clients.",
    link :"#",
  };


const App = () => {
  return (
    <main className='overflow-x-hidden'>
      <Navbar />
      <NavbarBaner />
      <Hero />
      <NumberScroll />
      <WhyChoose />
      <Banner {...BannerData} />
      <Banner {...BannerData2 } reverse={true} />
      <SubjectCard />
      <Testemonial />
      <Footer />
    </main>
  )
}

export default App