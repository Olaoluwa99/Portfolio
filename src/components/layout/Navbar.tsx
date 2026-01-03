import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Download } from 'lucide-react';
import { cn } from '../../lib/utils';
import { AnimatePresence, motion } from 'framer-motion';

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Work', path: '/' },
        { name: 'About', path: '/about' },
        // { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav
            className={cn(
                'fixed top-0 w-full z-50 transition-all duration-300 border-b',
                scrolled
                    ? 'bg-white/80 backdrop-blur-md border-slate-200 py-3'
                    : 'bg-transparent border-transparent py-5'
            )}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo / Name */}
                <NavLink to="/" className="text-xl font-bold font-mono tracking-tighter text-slate-900">
                    ODO<span className="text-blueprint-blue">.ARCH</span>
                </NavLink>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            className={({ isActive }) =>
                                cn(
                                    'text-sm font-medium transition-colors hover:text-blueprint-blue',
                                    isActive ? 'text-blueprint-blue font-bold' : 'text-slate-600'
                                )
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                    <a
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white text-xs font-mono rounded hover:bg-blueprint-blue transition-colors"
                    >
                        <Download size={14} />
                        RESUME
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-slate-900"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b border-slate-200"
                    >
                        <div className="flex flex-col p-6 space-y-4">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={({ isActive }) =>
                                        cn(
                                            'text-lg font-medium transition-colors',
                                            isActive ? 'text-blueprint-blue' : 'text-slate-600'
                                        )
                                    }
                                >
                                    {link.name}
                                </NavLink>
                            ))}
                            <a
                                href="/resume.pdf"
                                className="flex items-center justify-center gap-2 px-4 py-3 bg-slate-900 text-white text-sm font-mono rounded w-full"
                            >
                                <Download size={16} />
                                DOWNLOAD RESUME
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
