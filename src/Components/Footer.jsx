import { Link } from 'react-scroll'

const Footer = () => {
  return (
    <div className='w-full px-4 py-4 font-[Light] flex flex-col md:flex-row items-center justify-between'>
        <h3 className='text-lg sm:text-xl xl:text-2xl'>Made with ❤ by Haseeb Ahmad.</h3>
        <div className=" flex gap-4">
          <Link to='about' smooth="true" className='text-lg sm:text-xl xl:text-2xl cursor-pointer duration-300 hover:text-secondary'>About</Link>
          <Link to='projects' smooth="true" className='text-lg sm:text-xl xl:text-2xl cursor-pointer duration-300 hover:text-secondary'>Projects</Link>
          <Link to='skills' smooth="true" className='text-lg sm:text-xl xl:text-2xl cursor-pointer duration-300 hover:text-secondary'>Skills</Link>
          <Link to='contact' smooth="true" className='text-lg sm:text-xl xl:text-2xl cursor-pointer duration-300 hover:text-secondary'>Contact</Link>
        </div>
    </div>
  )
}

export default Footer