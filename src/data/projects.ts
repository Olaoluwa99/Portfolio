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
    techStack?: string[];
    impact?: { title: string; desc: string }[];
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
        videoUrl: null,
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
                role: "Android Developer",
                description: "Spearheaded the complete migration of the codebase from Java/XML to Kotlin and Jetpack Compose, significantly reducing technical debt and improving UI rendering performance. Engineered a robust multi-currency withdrawal system supporting USDT and cross-border transactions across various African nations. Optimized data handling for a user base of 1M+, implementing advanced pagination on the Home Screen which reduces data load latency.",
                images: [gc1, gc2, gc3, gc4],
                playStoreUrl: "https://play.google.com/store/apps/details?id=com.yihua.giftcard",
                techStack: ["Kotlin", "Jetpack Compose", "Java Migration"],
                impact: [
                    { title: "Migration", desc: "Complete migration from Java/XML to Kotlin/Compose." },
                    { title: "1M+ Users", desc: "Optimized performance for a massive user base." },
                    { title: "Trading", desc: "Developed custom interactive charting components." }
                ]
            },
            {
                title: "RegiftMe",
                role: "Android Developer (Greenfield)",
                description: "Architected and developed the application from scratch using modern Clean Architecture principles, ensuring scalability from Day 1. Managed the complete deployment pipeline and handled all compliance requirements. Implemented a unified authentication system combining Biometric security with federated Social Login. Designed a 'Lucky Draw' gamification module to drive engagement.",
                images: [rg1, rg2, rg3],
                playStoreUrl: "https://play.google.com/store/apps/details?id=com.regiftme.app",
                techStack: ["Kotlin", "Jetpack Compose", "Clean Architecture"],
                impact: [
                    { title: "Greenfield", desc: "Built from scratch to production launch." },
                    { title: "Security", desc: "Biometric & Federated Auth implementation." },
                    { title: "Engagement", desc: "Gamification module drove user retention." }
                ]

            },
            {
                title: "ValueSwap",
                role: "Android Developer",
                description: "Designed and implemented a comprehensive Rewards Wallet, creating a new value stream for users. Executed a strategic design revamp across core feature modules, enhancing visual consistency and UX. Collaborated closely with backend engineers in a remote agile environment.",
                images: [vs1, vs2, vs3],
                playStoreUrl: "https://play.google.com/store/apps/details?id=com.valueswap.app",
                techStack: ["Kotlin", "XML/Compose", "Flow"],
                impact: [
                    { title: "Rewards", desc: "New Rewards Wallet system." },
                    { title: "Revamp", desc: "Strategic design overhaul." },
                    { title: "Collaboration", desc: "Remote agile team integration." }
                ]
            }
        ]
    },
    {
        id: "siteboard",
        title: "SiteBoard",
        tagline: "Construction Site Reporting & Management",
        category: "Flutter (Cross-Platform)",
        videoUrl: null,
        githubUrl: "https://github.com/Olaoluwa99/site_board",
        playStoreUrl: null,
        techStack: ["Flutter", "BLoC", "Offline-First", "Hive DB", "fpdart"],
        description: "Built a mobile-first solution for small to medium-sized construction firms to manage daily logs, assign tasks, and track site progress. Improved communication between on-site and remote supervisors and reduced reporting overhead by 60%. Features inventory tracking for site items.",
        impact: [
            { title: "Efficiency", desc: "Reduced reporting overhead by significantly." },
            { title: "Inventory", desc: "Digital tracking of all site items and quantities." },
            { title: "Communication", desc: "Bridged gap between on-site and remote teams." }
        ],
        images: [sb1, sb2, sb3, sb4]
    },
    {
        id: "tailor",
        title: "TailoR Ai",
        tagline: "ATS-Ready Resume Generator",
        category: "Android Utility & Python Automation",
        videoUrl: null,
        githubUrl: null,
        playStoreUrl: "https://play.google.com/store/apps/details?id=com.easit.tailor",
        techStack: ["Android", "Python", "Telegram Bot", "SOLID", "Cloud DB"],
        description: "Developed and maintained TailoR AI, an ATS-ready resume and cover letter generator app with over 1,000 downloads within 8 months. Engineered a custom Telegram bot using Python to automate job parsing and formatting, resulting in a 70% reduction in manual content updates.",
        impact: [
            { title: "Adoption", desc: "Over 1,000 downloads in 8 months." },
            { title: "Automation", desc: "Telegram bot reduced manual updates by 70%." },
            { title: "Quality", desc: "Applied SOLID principles, reducing onboarding time by 50%." }
        ],
        images: [tr1, tr2, tr3, tr4]
    }
];
