import { motion } from 'framer-motion'
import React from 'react'

const NavbarBaner = () => {
    const [isOpen, setIsOpen] = React.useState(true)
  return (
        isOpen && (
            <motion.div  
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="text-sm text-center bg-yellow-300 p-1 lg:block relative text-gray-700 font-medium" >
            Are you university or college student and looking for a job in the tech industry?
            <a href="#" className="text-blue-500 px-2 hover:underline">Talk to us</a>
            <div className='absolute top-1/2 right-10  cursor-pointer -translate-y-1/2' onClick={()=> setIsOpen(false)}>
                X
            </div>
            </motion.div>
        )
  )
}

export default NavbarBaner