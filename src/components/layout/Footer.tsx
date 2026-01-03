import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="w-full py-8 border-t border-slate-200 bg-slate-50 relative z-10">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="text-slate-500 text-xs font-mono uppercase tracking-wider">
                    © {new Date().getFullYear()} Olaoluwa Daniel Odewale
                </div>

                <div className="flex items-center gap-6">
                    <a href="https://github.com/Olaoluwa99" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 transition-colors">
                        <Github size={18} />
                    </a>
                    <a href="https://www.linkedin.com/in/olaoluwa-odewale" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 transition-colors">
                        <Linkedin size={18} />
                    </a>
                    <a href="mailto:olaoluwadaniel99@gmail.com" className="text-slate-400 hover:text-slate-900 transition-colors">
                        <Mail size={18} />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
