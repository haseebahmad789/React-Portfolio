import { Element } from 'react-scroll'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

const SkillsSection = () => {

  useGSAP(() => {
    gsap.to(".skills-wrapper .line",{
      width: "100%",
      duration: 8,
      ease: "power1.inOut",
      scrollTrigger:{
        trigger: ".skills-wrapper .line",
        start: "top 60%",
        end: "top 20%",
        scrub: true,
        // markers: true
      }
    })
  })

  useGSAP(() => {
  gsap.utils.toArray(".skills").forEach((skill) => {
    gsap.fromTo(skill,
      { clipPath: "polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)" }, // start (center line)
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",  // end (full box)
        ease: "power2.out",
        duration: 1.5,
        scrollTrigger: {
          trigger: skill,
          start: "top 80%",
          end: "top 50%",
          scrub: true,
          // markers: true
        }
      }
    );
  });
});

  return (
    <Element name='skills' className='skills-wrapper w-full px-5 mt-10'>
      <div className="line w-0 h-[1px] bg-secondary"></div>
      <h1 className='mt-4 font-[Bold] text-5xl lg:text-6xl'>Skills</h1>
      <div className="w-full flex flex-col items-center justify-center mt-25">
        <div className="skills p-2 bg-[#F1F1F1] text-[#0F0F0F] rotate-6">
          <h1 className='uppercase font-[Bold] text-7xl sm:text-8xl lg:text-9xl -mb-4'>Html</h1>
        </div>
        <div className="skills p-2 bg-primary text-[#0F0F0F] -rotate-6 -mt-4">
          <h1 className='uppercase font-[Bold] text-7xl sm:text-8xl lg:text-9xl -mb-4'>Css</h1>
        </div>
        <div className="skills p-2 bg-[#F1F1F1] text-[#0F0F0F] rotate-6 -mt-4">
          <h1 className='uppercase font-[Bold] text-7xl sm:text-8xl lg:text-9xl -mb-4'>JavaScript</h1>
        </div>
        <div className="skills p-2 bg-primary text-[#0F0F0F] -rotate-6 -mt-4">
          <h1 className='uppercase font-[Bold] text-7xl sm:text-8xl lg:text-9xl -mb-4'>React js</h1>
        </div>
        <div className="skills p-2 bg-[#F1F1F1] text-[#0F0F0F] rotate-4">
          <h1 className='uppercase font-[Bold] text-7xl sm:text-8xl lg:text-9xl -mb-4'>Tailwind css</h1>
        </div>
        <div className="skills p-2 bg-primary text-[#0F0F0F] -rotate-6 -mt-4">
          <h1 className='uppercase font-[Bold] text-7xl sm:text-8xl lg:text-9xl -mb-4 lg:p-2'>Gsap</h1>
        </div>
      </div>
    </Element>
  )
}

export default SkillsSection