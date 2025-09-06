import { Element } from 'react-scroll'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import WaveDivider from '../Components/WaveDivider';

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);
const AboutSection = () => {

  useGSAP(() => {
    const title = SplitText.create(".about-title",{
      type: "chars"
    })
    const para = SplitText.create(".about p",{
      type: "lines"
    })
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "top 30%",
        toggleActions: "play none none reverse",
        // markers: true
      }
    })
    tl.from(title.chars,{
      yPercent: 200,
      duration: 1,
      stagger: 0.03,
      ease: "power1.inOut"
    })
    .from(para.lines,{
      yPercent: 50,
      opacity: 0,
      stagger: 0.03,
      ease: "power1.inOut"
    },"-=0.05")
  })


  return (
    <Element name='about' className='about w-full min-h-screen rounded-tl-full rounded-tr-full flex flex-col items-center justify-center relative bg-primary text-background'>
      <div className="flex flex-col items-center justify-center absolute top-15 sm:top-20 left-1/2 -translate-x-1/2">
        <div className="eyes">
          <div className="eye"></div>
          <div className="eye"></div>
        </div>
        <div className="lips"></div>
      </div>

      <h1 className='about-title overflow-hidden mt-8 font-[Bold] text-[22vw] lg:text-[18vw] 2xl:text-[10vw]'>About Me</h1>
      <p className='overflow-hidden p-1 w-[97%] sm:w-[90%] md:w-[80%] lg:w-[70%] xl:w-[75%] 2xl:w-[60%] text-center font-[Light] text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl'>I'm Haseeb Ahmad, a passionate Front-End Developer skilled in building responsive, user-friendly, and visually appealing web interfaces. I enjoy turning ideas into interactive digital experiences that look great and perform smoothly across devices. With a focus on clean code, design, and performance, I strive to create websites that truly make an impact.</p>

      <WaveDivider/>
    </Element>
  )
}

export default AboutSection