import React from 'react'
import { MdComputer, MdMenu } from 'react-icons/md'
import {motion} from 'framer-motion'
import ResponsiveMenu from './ResponsiveMenu'
import logo from '../../assets/logo-1.png'


const Navbar = () => {
    const [isOpen, setIsOpen] = React.useState(false)
  return (
    <div>
        <motion.div   
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
        >
            <div className='container flex justify-between items-center py-6'>
                {/* login section */}
                <div className=''>
                    <img src={logo} alt="" 
                    className='w-25 h-16 '
                    />
                </div>

                {/* menu  */}
                <div className='hidden md:flex items-center gap-10 text-gray-600 font-medium'>
                    <motion.a whileHover={{scale:1.1}} href='#' className='hover:text-blue-500 hover:bg-blue-200 rounded-lg p-1 transition duration-300'>Home</motion.a>
                    <motion.a whileHover={{scale:1.1}} href='#' className='hover:text-blue-500 hover:bg-blue-200 rounded-lg p-1 transition duration-300'>About</motion.a>
                    <motion.a whileHover={{scale:1.1}} href='#' className='hover:text-blue-500 hover:bg-blue-200 rounded-lg p-1 transition duration-300'>Services</motion.a>
                    <motion.a whileHover={{scale:1.1}} href='#' className='hover:text-blue-500 hover:bg-blue-200 rounded-lg p-1 transition duration-300'>Contact</motion.a>
                </div>

                {/* login button */}
                <div className='hidden md:block'>
                    <motion.button whileHover={{scale:1.1}} className='px-4 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-300'>
                        Register
                    </motion.button>
                </div>

                {/* mobile hamburger */}
                <div className='lg:hidden' onClick={()=> setIsOpen(!isOpen)}>
                    <MdMenu className='text-4xl' > </MdMenu>
                </div>
        
            </div>
        </motion.div>

        {/* mobile  menu */}
        <ResponsiveMenu isOpen={isOpen} />

    </div>
  )
}

export default Navbar