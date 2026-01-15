'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import dynamic from 'next/dynamic'

// Import the new Fluid Background
const FluidBackground = dynamic(() => import('@/components/canvas/scenes/FluidBackground'), { ssr: false })

export default function ProjectsPage() {
    const projects = [
        {
            title: "Live Language Translator",
            role: "Architect & Developer",
            stack: "Python, NLP Libraries, Real-Time Processing",
            desc: "This system interprets spoken or typed language in real time and delivers fluent, context-aware translations between languages. It demonstrates my ability to take advanced natural language processing techniques out of notebooks and into interactive applications. The project explores semantics, real-time inference, and linguistic variability in multilingual environments."
        },
        {
            title: "Voice Recognition & Vocal Note System",
            role: "Lead Engineer",
            stack: "Speech Recognition APIs, Python, JavaScript",
            desc: "A voice processing system that captures, processes, and interprets spoken input to generate meaningful structured output. This project blends audio signal processing with machine learning and showcases interactive user experience."
        },
        {
            title: "Machine Learning Demos",
            role: "ML Engineer",
            stack: "Python, ML Frameworks",
            desc: "Repositories exploring core machine learning systems for human-centric inference. Includes Voice-Recog (audio pattern recognition) and Face-Expression (computer vision for emotion detection). These form the building blocks for emotionally intelligent systems."
        },
        {
            title: "Multi-Disease Prediction",
            role: "Research-Driven Engineer",
            stack: "Jupyter Notebook, Python, Scikit-Learn / TensorFlow",
            desc: "A comprehensive notebook that benchmarks multiple machine learning models across health datasets to predict disease outcomes. This project represents hands-on experimentation with model selection, validation, and comparative performance analysis."
        },
        {
            title: "Interactive Web Projects",
            role: "Full-Stack Developer",
            stack: "JavaScript, HTML, Deployment",
            desc: "A collection of interactive front-end systems (Sign-lang, Heart-attack demo, Lalitha-IIT) demonstrating full-stack fluency, rapid prototyping, and deployment to the public web."
        }
    ]

    return (
        <main className="bg-black min-h-screen w-full text-white selection:bg-cyan-900 overflow-hidden">

            {/* Background Layer - Ethereal Fluid */}
            <div className="fixed inset-0 z-0">
                <FluidBackground />
            </div>

            {/* Nav - Force White Text Mode */}
            <nav className="fixed top-32 left-0 w-full px-8 z-50 text-white/50 pointer-events-none mix-blend-difference">
                <Link href="/" className="pointer-events-auto inline-flex items-center gap-2 hover:text-white transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="19" y1="12" x2="5" y2="12"></line>
                        <polyline points="12 19 5 12 12 5"></polyline>
                    </svg>
                    <span className="uppercase tracking-widest text-xs">Back to Portfolio</span>
                </Link>
            </nav>

            <div className="relative z-10 px-8 md:px-24 pt-48 pb-32 max-w-7xl mx-auto pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-sm font-bold tracking-[0.2em] uppercase text-gray-400 mb-24">
                        Project Highlights — Systems I’ve Built
                    </h1>
                </motion.div>

                <div className="space-y-32">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="group pointer-events-auto"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-baseline border-t border-white/20 pt-8 backdrop-blur-sm bg-black/20 p-4 rounded-sm hover:bg-white/5 transition-colors duration-500">
                                <div className="md:col-span-4">
                                    <h2 className="text-3xl md:text-4xl font-light mb-2 text-white group-hover:text-cyan-400 transition-colors drop-shadow-lg">{project.title}</h2>
                                    <span className="text-sm font-medium text-gray-400 block mb-1">{project.role}</span>
                                    <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">{project.stack}</span>
                                </div>
                                <div className="md:col-span-8">
                                    <p className="text-lg md:text-xl font-light leading-relaxed text-gray-300 max-w-3xl">
                                        {project.desc}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-32 border-t border-white/20 pt-16 text-center">
                    <p className="text-2xl font-serif italic text-gray-500">
                        “Building for connection, intelligence, and impact.”
                    </p>
                </div>
            </div>
        </main>
    )
}
