"use client";
  import { motion } from "framer-motion";
import { ArrowRight, Database, Code, Layers, Play, Globe, Server, Cpu } from "lucide-react";

// --- DATA ARRAYS ---
const zohoApps = [
  "Zoho CRM", "Zoho Creator", "Zoho Books", "Zoho Analytics", "Zoho Inventory", 
  "Zoho People", "Zoho Desk", "Zoho Projects", "Zoho Flow", "Zoho Sites"
];

const techStack = [
  "React.js", "Node.js", "Python", "AWS", "Docker", "Next.js", "Tailwind", 
  "MongoDB", "PostgreSQL", "Solidity", "TensorFlow", "OpenAI API"
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FDFCF8] text-[#1a1a1a] font-sans selection:bg-black selection:text-white">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-[#FDFCF8]/80 backdrop-blur-xl border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tighter flex items-center gap-2">
            <div className="w-3 h-3 bg-black rounded-full"></div>
            CHOPSTICK.
          </div>
          
          <div className="hidden md:flex gap-8 text-sm font-semibold text-neutral-600 items-center">
            {/* Zoho Services Dropdown Indicator */}
            <div className="group relative cursor-pointer">
                <span className="flex items-center gap-1 hover:text-black transition">
                    Zoho Services <span className="text-[10px] opacity-50">▼</span>
                </span>
                {/* Simple Hover Dropdown */}
                <div className="absolute top-full left-0 mt-4 w-48 bg-white border border-black/5 shadow-xl rounded-xl p-4 hidden group-hover:block transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0">
                    <div className="flex flex-col gap-3 text-sm text-neutral-500">
                        <a href="#" className="hover:text-black">Implementation</a>
                        <a href="#" className="hover:text-black">Deluge Scripting</a>
                        <a href="#" className="hover:text-black">Canvas Design</a>
                        <a href="#" className="hover:text-black">Migration</a>
                    </div>
                </div>
            </div>
            <a href="#stack" className="hover:text-black transition">Full Stack</a>
            <a href="#pricing" className="hover:text-black transition">Pricing</a>
          </div>

          {/* ACTIVE BOOKING BUTTON */}
          <a 
            href="mailto:malaymoliya5@gmail.com"
            className="px-5 py-2.5 text-sm font-bold bg-[#1a1a1a] text-white rounded-lg hover:scale-105 transition shadow-lg shadow-black/10"
          >
            Book Strategy Call
          </a>
        </div>
      </nav>

      {/* HERO SECTION WITH VIDEO BACKGROUND */}
      <section className="relative pt-48 pb-32 px-6 overflow-hidden">
        
        {/* Abstract Background Gradient/Video Simulation */}
        <div className="absolute inset-0 -z-10 opacity-30">
            <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-gradient-to-r from-yellow-200 via-orange-200 to-red-200 rounded-full blur-[100px] opacity-60"></div>
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-neutral-200 shadow-sm text-xs font-bold uppercase tracking-wide mb-8 text-neutral-500">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Team of 25+ Developers Available
            </div>

            <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight leading-[0.95] mb-8 text-[#1a1a1a]">
              We Win <br/>
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">If You Win</span>
            </h1>
            
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
              The precision of a <span className="text-black font-bold">Zoho Premium Partner</span> combined with the 
              raw power of <span className="text-black font-bold">Custom Engineering</span>.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {/* ACTIVE START PROJECT BUTTON */}
              <a 
                href="mailto:malaymoliya5@gmail.com"
                className="px-8 py-4 bg-[#1a1a1a] text-white font-bold text-lg rounded-xl hover:bg-black transition shadow-xl shadow-black/20 flex items-center gap-2"
              >
                Start Project <ArrowRight size={18} />
              </a>
              
              <button className="px-8 py-4 bg-white text-black font-bold text-lg rounded-xl border border-neutral-200 hover:bg-neutral-50 transition shadow-sm flex items-center gap-2">
                <Play size={18} fill="currentColor" /> Watch Showreel
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INFINITE SCROLLING LOGO MARQUEE */}
      <section className="py-10 bg-white border-y border-neutral-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-4 text-center text-xs font-bold uppercase tracking-widest text-neutral-400">
            Powering Systems With
        </div>
        
        {/* The Marquee Animation Container */}
        <div className="relative flex overflow-x-hidden group">
            <div className="animate-marquee whitespace-nowrap flex gap-16 items-center">
                {/* We repeat the list twice to create the infinite loop effect */}
                {[...zohoApps, ...techStack, ...zohoApps, ...techStack].map((tech, index) => (
                    <span key={index} className="text-xl font-bold text-neutral-300 hover:text-black transition cursor-default">
                        {tech}
                    </span>
                ))}
            </div>
        </div>
      </section>

      {/* ZOHO SERVICES ("Vision Infotech" Content, Modern Look) */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">The Zoho Ecosystem. Mastered.</h2>
            <p className="text-neutral-500 max-w-2xl mx-auto">
                We handle the complex setup, Deluge scripting, and API bridges so you can focus on closing deals.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Box 1: CRM (Large) */}
            <motion.div whileHover={{ scale: 1.01 }} className="md:col-span-2 bg-blue-50 p-10 rounded-3xl border border-blue-100 flex flex-col justify-between h-80 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Database size={150} className="text-blue-600" />
                </div>
                <div>
                    <h3 className="text-3xl font-bold text-blue-900 mb-2">Zoho CRM</h3>
                    <p className="text-blue-700/70 font-medium">Complete automation, Blueprint design, and massive data migration.</p>
                </div>
                <div className="flex gap-2 mt-4">
                    <span className="bg-white/50 px-3 py-1 rounded-lg text-xs font-bold text-blue-800">Deluge</span>
                    <span className="bg-white/50 px-3 py-1 rounded-lg text-xs font-bold text-blue-800">Canvas</span>
                </div>
            </motion.div>

            {/* Box 2: Finance */}
            <motion.div whileHover={{ scale: 1.02 }} className="bg-green-50 p-8 rounded-3xl border border-green-100 flex flex-col justify-center">
                <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center mb-4 shadow-sm text-green-600">
                    <Layers size={24} />
                </div>
                <h3 className="text-xl font-bold text-green-900 mb-2">Zoho Books</h3>
                <p className="text-sm text-green-700/70">GST compliant invoicing & inventory flows.</p>
            </motion.div>

            {/* Box 3: Custom Apps */}
            <motion.div whileHover={{ scale: 1.02 }} className="bg-purple-50 p-8 rounded-3xl border border-purple-100 flex flex-col justify-center">
                <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center mb-4 shadow-sm text-purple-600">
                    <Code size={24} />
                </div>
                <h3 className="text-xl font-bold text-purple-900 mb-2">Zoho Creator</h3>
                <p className="text-sm text-purple-700/70">Custom portals for vendors and employees.</p>
            </motion.div>
        </div>
      </section>

      {/* TECH STACK ("Creativity & Cool Videos") */}
      <section id="stack" className="py-24 bg-[#111] text-white rounded-[3rem] mx-4 md:mx-10 relative overflow-hidden">
        {/* Background Video Placeholder */}
        <div className="absolute inset-0 opacity-20">
             <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-black"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
            <div className="flex flex-col md:flex-row gap-12 items-center">
                <div className="flex-1">
                    <div className="inline-block px-4 py-1 rounded-full border border-white/20 bg-white/10 text-xs font-mono mb-6">
                        BEYOND ZOHO
                    </div>
                    <h2 className="text-5xl font-bold mb-6 leading-tight">
                        When standard tools stop,<br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">we start coding.</span>
                    </h2>
                    <p className="text-neutral-400 text-lg mb-8">
                        Our competitors use plugins. We build them. <br/>
                        We specialize in Python Scraping, MERN Stack dashboards, and Blockchain smart contracts.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center gap-3 text-neutral-300">
                            <Globe className="text-blue-400" size={20} /> Web3 / Blockchain
                        </div>
                        <div className="flex items-center gap-3 text-neutral-300">
                            <Server className="text-purple-400" size={20} /> AWS Architecture
                        </div>
                        <div className="flex items-center gap-3 text-neutral-300">
                            <Cpu className="text-green-400" size={20} /> AI Agents (n8n)
                        </div>
                    </div>
                </div>

                {/* Visual Graphic */}
                <div className="flex-1 w-full">
                    <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-3xl">
                        <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
                             <div className="flex gap-2">
                                 <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                 <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                 <div className="w-3 h-3 rounded-full bg-green-500"></div>
                             </div>
                             <div className="text-xs font-mono text-neutral-500">deployment_status: active</div>
                        </div>
                        <code className="text-sm font-mono text-green-400 space-y-2 block">
                            <div>{`> Connecting to Zoho API... [OK]`}</div>
                            <div>{`> Fetching 1.2M Records... [OK]`}</div>
                            <div>{`> Running Python Analysis... [OK]`}</div>
                            <div>{`> Syncing to React Dashboard... [OK]`}</div>
                            <div className="animate-pulse mt-2 text-white">{`> Waiting for next command_`}</div>
                        </code>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 px-6 text-center">
        <h2 className="text-[12vw] font-bold leading-none tracking-tighter opacity-10 select-none pointer-events-none">
            CHOPSTICK
        </h2>
        <div className="flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto mt-10 border-t border-neutral-200 pt-10">
            <p className="text-neutral-500">© 2025 Chopstick Integration. All rights reserved.</p>
            <div className="flex gap-6 font-bold text-sm">
                <a href="#">LinkedIn</a>
                <a href="#">Instagram</a>
                <a href="mailto:malaymoliya5@gmail.com">Email</a>
            </div>
        </div>
      </footer>

    </main>
  );
}