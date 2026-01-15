'use client'

import { motion, Variants } from 'framer-motion'
import { cn } from '@/lib/utils'

export default function About() {
    const container: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 },
        },
    }

    const item: Variants = {
        hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
        visible: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } // Premium ease
        },
    }

    return (
        <section className="min-h-screen flex flex-col justify-start px-8 md:px-24 relative z-10 pointer-events-none py-32 md:py-48">
            {/* Left aligned text, leaving right side for the Bubble */}
            <div className="max-w-3xl text-left">
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <motion.h2 variants={item} className="text-sm font-medium tracking-[0.2em] uppercase text-gray-500 mb-8">
                        About Me
                    </motion.h2>

                    <div className="flex flex-col md:flex-row gap-12 items-start mb-12">
                        <motion.h3 variants={item} className="text-3xl md:text-5xl font-normal leading-tight text-black text-balance flex-1">
                            I build <span className="font-serif italic text-gray-600">intelligent</span> AI systems for healthcare, driven by a belief that technology should <span className="font-serif italic text-gray-600">meaningfully</span> improve lives.
                        </motion.h3>

                        {/* Profile Image - Enlarged & Positioned Beside Text */}
                        <motion.div
                            variants={item}
                            className="relative w-full md:w-[300px] aspect-[4/5] flex-shrink-0 overflow-hidden rounded-sm grayscale hover:grayscale-0 transition-all duration-700 ease-out"
                        >
                            <img
                                src="/about.jpg"
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                    </div>

                    <div className="space-y-6 text-base md:text-lg text-gray-600 font-light leading-relaxed max-w-2xl">
                        <motion.p variants={item}>
                            My work lives at the intersection of AI/ML engineering, product execution, and healthcare innovation, where precision, trust, and real-world impact matter most.
                        </motion.p>
                        <motion.p variants={item}>
                            My journey into AI was shaped less by theory and more by systems - understanding how data becomes decisions, and how those decisions affect people. I focus on translating complex machine learning models into scalable, production-ready platforms that move beyond research and into deployment.
                        </motion.p>
                        <motion.p variants={item}>
                            As <strong>Co-Founder & COO at Neuralyn</strong>, I lead execution across AI strategy, product development, and operations. I care deeply about building AI that is explainable, secure, and designed for environments where accuracy is non-negotiable.
                        </motion.p>
                        <motion.p variants={item}>
                            Alongside this, I’ve trained over <strong>4,600 learners</strong> worldwide in Ethical Hacking - sharpening my ability to think adversarially and design technology that anticipates risk.
                        </motion.p>
                        <motion.p variants={item}>
                            In everything I build, I value clarity over complexity and impact over abstraction. I believe the future of healthcare AI belongs to systems that are thoughtful, human-centered, and engineered to earn trust.
                        </motion.p>
                    </div>

                    <div className="pt-8 pointer-events-auto">
                        <a href="/projects" className="group inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase border-b border-gray-300 pb-2 hover:border-black transition-colors">
                            View Execution Trace
                            <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
