import React from 'react';
import type { ReactNode } from 'react';

interface DeviceFrameProps {
    children?: ReactNode;
    src?: string;
    alt?: string;
}

const DeviceFrame: React.FC<DeviceFrameProps> = ({ children, src, alt }) => {
    return (
        <div className="relative mx-auto border-slate-800 bg-slate-800 border-[8px] rounded-[2rem] h-[500px] w-[280px] shadow-2xl overflow-hidden">
            <div className="h-[32px] w-[3px] bg-slate-800 absolute -left-[10px] top-[72px] rounded-l-lg"></div>
            <div className="h-[46px] w-[3px] bg-slate-800 absolute -left-[10px] top-[124px] rounded-l-lg"></div>
            <div className="h-[46px] w-[3px] bg-slate-800 absolute -left-[10px] top-[178px] rounded-l-lg"></div>
            <div className="h-[64px] w-[3px] bg-slate-800 absolute -right-[10px] top-[142px] rounded-r-lg"></div>
            <div className="rounded-[1.5rem] overflow-hidden w-full h-full bg-slate-100 dark:bg-slate-800 relative">
                {src ? (
                    <img src={src} alt={alt} className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-300">
                        {children || <span>Screen Content</span>}
                    </div>
                )}
            </div>
        </div>
    );
};

export default DeviceFrame;
