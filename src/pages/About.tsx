import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {

    const skills = {
        "Mobile Engineering": ["Android", "Kotlin", "Jetpack Compose", "Flutter", "Dart", "Clean Architecture", "Modularization"],
        "System Design": ["Offline-First", "Local-First Sync", "GraphQL", "REST APIs", "CI/CD Pipelines", "Firebase"],
        "Tools & Environment": ["Git", "Figma", "Android Studio", "VS Code", "Jira", "Linear"]
    };

    return (
        <div className="container mx-auto px-6 py-12 md:py-20">

            {/* Introduction */}
            <section className="max-w-4xl mb-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-4xl md:text-6xl font-bold mb-8 text-slate-900 leading-tight">
                        From Structural Blueprints to Digital Systems
                    </h1>
                    <div className="prose prose-lg text-slate-600 leading-relaxed">
                        <p className="mb-6">
                            My journey began in the world of physical architecture, where precision, structural integrity, and user experience are paramount. I spent years designing spaces where people live and work, understanding how "form follows function."
                        </p>
                        <p className="mb-6">
                            Today, I apply those same principles to software engineering. Instead of concrete and steel, I build with Kotlin and Dart. But the core philosophy remains: <strong>build robust, scalable, and beautiful systems that stand the test of time.</strong>
                        </p>
                        <p>
                            As a Senior Mobile Engineer, I specialize in crafting high-performance Android and Flutter applications. I bridge the gap between complex engineering challenges and intuitive user interfaces, ensuring that every line of code contributes to a seamless digital structure.
                        </p>
                    </div>
                </motion.div>
            </section>

            {/* Experience Section */}
            <section className="max-w-4xl mb-24">
                <h2 className="text-sm font-mono font-bold text-slate-400 uppercase tracking-widest mb-10 border-b border-slate-200 pb-4">
                    Professional Experience
                </h2>

                <div className="mb-12">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                        <h3 className="text-2xl font-bold text-slate-900">Giftcard8 | Senior Android Developer</h3>
                        <span className="font-mono text-slate-500 text-sm">Remote</span>
                    </div>
                    <div className="space-y-4 text-slate-600 leading-relaxed">
                        <p>
                            <strong>Led Mobile Architecture:</strong> Spearheaded the development and optimization of a fintech ecosystem (Giftcard8, ValueSwap, RegiftMe) serving a combined user base of 1M+.
                        </p>
                        <p>
                            <strong>Greenfield Engineering:</strong> Solely engineered the RegiftMe app from concept to production (10k+ users), establishing the Clean Architecture standards used across the team.
                        </p>
                        <p>
                            <strong>Performance Tuning:</strong> Resolved critical memory leaks in ValueSwap achieving a 99.9% crash-free session rate, and optimized Giftcard8 cold-start times by 30%.
                        </p>
                        <p>
                            <strong>Feature Delivery:</strong> Implemented complex Custom Views for real-time crypto charting and secure biometric authentication flows.
                        </p>
                    </div>
                </div>

                <div>
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                        <h3 className="text-2xl font-bold text-slate-900">Personal Projects & Open Source</h3>
                    </div>
                    <div className="space-y-4 text-slate-600 leading-relaxed">
                        <p>
                            <strong>SiteBoard:</strong> Developing an offline-first Flutter application for the construction industry, featuring AI-driven analytics and cross-platform synchronization.
                        </p>
                        <p>
                            <strong>TailoR Ai:</strong> Created a dynamic Android PDF generator to assist users in creating ATS-optimized resumes.
                        </p>
                    </div>
                </div>
            </section>

            {/* Skills Grid */}
            <section>
                <h2 className="text-sm font-mono font-bold text-slate-400 uppercase tracking-widest mb-10 border-b border-slate-200 pb-4">
                    Technical Arsenal
                </h2>

                <div className="grid md:grid-cols-3 gap-12">
                    {Object.entries(skills).map(([category, items], index) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                        >
                            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                                <span className="w-2 h-2 bg-blueprint-blue rounded-full mr-3"></span>
                                {category}
                            </h3>
                            <ul className="space-y-3">
                                {items.map((skill) => (
                                    <li key={skill} className="text-slate-600 font-mono text-sm border-l border-slate-200 pl-4 hover:border-blueprint-blue hover:text-blueprint-blue transition-colors cursor-default">
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </section>

        </div>
    );
};

export default About;
