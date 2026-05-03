/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import {
  GraduationCap,
  BrainCircuit,
  Stethoscope,
  Gamepad2,
  CalendarClock,
  FileText,
  Microscope,
  ExternalLink,
  Info,
  FlaskConical,
  Brain,
  BookOpen,
  User
} from 'lucide-react';

interface Tool {
  title: string;
  description: string;
  url: string;
  icon: typeof GraduationCap;
  color: string;
  category: string;
  span: string;
  index: string;
}

const tools: Tool[] = [
  {
    title: "Vitruvian Hub",
    description: "Access dedicated tutors for every chapter in our program and use our specialized healthcare unit conversion tool.",
    url: "https://vitruvianhub.netlify.app/",
    icon: GraduationCap,
    color: "bg-art-yellow",
    category: "Core Resources",
    span: "col-span-1",
    index: "01"
  },
  {
    title: "Vitruvian Mastery",
    description: "The ultimate question bank for AP1 and AP2 lecture exams. Practice until you achieve total subject mastery.",
    url: "https://vitruvianmastery.lovable.app",
    icon: BrainCircuit,
    color: "bg-art-cyan",
    category: "Assessment",
    span: "col-span-1",
    index: "02"
  },
  {
    title: "HESI A2 Practice",
    description: "Intensive practice sessions designed specifically for students preparing for the HESI A2 nursing entrance exams.",
    url: "https://hesia2.netlify.app/",
    icon: Stethoscope,
    color: "bg-art-pink",
    category: "Entrance Exam",
    span: "col-span-1",
    index: "03"
  },
  {
    title: "HAPS Student Games",
    description: "Interactive games built by your peers to apply HAPS learning outcomes. Study every unit through collaborative student-designed gameplay.",
    url: "https://aistudio.google.com/apps/f58c3e6c-c888-4e0a-a28a-62030d64fca4?showPreview=true&showAssistant=true&fullscreenApplet=true",
    icon: Gamepad2,
    color: "bg-art-lime",
    category: "Peer Learning",
    span: "col-span-1 md:col-span-2",
    index: "04"
  },
  {
    title: "Kairosy Planner",
    description: "Organize your study sessions with our integrated daily planner and Pomodoro focus timer.",
    url: "https://kairosy.netlify.app/",
    icon: CalendarClock,
    color: "bg-white",
    category: "Productivity",
    span: "col-span-1",
    index: "05"
  },
  {
    title: "Exam #4 Review",
    description: "A focused, detailed review specifically built for AP1 Lecture Exam #4 preparation. Get prepared for total success.",
    url: "https://ap1-lecture-exam-4-review.netlify.app/",
    icon: FileText,
    color: "bg-art-orange",
    category: "High Stakes",
    span: "col-span-1",
    index: "06"
  },
  {
    title: "Lab Practical Timer",
    description: "A specialized timer designed for lab practical exams to help you manage your time at each station effectively.",
    url: "https://labpracticaltimer.netlify.app/",
    icon: Microscope,
    color: "bg-[#E0E0E0]",
    category: "Lab Utility",
    span: "col-span-1 md:col-span-2",
    index: "07"
  },
  {
    title: "BIOL 2401 Lab Dashboard",
    description: "Central command for BIOL 2401 lab work. Track experiments, review procedures, and stay on top of every lab session.",
    url: "https://2401-lab-dashboard.vercel.app/",
    icon: FlaskConical,
    color: "bg-art-cyan",
    category: "Lab Utility",
    span: "col-span-1",
    index: "08"
  },
  {
    title: "Nervous System Pearls",
    description: "Bite-sized clinical pearls and mnemonics for mastering the nervous system. Quick reference designed for retention.",
    url: "https://nervous-system-pearls.netlify.app/",
    icon: Brain,
    color: "bg-art-pink",
    category: "Study Aid",
    span: "col-span-1",
    index: "09"
  },
  {
    title: "Anatomical Model Atlas",
    description: "A visual atlas of anatomical models for Anatomy and Physiology. Browse, identify, and study every structure with confidence.",
    url: "https://apimages-archive.lovable.app",
    icon: BookOpen,
    color: "bg-art-yellow",
    category: "Visual Reference",
    span: "col-span-1",
    index: "10"
  },
  {
    title: "Dr. Garcia's Portfolio",
    description: "Explore the work, projects, and academic journey of Dr. Victor Garcia Martinez behind the Vitruvian Suite.",
    url: "https://portfolio-website-victor-garcia-mar.vercel.app/",
    icon: User,
    color: "bg-art-lime",
    category: "About the Author",
    span: "col-span-1",
    index: "11"
  }
];

export default function App() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen bg-art-bg font-sans selection:bg-black selection:text-white p-4 md:p-10 border-[8px] border-black">
      {/* Top Banner */}
      <header className="flex flex-col lg:flex-row items-center justify-between mb-10 bg-black p-6 text-white shadow-header border-4 border-black">
        <div className="flex items-center gap-6">
          <div className="bg-white text-black px-5 py-3 font-black text-3xl border-4 border-black flex items-center justify-center">
            <img 
              src="input_file_0.png" 
              alt="LSC" 
              className="h-10 w-auto"
              onError={(e) => {
                // Fallback text if logo missing
                (e.target as HTMLImageElement).classList.add('hidden');
                const parent = (e.target as HTMLElement).parentElement;
                if (parent) parent.innerText = 'LSC';
              }}
            />
          </div>
          <div>
            <h1 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter leading-none mb-1">
              Vitruvian <span className="text-art-yellow italic">Suite</span>
            </h1>
            <p className="text-xs md:text-sm font-bold text-art-yellow uppercase tracking-tight">
              Created by Dr. Victor Garcia Martinez | Anatomy & Physiology Hub
            </p>
          </div>
        </div>
        <div className="mt-6 lg:mt-0">
          <div className="bg-art-lime text-black px-4 py-2 font-black text-sm border-2 border-white inline-block uppercase tracking-widest">
            Student Success Portal
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto">
        {/* Tools Grid */}
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {tools.map((tool, index) => (
            <motion.a
              key={index}
              variants={item}
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex flex-col h-full art-brutal-card p-6 ${tool.color} relative overflow-hidden ${tool.span} ${tool.category === 'Faculty Only' ? 'border-dashed' : ''}`}
              whileHover={{ scale: 1.01 }}
            >
              {/* Index Badge */}
              <span className="bg-white border-2 border-black px-2 py-1 text-[10px] font-black w-fit mb-4 uppercase inline-block">
                #{tool.index} {tool.category}
              </span>

              <div className="flex flex-col h-full">
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 mb-4">
                  <h2 className={`text-2xl md:text-3xl font-black uppercase tracking-tighter ${tool.index === '05' ? 'underline decoration-4 decoration-art-pink' : ''}`}>
                    {tool.title}
                  </h2>
                  {tool.index === '04' && (
                    <p className="text-xs font-black uppercase italic opacity-70">
                      Extra Credit Review
                    </p>
                  )}
                </div>
                
                <p className="text-base font-bold leading-tight mb-8 max-w-lg border-l-4 border-black pl-4 py-1">
                  {tool.description}
                </p>

                <div className="mt-auto pt-6 flex justify-between items-center">
                  {tool.index === '04' ? (
                    <div className="bg-black text-white px-8 py-3 font-black uppercase text-sm border-2 border-white hover:bg-white hover:text-black transition-colors">
                      Play Now
                    </div>
                  ) : (
                    <div className="font-black text-xs uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-opacity">
                      {tool.index === '05' ? 'Focus Hard' : tool.index === '06' ? 'Get Prepared' : tool.index === '07' ? 'Start Timer' : 'Launch Resource'}
                    </div>
                  )}
                  
                  <div className={`w-12 h-12 border-4 border-black bg-white flex items-center justify-center font-black text-xl shadow-art group-hover:bg-black group-hover:text-white transition-colors`}>
                    {tool.index === '05' ? '⏱' : '→'}
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="mt-12 flex flex-col md:flex-row justify-between items-center bg-black p-4 text-white text-[10px] md:text-xs font-black uppercase tracking-widest border-4 border-white shadow-art">
        <span>Visualizing the Body, Mastering the Mind</span>
        <span className="my-2 md:my-0">© 2024 Dr. Victor Garcia Martinez - Built for LSC Students</span>
        <span className="bg-art-lime text-black px-3 py-1 border border-white">Anatomy & Physiology 1 & 2</span>
      </footer>
    </div>
  );
}
