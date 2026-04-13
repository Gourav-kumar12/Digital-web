import React from 'react'
import {delay, motion} from 'framer-motion'
import {GrYoga} from 'react-icons/gr'
import { FaDumbbell } from 'react-icons/fa6'
import {GiGymBag} from 'react-icons/gi'
import { SlideLeft } from '../../utility/SlideRight.jsx'

const WhyChooseData = [
    {
        id: 1,
        title: 'One-on-One Tutors',
        description: 'Our tutors are highly qualified and experienced in their respective subjects, ensuring you receive top-notch education.',
        icon: <GrYoga  />,
        bgColor:"#0063ff",
        delay: 0.3,
    },
    {
        id: 2,
        title: '24/7 Tutors available',
        description: 'Our tutors are highly qualified and experienced in their respective subjects, ensuring you receive top-notch education.',
        icon: <FaDumbbell  />,
        bgColor:"#73bc00",
        delay: 0.6,
    },
    {
        id: 3,
        title: 'Interactive Whiteboard',
        description: 'Our tutors are highly qualified and experienced in their respective subjects, ensuring you receive top-notch education.',
        icon: <GiGymBag  />,
        bgColor:"#0063ff",
        delay: 0.3,
    },
    {
        id: 4,
        title: 'Expert Tutors',
        description: 'Our tutors are highly qualified and experienced in their respective subjects, ensuring you receive top-notch education.',
        icon: <GrYoga  />,
        bgColor: "#fa6400",
        delay: 0.9,
    },
]

const WhyChoose = () => {
  return (
    <div className='bg-[#f9fafc]'>
        <div className='container py-24'>
            <div className='space-y-4 p-6 text-center max-w-[500px] mx-auto mb-5'> 
                {/* header section */}
                <h1 className='font-semibold text-orange-400'>Why Choose Us?</h1>
                <p className='font-semibold text-3xl'>Benefits of online tutoring</p>
            </div>

            {/* card section */}
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6'>
                {
                    WhyChooseData.map((item) => {
                        return (
                         <motion.div
                         variants={SlideLeft(item.delay)}
                         initial="hidden"
                         whileInView="visible"

                         className='space-y-4 p-6 rounded-xl shadow-[0_0_22px_rgba(0,0,0,0.15)]'>
                            <div style={{backgroundColor: item.bgColor}} 
                            className='w-10 h-10 rounded-lg flex justify-center items-center'>
                                <div className='text-2xl'>{item.icon}</div>
                            </div>
                            
                            <p className='font-semibold'>{item.title}</p>
                            <p className='text-gray-600 text-sm'>{item.description}</p>  

                         </motion.div>
                            )
                    })}
            </div>
        </div>
    </div>
  )
}

export default WhyChoose