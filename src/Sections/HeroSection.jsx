import { Element } from 'react-scroll'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from 'react';

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);
const HeroSection = ({playAnimation}) => {

  const heroRef = useRef(null)

  useGSAP(() => {
    if(playAnimation){
        const title = SplitText.create(".title",{
          type: "chars"
        })
        const tl = gsap.timeline()
        tl.to(".title", {opacity: 1, duration: 0.03})
        tl.from(title.chars,{
          yPercent: 200,
          duration: 1.2,
          stagger: 0.03,
          ease: "power1.inOut"
        },"-=0.05")
        .to(".sub-title",{
          clipPath: "polygon(100% 0%, 0% 0%, 0% 100%, 100% 100%)",
          duration: 1,
          ease: "circ.out"
        },"-=0.05")
    }
  },{dependencies: [playAnimation]})

  useGSAP(() => {
    const pin = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
        pin: true,
        pinSpacing: false,
        // markers: true
      }
    })
  })

  return (
    <Element ref={heroRef} name='hero' className='hero w-full min-h-screen flex flex-col items-center justify-center'>
      <h1 className='title opacity-0 text-[32vw] xl:text-[26vw] 2xl:text-[22vw] font-[Bold] leading-none tracking-tight xl:tracking-normal uppercase overflow-hidden'>Front-End</h1>
      <div 
      style={{clipPath: "polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)"}} 
      className="sub-title bg-text text-background pl-2 pr-2 md:pr-3 xl:pr-5 -rotate-10 2xl:-rotate-6 -mt-8 lg:-mt-14 xl:-mt-18 2xl:-mt-30">
        <h1 className='text-[32vw] xl:text-[26vw] 2xl:text-[22vw] font-[Bold] leading-none tracking-tight xl:tracking-normal uppercase'>Developer</h1>
      </div>
    </Element>
  )
}

export default HeroSection