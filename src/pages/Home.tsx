import React from 'react';
import { projects } from '../data/projects';
import ProjectCard from '../components/project/ProjectCard';
import { motion } from 'framer-motion';

import profileImg from '../assets/profile_cartoon.png';

const Home: React.FC = () => {
    return (
        <div className="container mx-auto px-6 py-12 md:py-20">
            {/* Hero Section */}
            <section className="mb-24 relative flex flex-col-reverse md:flex-row items-center justify-between gap-12">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-2xl flex-1"
                >
                    <div className="inline-block px-3 py-1 mb-6 border border-blueprint-blue/30 bg-blueprint-blue/5 text-blueprint-blue rounded-full text-xs font-mono tracking-widest uppercase">
                        Senior Mobile Engineer
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-slate-900">
                        Olaoluwa Daniel Odewale
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-600 mb-8 max-w-2xl leading-relaxed">
                        Merging architectural precision with high-performance software engineering.
                    </p>
                    <div className="flex flex-col md:flex-row gap-4">
                        <a href="#work" className="px-8 py-3 bg-slate-900 text-white font-medium rounded hover:bg-blueprint-blue transition-colors text-center">
                            View Selected Work
                        </a>
                        <a href="/about" className="px-8 py-3 border border-slate-300 text-slate-700 font-medium rounded hover:border-slate-900 transition-colors text-center">
                            More About Me
                        </a>
                    </div>
                </motion.div>

                {/* Profile Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative w-64 h-64 md:w-80 md:h-80 shrink-0"
                >
                    <div className="absolute inset-0 border-2 border-blueprint-blue/30 rounded-full animate-[spin_10s_linear_infinite]" style={{ borderStyle: 'dashed' }}></div>
                    <div className="absolute inset-4 border border-slate-300 rounded-full"></div>
                    <img
                        src={profileImg}
                        alt="Olaoluwa Daniel"
                        className="w-full h-full object-cover rounded-full border-4 border-white shadow-2xl relative z-10"
                    />
                </motion.div>


            </section>

            {/* Featured Work Grid */}
            <section id="work">
                <div className="flex items-end justify-between mb-12 border-b border-slate-200 pb-4">
                    <h2 className="text-3xl font-bold">Selected Projects</h2>
                    <span className="hidden md:inline-block text-slate-400 font-mono text-sm">01 — 03</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
