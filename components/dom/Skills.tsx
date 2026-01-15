'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const skillPillars = [
    {
        title: "INTELLIGENT SYSTEMS",
        skills: "Machine Learning · Predictive Modeling · NLP · Ensemble Methods"
    },
    {
        title: "HEALTHCARE AI",
        skills: "Clinical ML · Responsible AI · Model Evaluation · Deployment Readiness"
    },
    {
        title: "ENGINEERING & CLOUD",
        skills: "Python · APIs · Scalable Pipelines · Google Cloud (Vertex AI / AutoML)"
    },
    {
        title: "SECURITY & SYSTEMS THINKING",
        skills: "Ethical Hacking · Threat Modeling · Risk Analysis"
    },
    {
        title: "LEADERSHIP & EXECUTION",
        skills: "Product Strategy · Cross-functional Leadership · Operations"
    }
]

export default function Skills() {
    return (
        <section id="skills" className="min-h-screen py-32 md:py-48 px-8 md:px-24 flex flex-col justify-center relative z-10 pointer-events-none">
            <div className="max-w-6xl w-full mx-auto">
                <div className="space-y-12 md:space-y-20">
                    {skillPillars.map((pillar, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{
                                duration: 1.2,
                                delay: index * 0.1,
                                ease: [0.22, 1, 0.36, 1]
                            }}
                            className="group pointer-events-auto cursor-default flex flex-col"
                        >
                            {index === 0 && (
                                <div className="w-fit flex flex-col items-center mb-4">
                                    <h2 className="text-[10px] md:text-xs font-medium tracking-[0.4em] uppercase text-gray-400 py-1">
                                        Core Pillars of Mastery
                                    </h2>
                                </div>
                            )}

                            <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-8">
                                <h3 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tighter text-black leading-none group-hover:text-gray-600 transition-all duration-500">
                                    {pillar.title.split(' ').map((word, i) => (
                                        <span key={i} className={cn(i % 2 !== 0 && "font-serif italic ml-2")}>
                                            {word}{' '}
                                        </span>
                                    ))}
                                </h3>
                            </div>

                            <motion.p
                                className="mt-4 text-sm md:text-lg text-gray-700 tracking-[0.05em] font-normal leading-relaxed max-w-4xl"
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                            >
                                {pillar.skills}
                            </motion.p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
