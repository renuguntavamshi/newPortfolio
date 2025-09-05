import React from 'react';
import { motion } from "motion/react"
interface AccordionProps {
  dd1: boolean;
  dd2: boolean;
  dd3: boolean;
}

const Accordion = () => {
  const [dropdowns, setDropdowns] = React.useState<AccordionProps>({
    dd1: true,
    dd2: false,
    dd3: false,
  });

  const handleDropDown = (Dropdown: keyof AccordionProps) => {
    setDropdowns((prev) => ({ ...prev, [Dropdown]: !prev[Dropdown] }));
  };
console.log("Accordion")
  return (
    <div className="px-5 md:px-16  py-12">
        <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true, amount: 0.3 }} // once=true means it triggers only once,amount specifes when it should be visible when it reaches 30%
              >
        <p className="text-[1.5rem] md:text-[2rem] leading-none text-red-500 font-bold px-2 md:px-8 mb-4">
          Crafting <span className='text-purple-800 italic'>Interfaces</span> with <span className='text-purple-800 font-bold'>Code</span> & <span className='text-purple-800'>Creativity</span>
        </p>
        <p className="text-[1rem] md:text-[1.5rem] leading-none text-gray-800 font-semibold px-2 md:px-8 mb-6 mt-0">
          "From first lines of HTML to interactive UI magic — here’s why I’m obsessed with the art of the frontend."
        </p>
      <div id="accordion-open" data-accordion="open">
        {/* Section 1 - My Journey */}
        <h2>
          <button
            type="button"
            className={`flex items-center justify-between w-full p-5 font-medium text-gray-500 border border-b-0 rounded-t-xl hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 text-[1rem] md:text-[1.3rem] ${
              dropdowns.dd1 && 'bg-[rgb(230,255,233)] text-green-900'
            }`}
            onClick={() => handleDropDown('dd1')}
          >
            <span>💡 My Journey into Frontend Development</span>
            <svg className="w-3 h-3 rotate-180 shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5 5 1 1 5"/>
            </svg>
          </button>
        </h2>
        <div className={`${dropdowns.dd1 ? 'block' : 'hidden'}`}>
          <div className="p-5 border border-b-0 text-[1rem] md:text-[1.25rem]">
            <p className="mb-2 text-gray-500">
              My interest in frontend development started when I built my first personal blog and realized how exciting it is to see code come alive visually. 
              I love creating interfaces that not only look good but also feel smooth and intuitive.
            </p>
            <p className="text-gray-500">
              My portfolio is my playground — where I experiment with animations, color schemes, and interactive components, all aimed at delivering an enjoyable user experience.
            </p>
          </div>
        </div>

        {/* Section 2 - Cool Facts & Stats */}
        <h2>
          <button
            type="button"
            className={`flex items-center justify-between w-full p-5 font-medium text-gray-500 border border-b-0 hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 text-[1rem] md:text-[1.3rem] ${
              dropdowns.dd2 && 'bg-[rgb(230,255,233)] text-green-900'
            }`}
            onClick={() => handleDropDown('dd2')}
          >
            <span>📊 Cool Facts & Figures</span>
            <svg className="w-3 h-3 rotate-180 shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5 5 1 1 5"/>
            </svg>
          </button>
        </h2>
        <div className={`${dropdowns.dd2 ? 'block' : 'hidden'}`}>
          <div className="p-5 border border-b-0 text-[1rem] md:text-[1.25rem]">
            <ul className="list-disc pl-5 text-gray-500">
              <li>🖌 Over <strong>80%</strong> of users judge a site’s credibility based on its design.</li>
              <li>⚡ My fastest personal project load time: <strong>1.2s</strong> (measured with Lighthouse).</li>
              <li>🎨 I’ve experimented with <strong>25+</strong> unique color palettes across projects.</li>
              <li>📱 I design mobile-first — over <strong>70%</strong> of visitors access portfolios via phones.</li>
              <li>💻 I’ve built components with React, Tailwind CSS and Framer Motion.</li>
            </ul>
          </div>
        </div>

<h2>
  <button
    type="button"
    className={`flex items-center justify-between w-full p-5 font-medium text-gray-500 border ${!dropdowns.dd1 && 'hover:bg-gray-100 focus:ring-4 focus:ring-gray-200'} text-[1rem] md:text-[1.3rem] ${
      dropdowns.dd3 && 'bg-[rgb(230,255,233)] text-green-900'
    }`}
    onClick={() => handleDropDown('dd3')}
  >
    <span>🚀 Why Frontend Feels Like Magic</span>
    <svg className="w-3 h-3 rotate-180 shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
      <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5 5 1 1 5"/>
    </svg>
  </button>
</h2>
<div className={`${dropdowns.dd3 ? 'block' : 'hidden'} border border-gray-200`}>
  <div className="p-5 text-[1rem] md:text-[1.25rem]  border-gray-200">
    <p className="mb-2 text-gray-500">
      For me, frontend development is the perfect balance of logic and creativity.
      You get to solve problems with code, and then instantly visualize the results.
    </p>
    <p className="text-gray-500">
      Every line of CSS changes the mood, every animation adds life, and every pixel matters.
      That’s why building my portfolio was more than just coding — it was storytelling through design.
    </p>
  </div>
</div>

      </div>
      </motion.div>
    </div>
  );
};

export default Accordion;
