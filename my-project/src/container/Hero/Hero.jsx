import React from 'react'
import {motion} from 'framer-motion'
import HeroImg from '../../assets/img-1.png'
import {FaPlay} from 'react-icons/fa'
import { SlideRight } from '../../utility/SlideRight.jsx'

const Hero = () => {
  return (
    <div className='container grid grid-cols-1 md:grid-cols-2 min:h-[650px] relative'>
        {/* hero section */}
        <div className='flex flex-col justify-center py-14 md:pr-16 xl:pr-40 md:py-0'>
            <div className='md:text-left text-center space-y-6'>

                <motion.p 
                variants={SlideRight(0.4)}
                initial="hidden"
                animate="visible"
                className='text-orange-600 uppercase font-semibold'>100% satisfaction Guarantee
                </motion.p>
                <motion.h1 
                variants={SlideRight(0.4)}
                initial="hidden"
                animate="visible"
                className='text-5xl font-semibold lg:text-6xl 
                !leading-tight'>      Find Your
                Perfect <span 
                className='text-primary'>
                        Tutor
                    </span>
                </motion.h1>

                <motion.p 
                variants={SlideRight(0.8)}
                initial="hidden"
                animate="visible"
                className='text-gray-600'>
                    we help your find perfect tutor
                     for 1-1 lession. <br />
                        It is 
                     Completely free and private
                </motion.p>
                {/* button section */}
                <motion.div  
                    variants={SlideRight(1.0)}
                    initial="hidden"
                    animate="visible"
                    className='flex gap-6 md:justify-start justify-center items-center'
                   >
                        
                        <button 
                        className='bg-primary font-semibold px-6 py-3 hover:!scale-110 hover:!shadow-xl
                        duration-300 transition-all rounded-lg'
                        >Get Started</button>
                        <button className='flex justify-end items-center gap-2 font-semibold '>
                            <span className='bg-secondary/15 flex justify-center items-center w-8 h-8 rounded-full'>
                                <FaPlay className=' text-secondary ' />
                            </span>
                            How its work
                        </button>
                </motion.div>
               
            </div>
        </div>

        {/* image  */}
        <div className='flex justify-center items-center'>
            <motion.img
            initial={{ opacity: 0, x: 200 }}
            animate={{ opacity: 1, x: 0}}
            transition={{ type: "spring", stiffness: 100, delay: 0.3 }}
             src={HeroImg} alt="Hero" 
             className='w-[350px] h-[420px] md:w-[550px] xl:w-[750px]' />

        </div>
    </div>
  )
}

export default Hero