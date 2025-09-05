  import React, { useRef, useState, useEffect } from "react";
import "./App.css";
import { motion, AnimatePresence } from "framer-motion";
import { lazy,Suspense } from "react";
import LazyLoadingComp from "./Utils/LazyLoadingComp"
const Intro =lazy(()=>import("./Components/Intro"))
const About =lazy(()=>import("./Components/About"))
const Skills =lazy(()=>import("./Components/Skills"))
const Quotes =lazy(()=>import("./Components/Quotes"))
const Accordion =lazy(()=>import("./Components/Accordion"))
const Contact =lazy(()=>import("./Components/Contact"))
const Animation =lazy(() =>import("./Components/Animation"))

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState<Boolean>(false);
  const [showNavbar, setShowNavbar] = useState(false);

  const sectionsRef = useRef<Record<string, HTMLDivElement | null>>({});
  const introRef = useRef<HTMLDivElement | null>(null);

  const scrollToSection = (sectionName: string) => {
    sectionsRef.current[sectionName]?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

console.log(introRef)
    useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
console.log(entry.isIntersecting)
        setShowNavbar(!entry.isIntersecting);//When false show navbar ,when true hide Navbar
      },
      { threshold: 0.5 }//Only trigger when 50% of the element is visible 
    );

    if (introRef.current) {
      observer.observe(introRef.current);//adds an element to the set of target elements being watched by the IntersectionObserver.
       //It starts monitoring the element’s visibility, not whether the ref exists.
    }

    return () => {
      if (introRef.current) observer.unobserve(introRef.current);//Stops observing the element
    };
  }, []);

  return (
    <div className="App">
      {/* Navbar with Motion */}
      <AnimatePresence>
        {showNavbar && (
          <motion.nav
            key="navbar"
            initial={{ y: -80, opacity: 0 }}//Negative means top
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="bg-[rgb(255,250,230)] dark:bg-gray-900 fixed w-full z-20 top-0 start-0 border-b border-gray-200 shadow-md"
          >
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
              {/* Logo */}
              <span className="flex items-center space-x-3 dancingScript font-bold text-red-800">VK</span>

              {/* Toggle button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                type="button"
                className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none dark:text-gray-400 dark:hover:bg-gray-700"
              >
                <svg
                  className="w-5 h-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 17 14"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M1 1h15M1 7h15M1 13h15"
                  />
                </svg>
              </button>

              {/* Menu */}
              <div
                className={`${
                  isMenuOpen ? "block" : "hidden"
                } w-full md:block md:w-auto`}
              >
                <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-[rgb(255,250,230)] md:flex-row md:space-x-8 md:mt-0 md:border-0 md:bg-[rgb(255,250,230)]">
                  {["info", "about", "skills","quotes", "contacts"].map((section) => (
                    <li key={section}>
                      <span
                        onClick={() => scrollToSection(section)}
                        className="capitalize block py-2 px-3 text-black rounded-sm md:bg-transparent md:text-black hover:cursor-pointer"
                      >
                        {section}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Sections */}
      <div
        ref={(el) => {
        introRef.current = el;
          sectionsRef.current["info"] = el;
        }}
      >
        <Intro />
      </div>

      <div
        ref={(el) => {
          sectionsRef.current["about"] = el;
        }}
      >
        <About />
      </div>
      
      <div
        ref={(el) => {
          sectionsRef.current["skills"] = el;
        }}
      >
 <Skills />

      </div>
 <div
        ref={(el) => {
          sectionsRef.current["quotes"] = el;
        }}
      >
        <br />
        <Quotes />
      </div>
<Suspense fallback="loading .."><Accordion /></Suspense>
      <div
        ref={(el) => {
          sectionsRef.current["contacts"] = el;
        }}
      >
        <br />
        <Suspense fallback="loading .."><Contact /></Suspense>
 <br />
<div>
</div> 
      </div> 
      
    </div>
  );
}

export default App;
