import { Element } from 'react-scroll'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/all";
import { GoDotFill } from "react-icons/go";
import { projects } from '../Constants';
import { hover, motion, optimizedAppearDataAttribute } from 'motion/react';
import { useState } from 'react';
import { animate } from 'motion';

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);
const ProjectsSection = () => {

  const [Hovered, setHovered] = useState(null)

  useGSAP(() => {
    gsap.to(".projects-wrapper .line",{
      width: "100%",
      duration: 8,
      ease: "power1.inOut",
      scrollTrigger:{
        trigger: ".projects-wrapper .line",
        start: "top 60%",
        end: "top 20%",
        scrub: true,
        // markers: true
      }
    })
  })

  const letterVariants = {
    initial: {y: "200%", opacity: 0 },
    hover: (i) => ({
      opacity: 1,
      y: "0%",
      transition: { delay: i * 0.05, duration: 0.4, ease: "easeOut" }
    })
  }

  return (
    <Element name='projects' className='projects-wrapper w-full min-h-screen px-5 mt-6'>
      <div className="line w-0 h-[1px] bg-secondary"></div>
      <h1 className='mt-4 font-[Bold] text-5xl lg:text-6xl'>Featured Projects</h1>
      <div className="projects-container w-full py-6 flex flex-wrap gap-4 lg:justify-center mt-8">
        {projects.map((elem, elemIdx) => (
          <div key={elemIdx} className="lg:mb-10 relative">
            <h2 className='flex items-center gap-2 text-lg font-[Light]'><GoDotFill size={15} />{elem.name}</h2>
            <a href={elem.link} target='_blank'>
              <motion.img onHoverStart={() => setHovered(elem.id)} onHoverEnd={() => setHovered(null)} loading='lazy' className='rounded-xl mt-3 sm:w-[100vw] lg:w-[45vw] 2xl:w-[40vw] aspect-[16/9] object-cover hover:scale-[0.9] duration-500 border border-secondary' src={elem.img} alt={elem.name} />
            </a>
            <div className={`projects-name hidden lg:block absolute top-1/2 ${elem.left} z-[10] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-primary font-[Bold] text-9xl overflow-hidden pb-5`}>
            {elem.name.split("").map((char, i) => (
              <motion.span
              key={i}
              custom={i}
              variants={letterVariants}
              initial= "initial"
              animate = {Hovered === elem.id ? "hover" : "initial"}
              className='inline-block'
              >
              {char}
              </motion.span>
            ))}
            </div>
          </div>
        ))}
      </div>
    </Element>
  )
}

export default ProjectsSection