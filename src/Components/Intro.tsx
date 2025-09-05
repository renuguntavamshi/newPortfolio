import React from 'react'
import { motion} from "motion/react";
import { Github } from 'lucide-react';
import { Linkedin } from 'lucide-react';
import { Typewriter } from 'react-simple-typewriter'
const Intro = () => {
  
  const handleType = (count: number) => {
    // access word count number
}
  
  const handleDone = () => {
   // console.log(`Done after 5 loops!`)
  }

    const box = {
    width: "300px",
    height: "220px",
    backgroundImage: 'url("Rectangle 1.png")',
}
    return (<>
  <div className='relative'>
           {/* <motion.div
                 animate={{
                  translateX: [0,15,30,45,60,90,129],
                     translateY: [0,15,30,45,60,90,120,150,180,210,230],
                     scale: [0.5,0.4,0.3,0.3,0.3,0.3,0.3,0.3,0.3,0.3,0.3,0.3,0.3],
                     rotate: [270,225,180,135,90],
                     borderRadius: ["0%"],
                     
                     opacity:[0,0.2,0.25,0.7,1,1,1,1,1,1,1,1,1,1,1],
                     zIndex:[1,0]

                 }}
                 transition={{
                     duration: 10,
                     ease: "linear",
                     times: [0, 0.3, 0.5, 0.75, 1],
                     repeatDelay: 1,
                 }}
     exit={{ opacity: 0 }}
     className='absolute '
     >
 
                <img src="image 4.png" alt="leaf" width="200px" height="300px" />
             </motion.div>
                <motion.div
                 animate={{
                  translateX: [285,300,315,330,345,360,375,390,405],
                     translateY: [345,0,45,90,135,180,225,270,315],
                     scale: [0.5, 0.6,0.6, 0.5],
                     rotate: [180,150,120,90,60,30,0],
                     borderRadius: ["0%"],
                     opacity:[0,0.2,0.25,0.3,0.5,0.7,1,1,1,1,1,1,1],
                     zIndex:[1,0]

                 }}
                 transition={{
                     duration: 8,
                     ease: "linear",
                     times: [0, 0.3, 0.5, 0.75, 1],
                     repeatDelay: 1,
                 }}
     exit={{ opacity: 0 }}
     className='absolute '
     >
 
                <img src="image 1.png" alt="leaf" width="200px" height="300px" />
             </motion.div> */}
   <div className='bg-[rgb(255,250,230)] flex px-4 py-20 md:p-28 gap-5 md:gap-0  items-center flex-col md:flex-row
    md:justify-evenly '>

         
       <div className='text-[1.5rem] md:text-[2rem] w-full md:w-[40%] '>
        <p className=' leading-none text-red-800 '>Hey there!, I'm- </p>
        <p className='text-[2.2rem] md:text-[4rem]  py-1 my-0 leading-none text-green-800 font-semibold'>Vamshi Krishna {`:)`}</p>
            <p className='text-[1.5rem] md:text-[2rem]  leading-2 '>
          {/* Style will be inherited from the parent element */}
          I am a 
          <span className='text-red-800 font-semibold'>
          <Typewriter
            words={[' ReactJS Developer', ' Proud Indian', ' MERN Stack Developer', ' Technology Enthusiast']}
            loop={1}
            cursor
            cursorStyle='|'
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1000}
            onLoopDone={handleDone}
            onType={handleType}
          />
          </span>
        </p>
        <h6>You can find me on </h6>
        <motion.div  className="flex gap-8 items-center">
            <a href="https://github.com/renuguntavamshi" target="_blank">
              <Github size={40} className="bg-black text-white rounded-full cursor-pointer transition-all duration-300 hover:scale-[1.1]" />
            </a>
            <a href="https://www.linkedin.com/in/vamshi-krishna-76b64a238/" target="_blank">
              <Linkedin size={40} className="bg-white text-linkedin-color rounded-md cursor-pointer transition-all duration-300 hover:scale-[1.1]" />
            </a>
          </motion.div>
      </div>
 <div className=" flex justify-center items-center w-full md:w-[40%] ">
            <div

              className="border border-[#1b2c68a0] rounded-lg bg-gradient-to-r to-[#0a0d37]"
            >
              <div className="px-4 py-5 lg:px-8">
                <div className="flex flex-row space-x-2">
                  <div className="h-3 w-3 rounded-full bg-[#ff605c]"></div>
                  <div className="h-3 w-3 rounded-full bg-[#ffbd44]"></div>
                  <div className="h-3 w-3 rounded-full bg-[#00ca4e]"></div>
                </div>
              </div>
              <div className="overflow-hidden border-t-2 border-[#1b2c68a0] px-4 py-5 lg:px-8">
                <code className="font-mono text-sm lg:text-base">
                  <div className="blink">
                    <span className="mr-2 text-pink-500">const</span>
                    <span className="mr-2 text-black">developer</span>
                    <span className="mr-2 text-pink-500">=</span>
                    <span className="text-gray-600">{"{"}</span>
                  </div>
                  <div>
                    <span className="ml-4 lg:ml-8 mr-2 text-black">name:</span>
                    <span className="text-gray-600">{`'`}</span>
                    <span className="text-amber-600">Vamshi Krishna</span>
                    <span className="text-gray-600">{`',`}</span>
                  </div>
                  <div className="ml-4 lg:ml-8 ">
                    <span className=" text-black">skills:</span>
                    <span className="text-gray-600">{`['`}</span>
                    <span className="text-amber-600">HTML</span>
                    <span className="text-gray-600">{"', '"}</span>
                    <span className="text-amber-600">CSS</span>
                    <span className="text-gray-600">{"', '"}</span>
                    <span className="text-amber-600">JavaScript</span>
                    <span className="text-gray-600">{"', '"}</span>
                    <span className="text-amber-600">ReactJS</span>
                    <span className="text-gray-600">{"', '"}</span>
                    <span className="text-amber-600">NodeJS</span>
                    <span className="text-gray-600">{"', '"}</span>
                    <span className="text-amber-600">Express</span>
                    <span className="text-gray-600">{"', '"}</span>
                    <span className="text-amber-600">MongoDB</span>
                    <span className="text-gray-600">{"', '"}</span>
                    <span className="text-amber-600">Tailwind CSS</span>
                    <span className="text-gray-600">{"', '"}</span>
                    <span className="text-amber-600">Bootstrap</span>
                    {/* <span className="text-gray-600">{"', '"}</span>
                    <span className="text-amber-600">Framer Motion</span> */}
                    <span className="text-gray-600">{"', '"}</span>
                    <span className="text-amber-600">Git</span> 
                    <span className="text-gray-600">{"'],"}</span>
                  </div>
                  <div>
                    <span className="ml-4 lg:ml-8 mr-2 text-black">
                      hardWorker:
                    </span>
                    <span className="text-orange-600">true</span>
                    <span className="text-gray-600">,</span>
                  </div>
                  <div>
                    <span className="ml-4 lg:ml-8 mr-2 text-black">
                      quickLearner:
                    </span>
                    <span className="text-orange-600">true</span>
                    <span className="text-gray-600">,</span>
                  </div>
                  <div>
                    <span className="ml-4 lg:ml-8 mr-2 text-black">
                      problemSolver:
                    </span>
                    <span className="text-orange-600">true</span>
                    <span className="text-gray-600">,</span>
                  </div>
                  <div>
                    <span className="ml-4 lg:ml-8 mr-2 text-green-600">
                      hireable:
                    </span>
                    <span className="text-orange-600">function</span>
                    <span className="text-gray-600">{"() {"}</span>
                  </div>
                  <div>
                    <span className="ml-8 lg:ml-16 mr-2 text-orange-600">
                      return
                    </span>
                    <span className="text-gray-600">{`(`}</span>
                  </div>
                  <div>
                    <span className="ml-12 lg:ml-24 text-blue-800">this.</span>
                    <span className="mr-2 text-black">hardWorker</span>
                    <span className="text-amber-600">&amp;&amp;</span>
                  </div>
                  <div>
                    <span className="ml-12 lg:ml-24 text-blue-800">this.</span>
                    <span className="mr-2 text-black">problemSolver</span>
                    <span className="text-amber-600">&amp;&amp;</span>
                  </div>
                  <div>
                    <span className="ml-12 lg:ml-24 text-blue-800">this.</span>
                    <span className="mr-2 text-black">skills.length</span>
                    <span className="mr-2 text-amber-600">&gt;=</span>
                    <span className="text-orange-600">5</span>
                  </div>
                  <div>
                    <span className="ml-8 lg:ml-16 mr-2 text-gray-600">{`);`}</span>
                  </div>
                  <div>
                    <span className="ml-4 lg:ml-8 text-gray-600">{`};`}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">{`};`}</span>
                  </div>
                </code>
              </div>
            </div>
          </div>
   </div>
</div>

    </>
  )
}

export default Intro
