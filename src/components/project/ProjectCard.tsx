import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '../../data/projects';
import { motion } from 'framer-motion';

interface ProjectCardProps {
    project: Project;
    index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -5 }}
            className="group relative bg-white border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300"
        >
            {/* Blueprint Overlay Effect */}
            <div className="absolute inset-0 bg-blueprint-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />
            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                <ArrowUpRight className="text-blueprint-blue" />
            </div>

            <div className="p-8 relative z-10 flex flex-col h-full">
                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                    <div className="flex flex-col">
                        <span className="text-xs font-mono text-blueprint-blue mb-1 uppercase tracking-wider">
                            {project.category}
                        </span>
                        <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blueprint-blue transition-colors">
                            {project.title}
                        </h3>
                    </div>
                </div>

                {/* Description */}
                <p className="text-slate-600 mb-6 flex-grow line-clamp-3">
                    {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.slice(0, 3).map((tech) => (
                        <span
                            key={tech}
                            className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-mono rounded"
                        >
                            {tech}
                        </span>
                    ))}
                    {project.techStack.length > 3 && (
                        <span className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-mono rounded">
                            +{project.techStack.length - 3}
                        </span>
                    )}
                </div>

                {/* Footer Actions */}
                <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                    <Link
                        to={`/project/${project.id}`}
                        className="text-sm font-medium text-slate-900 hover:text-blueprint-blue transition-colors flex items-center gap-2"
                    >
                        View Case Study
                    </Link>
                    {project.githubUrl && (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-slate-900 transition-colors"
                        >
                            <Github size={16} />
                        </a>
                    )}
                </div>
            </div>

            {/* Decorative Blueprint Lines */}
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-slate-200 group-hover:bg-blueprint-blue/30 transition-colors" />
            <div className="absolute top-0 left-0 w-[1px] h-full bg-slate-200 group-hover:bg-blueprint-blue/30 transition-colors" />
        </motion.div>
    );
};

export default ProjectCard;
