import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { ArrowLeft, Github, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';

const ProjectDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    // Handle legacy ID redirect if needed or just loosely match
    const project = projects.find((p) => p.id === id) || projects.find(p => p.id.includes(id || ''));

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!project) {
        return (
            <div className="container mx-auto px-6 py-20 text-center">
                <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
                <Link to="/" className="text-blueprint-blue hover:underline">Return Home</Link>
            </div>
        );
    }

    const renderGallery = (images: string[]) => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {images.map((img, i) => (
                <div key={i} className="relative rounded-xl overflow-hidden shadow-lg border border-slate-200 bg-slate-100 group">
                    <img
                        src={img}
                        alt={`Screenshot ${i + 1}`}
                        className="w-full h-auto object-cover transform transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                    />
                </div>
            ))}
        </div>
    );

    return (
        <div className="container mx-auto px-6 py-12 md:py-20">
            <Link to="/" className="inline-flex items-center text-slate-500 hover:text-blueprint-blue mb-8 transition-colors">
                <ArrowLeft size={16} className="mr-2" />
                Back to Projects
            </Link>

            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12 border-b border-slate-200 pb-12"
            >
                <span className="text-sm font-mono text-blueprint-blue mb-2 block uppercase tracking-wider">{project.category}</span>
                <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-4">{project.title}</h1>
                <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mb-8">{project.tagline}</p>

                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-2 mb-8">
                    {project.techStack.map((tech) => (
                        <span key={tech} className="px-3 py-1 bg-slate-100 text-slate-700 font-mono text-sm rounded border border-slate-200">
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Action Buttons (Top Level) */}
                <div className="flex gap-4">
                    {project.githubUrl ? (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded hover:bg-slate-800 transition-colors">
                            <Github size={18} />
                            View on GitHub
                        </a>
                    ) : (
                        <button disabled className="flex items-center gap-2 px-6 py-3 bg-slate-100 text-slate-400 rounded cursor-not-allowed">
                            <Github size={18} />
                            Private Repo
                        </button>
                    )}

                    {project.playStoreUrl && (
                        <a href={project.playStoreUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 border border-slate-300 text-slate-700 rounded hover:border-blueprint-blue hover:text-blueprint-blue transition-colors">
                            <Smartphone size={18} />
                            Get on Play Store
                        </a>
                    )}
                </div>
            </motion.div>

            {/* Main Description */}
            <section className="mb-20">
                <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest mb-6">Overview</h3>
                <p className="text-lg text-slate-700 leading-relaxed max-w-4xl">
                    {project.description}
                </p>
            </section>

            {/* Video Demo Section - Only show if URL exists and is not placeholder */}
            {project.videoUrl && !project.videoUrl.includes('placeholder') && (
                <section className="mb-20">
                    <h2 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-200 pb-2">
                        Video Walkthrough
                    </h2>
                    <div className="bg-slate-900 rounded-xl overflow-hidden aspect-video relative flex items-center justify-center group">
                        <iframe
                            src={project.videoUrl}
                            title={project.title}
                            className="w-full h-full"
                            allowFullScreen
                        />
                    </div>
                </section>
            )}

            {/* Impact Section */}
            <section className="mb-20">
                <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-200 pb-2">
                    Key Impact & Architecture
                </h3>
                <div className="grid md:grid-cols-3 gap-8">
                    {project.impact.map((item, index) => (
                        <div key={index} className="bg-white p-6 border border-slate-100 rounded-lg shadow-sm hover:border-blueprint-blue/30 transition-colors">
                            <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                            <p className="text-slate-600 leading-relaxed text-sm">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Sub-Projects Sections (e.g., Giftcard8 Ecosystem) */}
            {project.sections && project.sections.length > 0 ? (
                <div className="space-y-24">
                    {project.sections.map((section, idx) => (
                        <section key={idx} className="scroll-mt-24">
                            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 border-b border-slate-200 pb-4">
                                <div>
                                    <h2 className="text-3xl font-bold text-slate-900 mb-2">{section.title}</h2>
                                    <span className="inline-block px-3 py-1 bg-blueprint-blue/10 text-blueprint-blue text-xs font-mono rounded-full border border-blueprint-blue/20">
                                        {section.role}
                                    </span>
                                </div>

                                {/* Section Specific PlayStore Link */}
                                {section.playStoreUrl && (
                                    <a href={section.playStoreUrl} target="_blank" rel="noopener noreferrer" className="mt-4 md:mt-0 flex items-center gap-2 px-4 py-2 border border-slate-300 text-slate-700 text-sm font-medium rounded hover:border-blueprint-blue hover:text-blueprint-blue transition-colors">
                                        <Smartphone size={16} />
                                        Get on Play Store
                                    </a>
                                )}
                            </div>

                            {/* Tech Stack Badges for Section */}
                            {section.techStack && (
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {section.techStack.map((tech) => (
                                        <span key={tech} className="px-3 py-1 bg-slate-50 text-slate-600 font-mono text-xs rounded border border-slate-200">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            )}

                            <p className="text-slate-600 mb-8 text-lg leading-relaxed max-w-4xl">
                                {section.description}
                            </p>

                            {/* Impact Section for Subsection */}
                            {section.impact && (
                                <div className="grid md:grid-cols-3 gap-6 mb-10">
                                    {section.impact.map((item, index) => (
                                        <div key={index} className="bg-slate-50 p-5 rounded-lg border border-slate-100">
                                            <h3 className="text-base font-bold text-slate-900 mb-1">{item.title}</h3>
                                            <p className="text-slate-600 text-sm leading-snug">
                                                {item.desc}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Gallery */}
                            {renderGallery(section.images)}
                        </section>
                    ))}
                </div>
            ) : (
                /* Standard Single Project Gallery */
                <section>
                    <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-200 pb-2">
                        Interface Design
                    </h3>
                    {renderGallery(project.images)}
                </section>
            )}

        </div>
    );
};

export default ProjectDetail;
