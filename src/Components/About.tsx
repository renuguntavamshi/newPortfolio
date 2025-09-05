import React from 'react'
import { motion } from "motion/react"

const About = () => {
  return (
    <div className='p-5 md:px-32 md:p-20'>
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 2 }}
        viewport={{ once: true, amount: 0.3 }} // once=true means it triggers only once,amount specifes the it is visible when it reaches 30%
      >
        <h2 className='text-[1.2rem] md:text-[2.5rem] text-green-700 font-semibold'>About Me</h2>                
        <p className='text-[1rem] md:text-[1.5rem] text-justify'>
          Hi, I am Vamshi Krishna, a 25 year old Frontend developer, & a MERN stack developer living in Hyderabad, India.
          I am a computer science graduate, having 6 months of experience at Metricvisio.
        </p>
        <p className='text-[1rem] md:text-[1.5rem] text-justify'>
          I have been working for the past 8 months with Javascript. I have been writing/refactoring & connecting RESTful APIs using React JS.
          I also have hands-on experience CSS libraries like Material UI, Bootstrap, Tailwind.css.
          It gives me great pleasure and satisfaction working on projects and creating impactful solutions.
        </p>
        <br />

      </motion.div>
    </div>
  )
}

export default About
