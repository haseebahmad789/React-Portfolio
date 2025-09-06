import Marquee from "react-fast-marquee"
import { Element } from "react-scroll"

const ContactSection = () => {
  return (
    <Element name="contact" className="w-full py-10 mt-10 overflow-x-hidden">
      <Marquee className="bg-text text-background duration-300 hover:bg-primary 2xl:overflow-hidden" speed={200} pauseOnHover>
        <div className="flex gap-8">
          <a href="mailto:haseebahmadofficial39@gmail.com?subject=Hello&body=Hi%20Haseeb!%20I%20saw%20your%20portfolio." className="text-8xl lg:text-9xl uppercase font-[Bold] whitespace-nowrap">Contact Me</a>
          <a href="mailto:haseebahmadofficial39@gmail.com?subject=Hello&body=Hi%20Haseeb!%20I%20saw%20your%20portfolio." className="text-8xl lg:text-9xl uppercase font-[Bold] whitespace-nowrap">Contact Me</a>
          <a href="mailto:haseebahmadofficial39@gmail.com?subject=Hello&body=Hi%20Haseeb!%20I%20saw%20your%20portfolio." className="text-8xl lg:text-9xl uppercase font-[Bold] whitespace-nowrap">Contact Me</a>
          <a href="mailto:haseebahmadofficial39@gmail.com?subject=Hello&body=Hi%20Haseeb!%20I%20saw%20your%20portfolio." className="text-8xl lg:text-9xl uppercase font-[Bold] whitespace-nowrap">Contact Me</a>
        </div>
      </Marquee>
    </Element>
  )
}

export default ContactSection