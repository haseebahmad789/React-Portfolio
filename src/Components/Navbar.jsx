import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Link } from 'react-scroll';

gsap.registerPlugin(useGSAP);


const Navbar = () => {

    const menuOpen = () => {
        const tl = gsap.timeline();
        tl.to(".close",{
            scale: 1,
            duration: .8,
            ease: "expo.inOut"
        },"a")
        .to(".nav-link",{
            scale: 1,
            stagger: 0.3,
            duration: 1,
            ease: "expo.inOut"
        },"a")
        .to(".link",{
            opacity: 1,
            duration: 1,
            ease: "expo.inOut",
            stagger: 0.3
        },"a")
    }

    const menuClose = () => {
        const tl = gsap.timeline();
        tl.to(".close",{
            scale: 0,
            duration: .8,
            ease: "expo.inOut"
        },"a")
        .to(".nav-link",{
            scale: 0,
            stagger: 0.3,
            duration: 1,
            ease: "expo.inOut"
        },"a")
        .to(".link",{
            opacity: 0,
            duration: 1,
            ease: "expo.inOut",
            stagger: 0.3
        },"a")
    }

  return (
    <nav className='w-full px-5 py-4 fixed top-0 left-0 z-[99] flex items-center justify-between'>
        <Link to='hero' smooth={true} className="left">
            <img className='w-5 sm:w-7 object-cover cursor-pointer' src="/Logo.webp" alt="Logo" />
        </Link>
        <div className="menu">
            <h3 onClick={menuOpen} className='menu font-[Light] text-lg cursor-pointer hover:text-secondary duration-300'>Menu</h3>
        </div>
        <div className="close absolute right-4 bg-text text-background p-4 rounded-full scale-0 cursor-pointer">
            <img onClick={menuClose} src="/Cross.svg" alt="Cross" />
        </div>
        <div className="nav-link scale-0 w-40 lg:w-55 2xl:w-100 h-40 lg:h-55 2xl:h-100 rounded-full flex items-center justify-center absolute top-30 left-4 lg:left-50 bg-primary">
            <Link to='about' smooth="true" onClick={menuClose} className='link cursor-pointer text-5xl font-[Bold] opacity-0'>About</Link>
        </div>
        <div className="nav-link scale-0 w-45 h-45 lg:w-75 2xl:w-110 lg:h-75 2xl:h-110 rounded-full flex items-center justify-center absolute top-13 sm:top-30 right-4 sm:right-30 lg:top-1/2 2xl:top-105 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 bg-primary">
            <Link to='projects' smooth="true" onClick={menuClose} className='link cursor-pointer text-5xl font-[Bold] opacity-0'>Projects</Link>
        </div>
        <div className="nav-link scale-0 w-45 h-45 lg:w-55 2xl:w-90 lg:h-55 2xl:h-90 rounded-full flex items-center justify-center absolute top-60 lg:top-40 sm:top-90 right-4 sm:right-40 bg-primary">
            <Link to='skills' smooth="true" onClick={menuClose} className='link cursor-pointer text-5xl font-[Bold] opacity-0'>Skills</Link>
        </div>
        <div className="nav-link scale-0 w-45 h-45 lg:w-55 2xl:w-90 lg:h-55 2xl:h-90 rounded-full flex items-center justify-center absolute top-110 lg:top-140 sm:top-150 2xl:top-140 right-4 lg:right-10 2xl:right-60 bg-primary">
            <Link to='contact' smooth="true" onClick={menuClose} className='link cursor-pointer text-5xl font-[Bold] opacity-0'>Contact</Link>
        </div>
        <div className="nav-link scale-0 w-40 lg:w-65 2xl:w-95 h-40 lg:h-65 2xl:h-95 rounded-full flex items-center justify-center absolute top-75 lg:top-75 sm:top-100 2xl:top-130 left-4 bg-primary">
            <a href='https://github.com/haseebahmad789/' target='_blank' onClick={menuClose} className='link cursor-pointer text-5xl font-[Bold] opacity-0'>Github</a>
        </div>
        <div className="nav-link scale-0 w-40 lg:w-65 2xl:w-95 h-40 lg:h-65 2xl:h-95 rounded-full flex items-center justify-center absolute top-120 sm:top-150 lg:top-135 left-4 lg:left-50 sm:left-40 2xl:left-120 bg-primary">
            <a href='https://www.linkedin.com/in/haseebahmad786/' target='_blank' onClick={menuClose} className='link cursor-pointer text-5xl font-[Bold] opacity-0'>Linkedin</a>
        </div>
    </nav>
  )
}

export default Navbar