import React from 'react'
import { motion} from "motion/react";

const Animation:React.FC = () => {
  const box = {
    width: "400px",
    height: "350px",
backgroundSize:"cover",
    backgroundImage: 'url("Rectangle 1.png")',
    // borderRadius: 5,
}
    return (
    <div className='flex justify-center items-center h-[500px]'>
              <motion.div
            animate={{
                translateX: [0,5,15,16,18,22,15,13,12],
                translateY: [0,30,35,45,100,120,155,180,200],
                scale: [1, 1, 1, 1, 1],
                rotate: [0, 0, 10, 15, 0],
                borderRadius: ["0%"],
            }}
            transition={{

                duration: 10,
                ease: "linear",
                times: [0, 0.2, 0.5, 0.8, 1],
              //  repeat: Infinity,
                repeatDelay: 1,
            }}
exit={{ opacity: 0 }}
            style={box}
        />
    </div>
  )
}

export default Animation
