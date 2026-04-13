import { AnimatePresence, motion } from 'framer-motion'
import React from 'react'

const ResponsiveMenu = ({ isOpen }) => {
  return (
    <AnimatePresence mode='wait'>
        {isOpen && (
            <motion.div
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            transition={{ duration: 0.3 }}
            className='absolute top-20 left-0 bg-white shadow-md w-full h-screen items-center py-6 z-20 lg:hidden'
          >
            <div className='bg-yellow-400 font-semibold text-2xl flex flex-col items-center m-6 rounded-3xl'>
                <a href='#' className='text-white p-1  hover:text-blue-500 transition duration-300'>Home</a>
                <a href='#' className='text-white p-1  hover:text-blue-500 transition duration-300'>About</a>
                <a href='#' className='text-white p-1  hover:text-blue-500 transition duration-300'>Services</a>
                <a href='#' className='text-white p-1 hover:text-blue-500 transition duration-300'>Contact</a>
            </div>
            

            </motion.div>
        )}
    </AnimatePresence>
  )
}

export default ResponsiveMenu;