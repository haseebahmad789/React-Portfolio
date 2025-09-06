import Navbar from './Components/Navbar'
import HeroSection from './Sections/HeroSection'
import AboutSection from './Sections/AboutSection'
import ProjectsSection from './Sections/ProjectsSection'
import SkillsSection from './Sections/SkillsSection'
import ContactSection from './Sections/ContactSection'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useState } from 'react'
import Footer from './Components/Footer'
import LocomotiveScroll from 'locomotive-scroll';


gsap.registerPlugin(useGSAP);
const App = () => {
  const locomotiveScroll = new LocomotiveScroll();

  const [HeroAnimation, setHeroAnimation] = useState(false)

  useGSAP(() => {
    const tl = gsap.timeline()

    tl.to(".loader",{
      height: 0,
      duration: 4,
      ease: "expo.inOut"
    })
    .to(".sub-loader",{
      height: "100%",
      duration: 2,
      delay: -3.5,
      ease: "expo.inOut",
      onComplete: () => setHeroAnimation(true)
    })
  })

  return (
    <>
    <div className="loader w-full h-screen bg-background fixed top-0 left-0 z-[999]">
      <div className="sub-loader absolute bottom-0 w-full h-0 bg-primary"></div>
    </div>
      <div className='w-full min-h-screen bg-background text-text'>
        <Navbar/>
        <HeroSection playAnimation = {HeroAnimation}/>
        <AboutSection/>
        <ProjectsSection/>
        <SkillsSection/>
        <ContactSection/>
        <Footer/>
      </div>
    </>
  )
}

export default App