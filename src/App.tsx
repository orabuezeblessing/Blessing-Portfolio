/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import ProjectCard from "./components/ProjectCard";
import DataViz from "./components/DataViz";
import { PROJECTS, SKILLS } from "./constants";

export default function App() {
  return (
    <div className="min-h-screen bg-bg-base text-ink flex flex-col">
      {/* Refined Minimal Header */}
      <header className="w-full px-8 py-6 flex justify-between items-center border-b border-line bg-bg-base/90 backdrop-blur-sm sticky top-0 z-50">
        <span className="font-serif italic font-bold text-xl tracking-tight text-ink">Blessing Orabueze</span>
        <div className="flex gap-12 caption">
          <span className="hidden md:inline">2026 Edition</span>
        </div>
      </header>

      <main className="flex-grow w-full max-w-4xl mx-auto p-8 md:p-16 space-y-32">
        {/* New Hero Section with Integrated Portrait */}
        <section id="overview" className="space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-12 items-end">
            <div className="aspect-[3/4] bg-ink/5 ring-1 ring-ink/5 overflow-hidden shadow-2xl">
              <img 
                src="/Gemini_Generated_Image_b3x7v3b3x7v3b3x7.png"
                alt="Blessing Orabueze" 
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                referrerPolicy="no-referrer"
                loading="eager"
              />
            </div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <span className="caption text-accent underline underline-offset-4 decoration-accent/30 font-bold tracking-widest">// analytical blessing</span>
              <h2 className="text-6xl md:text-8xl font-serif leading-[1.05] tracking-tight">
                Architecting <span className="italic text-accent">clarity</span> from chaos.
              </h2>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-16 pt-12 editorial-border"
          >
            <div className="space-y-6">
              <p className="text-xl leading-relaxed font-light opacity-80 text-ink">
                I'm a Data Analyst who designs and executes end-to-end analytical workflows — from data ingestion and cleaning through EDA, statistical modelling, and business-insight delivery. I solve real-world problems across e-commerce, retail, and finance with Python, SQL, and Power BI, while actively expanding into machine learning and GenAI.
              </p>
              <div className="flex gap-4">
                <a
                  href="https://analytical-blessing.netlify.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-ink text-bg-base px-8 py-3 font-serif italic text-lg hover:bg-accent transition-colors"
                >
                  View Portfolio
                </a>
              </div>
            </div>
            <div className="space-y-8">
              <div className="flex justify-between items-end border-b border-line pb-2">
                <span className="caption">Focus</span>
                <span className="font-serif italic text-2xl text-ink">Data Science & ML</span>
              </div>
              <div className="flex justify-between items-end border-b border-line pb-2">
                <span className="caption">Based in</span>
                <span className="font-serif italic text-2xl text-ink">Lagos, NG</span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Competencies Section */}
        <section className="space-y-12 editorial-border pt-16">
          <h3 className="caption">Technical Competencies</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {SKILLS.map(group => (
              <div key={group.category} className="space-y-4">
                <h4 className="caption italic opacity-30">{group.category}</h4>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map(skill => (
                    <li key={skill} className="text-sm font-light px-3 py-1.5 bg-ink/5 rounded-sm border border-line/20">{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Visualization Section */}
        <section id="visualizations" className="space-y-8">
          <h4 className="caption underline underline-offset-8 decoration-accent">Analytical Landscape</h4>
          <DataViz />
        </section>

        {/* Projects Section */}
        <section id="projects" className="space-y-16 pb-24 border-t border-line pt-16">
          <div className="flex justify-between items-baseline">
            <h3 className="text-4xl font-serif italic text-ink">Case Studies</h3>
            <span className="caption">01 — 03</span>
          </div>
          
          <div className="space-y-32">
            {PROJECTS.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

          {/* Contact Section */}
          <section id="archive" className="bg-ink text-bg-base p-16 md:p-24 flex flex-col items-center text-center space-y-10 group">
            <div className="space-y-4">
              <span className="caption text-bg-base/40">Inquiries</span>
              <h2 className="text-5xl md:text-7xl font-serif italic leading-tight">Start a conversation about <br/> your next project.</h2>
            </div>
            <a
              href="mailto:blessing.orab@gmail.com"
              className="px-10 py-4 border border-bg-base/20 hover:bg-bg-base hover:text-ink transition-all duration-500 font-serif italic text-xl"
            >
              Get in touch
            </a>
          </section>
      </main>

      <footer className="w-full py-12 px-8 flex flex-col md:flex-row justify-between items-center border-t border-line bg-bg-base text-ink/40 caption gap-4">
        <div>© Blessing Orabueze / 2026</div>
        <div className="flex gap-8">
          <a href="https://analytical-blessing.netlify.app/" target="_blank" rel="noreferrer" className="hover:text-ink transition-colors uppercase tracking-widest text-[9px]">Portfolio</a>
          <a href="https://shorturl.at/7GlEq" target="_blank" rel="noreferrer" className="hover:text-ink transition-colors uppercase tracking-widest text-[9px]">LinkedIn</a>
          <a href="mailto:blessing.orab@gmail.com" className="hover:text-ink transition-colors uppercase tracking-widest text-[9px]">Email</a>
        </div>
      </footer>
    </div>
  );
}
