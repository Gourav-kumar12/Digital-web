import React from 'react'
import { motion } from 'framer-motion';
import { SlideUp } from '../../utility/SlideRight.jsx';

const Banner = ({image, tag, title, description, reverse}) => {
  return (
    <div className='bg-[#f9f9f9]'>
        <div className='container '>
            <div className='grid grid-cols-1 md:grid-cols-2 space-y-6 md:space-y-0'>
                <div className={`flex justify-start items-center ${reverse && "md:order-last md:justify-end"} `}>
                    < motion.img 
                    initial={{opacity: 0, scale: 0.5}}
                    whileInView={{opacity: 1, scale: 1}}
                    transition={{type: "spring", stiffness: 100, delay: 0.2}}
                    src={image} alt="" className='w-[500px] h-full object-cover shadow-sm' />
                </div>
                <div className='flex flex-col justify-center text-center md:text-left space-y-4 lg:max-w-[500px] '>
                    <motion.p 
                    variants={SlideUp(0.5)}
                    initial="hidden"
                    whileInView="visible"
                    className='text-lg text-orange-600 font-semibold capitalize'>{tag}</motion.p>
                    <motion.p 
                    variants={SlideUp(0.6)}
                    initial="hidden"
                    whileInView="visible"
                    className='lg:text-3xl font-semibold capitalize text-2xl'>{title}</motion.p>
                    <motion.p 
                    variants={SlideUp(0.7)}
                    initial="hidden"
                    whileInView="visible"
                    className='text-sm text-slate-500'>{description}</motion.p>
                    <motion.div 
                    variants={SlideUp(1.1)}
                    initial="hidden"
                    whileInView="visible"
                    className='flex justify-center'>
                      <button className='bg-primary p-2 rounded-2xl !mt-2 font-semibold shadow-md hover:!scale-110  '>Get started</button>
                    </motion.div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Banner