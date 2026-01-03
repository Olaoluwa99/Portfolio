import React from 'react';
import type { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

interface LayoutProps {
    children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen bg-slate-50 relative flex flex-col font-sans text-slate-900 selection:bg-blueprint-blue/20">
            {/* Background Grid Pattern */}
            <div className="fixed inset-0 z-0 bg-grid-pattern opacity-[0.4] pointer-events-none" />

            <Navbar />

            <main className="flex-grow z-10 pt-20">
                {children}
            </main>

            <Footer />
        </div>
    );
};

export default Layout;
