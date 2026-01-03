import gc1 from '../assets/giftcard8/giftcard8/gc81.jpg';
import gc2 from '../assets/giftcard8/giftcard8/gc82.jpg';
import gc3 from '../assets/giftcard8/giftcard8/gc83.jpg';
import gc4 from '../assets/giftcard8/giftcard8/gc84.jpg';

import rg1 from '../assets/giftcard8/regiftme/rg1.jpg';
import rg2 from '../assets/giftcard8/regiftme/rg2.jpg';
import rg3 from '../assets/giftcard8/regiftme/rg3.jpg';

import vs1 from '../assets/giftcard8/valueswap/vs1.jpg';
import vs2 from '../assets/giftcard8/valueswap/vs2.jpg';
import vs3 from '../assets/giftcard8/valueswap/vs3.jpg';

import sb1 from '../assets/siteboard/sb1.jpg';
import sb2 from '../assets/siteboard/sb2.jpg';
import sb3 from '../assets/siteboard/sb3.jpg';
import sb4 from '../assets/siteboard/sb4.jpg';

import tr1 from '../assets/tailor/tr1.png';
import tr2 from '../assets/tailor/tr2.png';
import tr3 from '../assets/tailor/tr3.png';
import tr4 from '../assets/tailor/tr4.png';

export interface ProjectSection {
    title: string;
    role: string;
    description: string;
    images: string[];
    playStoreUrl?: string | null;
}

export interface Project {
    id: string;
    title: string;
    tagline: string;
    category: string;
    videoUrl: string | null;
    githubUrl: string | null;
    playStoreUrl: string | null;
    techStack: string[];
    description: string;
    impact: { title: string; desc: string }[];
    images: string[];
    sections?: ProjectSection[];
}

export const projects: Project[] = [
    {
        id: "giftcard8-ecosystem",
        title: "Giftcard8 Ecosystem",
        tagline: "Fintech Platform Ecosystem Serving 1M+ Users",
        category: "Android Environment",
        videoUrl: "https://www.youtube.com/embed/yaxU7WVCNHg",
        githubUrl: "https://github.com/Olaoluwa99",
        playStoreUrl: null, // Subsections have their own
        techStack: ["Kotlin", "Jetpack Compose", "Modular Arch", "Biometrics", "Dagger-Hilt"],
        description: "A comprehensive suite of fintech applications including a digital asset exchange, a greenfield e-commerce app, and a utility token swapper.",
        impact: [
            { title: "Scale", desc: "Optimized the legacy codebase to serve over 1 million global users." },
            { title: "Performance", desc: "Achieved a 30% reduction in app launch times via modular architecture." }
        ],
        // Main images could be a mix or just GC8
        images: [gc1, gc2, gc3, gc4],
        sections: [
            {
                title: "Giftcard8",
                role: "Redesigning with Compose",
                description: "Led the complete redesign and migration of the legacy XML/Java codebase to a modern, modular Jetpack Compose architecture. This modernization significantly improved developer velocity and UI consistency.",
                images: [gc1, gc2, gc3, gc4],
                playStoreUrl: "https://play.google.com/store/apps/details?id=com.yihua.giftcard"
            },
            {
                title: "RegiftMe",
                role: "From Scratch to Deployment",
                description: "Engineered this e-commerce application entirely from concept to production (10k+ users). Established the Clean Architecture + MVVM standards that became the blueprint for the entire engineering team.",
                images: [rg1, rg2, rg3],
                playStoreUrl: "https://play.google.com/store/apps/details?id=com.regiftme.app"

            },
            {
                title: "ValueSwap",
                role: "Feature Integration & Bug Fixes",
                description: "Focused on stabilizing the application by resolving critical memory leaks (achieving 99.9% crash-free sessions) and implementing complex new features like real-time crypto charting.",
                images: [vs1, vs2, vs3],
                playStoreUrl: "https://play.google.com/store/apps/details?id=com.valueswap.app"
            }
        ]
    },
    {
        id: "siteboard",
        title: "SiteBoard",
        tagline: "Intelligent Site Monitoring & AI Analytics",
        category: "Flutter (Cross-Platform)",
        videoUrl: "https://www.youtube.com/embed/M2vM3ZNrotU",
        githubUrl: "https://github.com/Olaoluwa99/site_board",
        playStoreUrl: null,
        techStack: ["Flutter", "BLoC", "Generative AI", "Hive DB", "fpdart", "Offline-First"],
        description: "An intelligent, offline-first mobile dashboard for construction site monitoring and reporting.",
        impact: [
            { title: "Offline-First", desc: "Solves connectivity issues in remote areas using a 'local-first' sync engine (Hive DB)." },
            { title: "AI Integration", desc: "Leverages Generative AI to convert raw site logs into executive daily summaries." },
            { title: "Architecture", desc: "Built with BLoC and Clean Architecture for maintainability." }
        ],
        images: [sb1, sb2, sb3, sb4]
    },
    {
        id: "tailor",
        title: "TailoR Ai",
        tagline: "ATS Resume Expert",
        category: "Android Utility",
        videoUrl: "https://www.youtube.com/embed/uaI4JRwX3zo",
        githubUrl: null,
        playStoreUrl: "https://play.google.com/store/apps/details?id=com.easit.tailor",
        techStack: ["Android", "XML", "PDF Generation", "OpenPDF", "File System"],
        description: "An advanced resume builder designed to generate ATS-compliant PDF documents dynamically.",
        impact: [
            { title: "User Value", desc: "Helps users bypass automated resume filters with pixel-perfect formatting." },
            { title: "PDF Engine", desc: "Built a custom PDF generation engine using Kotlin and OpenPDF." }
        ],
        images: [tr1, tr2, tr3, tr4]
    }
];
