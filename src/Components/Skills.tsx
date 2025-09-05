import  { ReactNode } from 'react';
import Marquee from "react-fast-marquee";
import {
  Code,
  Database,
  Server,
  FileCode,
  Braces,
  Palette,
  Atom,
  GitBranch,
  Github,
  LayoutDashboard,
  Zap,
} from 'lucide-react'; // Lucide icons

const Skills = () => {
  return (
    <div>
      <h2 className='text-[1.2rem] md:text-[2.5rem] text-green-700 px-5 md:px-32  font-semibold'>My skills</h2>
      <div className='px-5 md:px-32 '>
        <Marquee>
          <SkillCard values={{ icon: <FileCode size={60} color="#e96228" />, name: "HTML" }} />
          <SkillCard values={{ icon: <Palette size={60} color="#2196f3" />, name: "CSS" }} />
          <SkillCard values={{ icon: <Braces size={60} color="#efd81d" />, name: "JavaScript" }} />
          <SkillCard values={{ icon: <Atom size={60} color="#61dbfb" />, name: "React JS" }} />
          <SkillCard values={{ icon: <Server size={60} color="#68a063" />, name: "Node JS" }} />
          <SkillCard values={{ icon: <Code size={60} color="red" />, name: "Express" }} />
          <SkillCard values={{ icon: <Database size={60} color="green" />, name: "MongoDB" }} />
          <SkillCard values={{ icon: <LayoutDashboard size={60} color="#38bdf8" />, name: "Tailwind CSS" }} />
          <SkillCard values={{ icon: <Palette size={60} color="#7952b3" />, name: "Bootstrap" }} />
          <SkillCard values={{ icon: <Zap size={60} color="yellow" />, name: "Framer Motion" }} />
          <SkillCard values={{ icon: <Github size={60} color="black" />, name: "Github" }} />
        </Marquee>
      </div>
    </div>
  );
};

export default Skills;

interface Card {
  icon: ReactNode;
  name: string;
}

function SkillCard({ values }: { values: Card }) {
  return (
    <div className="border border-black rounded-lg bg-gradient-to-r to-[#0a0d37] text-lg font-medium text-white cursor-pointer mx-6 my-3 hover:border-[#231b68e1]">
      <div className="h-[118px] w-[118px] lg:h-[135px] lg:w-[135px] flex flex-col gap-3 justify-center items-center">
        {values.icon}
        <h3 className="text-base text-black">{values.name}</h3>
      </div>
    </div>
  );
}

export { SkillCard };
