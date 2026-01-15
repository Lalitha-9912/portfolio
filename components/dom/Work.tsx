'use client'

import { motion, Variants } from 'framer-motion'

export default function Work() {
    const container: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.3 },
        },
    }

    const item: Variants = {
        hidden: { opacity: 0, x: 20, filter: 'blur(5px)' },
        visible: {
            opacity: 1,
            x: 0,
            filter: 'blur(0px)',
            transition: { duration: 0.8, ease: "easeOut" }
        },
    }

    const projects = [
        {
            title: "Neuralyn",
            role: "Co-Founder & COO",
            desc: "AI-driven predictive surveillance for post-operative care.",
            link: "/work/neuralyn" // Internal route
        },
        {
            title: "Ethical Hacking",
            role: "Instructor & Mentor",
            desc: "Trained 4,600+ learners in cybersecurity & systems thinking.",
            link: "/work/ethical-hacking"
        },
        {
            title: "Medical AI Systems",
            role: "Architect",
            desc: "Designed scalable pipelines for clinical ML deployment.",
            link: "/work/medical-ai"
        }
    ]

    return (
        <section className="min-h-screen flex flex-col justify-center items-end px-8 md:px-24 relative z-10 pointer-events-none py-32">

            {/* Narrative Bridge - Visual connection between Intelligence (Bubble) and Outcomes (Text) */}
            <motion.div
                className="absolute left-[15%] md:left-[25%] top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
            >
                {/* 1. Narrative Micro-Copy */}
                <div className="w-[200px] border-l border-gray-300/30 pl-6 py-2">
                    <p className="text-xs font-serif italic text-gray-400 leading-relaxed">
                        Building AI systems<br />
                        where trust, precision,<br />
                        and human impact matter.
                    </p>
                </div>

                {/* 2. Vertical System Line */}
                <div className="h-32 w-px bg-gradient-to-b from-gray-300/0 via-gray-300/40 to-gray-300/0 ml-[1px]" />

                {/* Small Label */}
                <div className="pl-6">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-gray-300/60 block">Signal → Action</span>
                </div>
            </motion.div>

            <div className="max-w-3xl text-right">
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <motion.h2 variants={item} className="text-sm font-medium tracking-[0.2em] uppercase text-gray-500 mb-12">
                        Selected Works
                    </motion.h2>

                    <div className="space-y-16">
                        {projects.map((project, index) => (
                            <motion.div key={index} variants={item} className="group pointer-events-auto cursor-pointer">
                                <a href={project.link} className="block">
                                    <h3 className="text-4xl md:text-6xl font-light text-black mb-2 transition-colors group-hover:text-gray-600">
                                        {project.title}
                                    </h3>
                                    <div className="flex flex-col items-end gap-1">
                                        <span className="text-lg font-medium text-gray-800">{project.role}</span>
                                        <p className="text-gray-500 font-light">{project.desc}</p>
                                    </div>
                                    <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity text-sm tracking-widest uppercase border-b border-black inline-block text-black">
                                        Read Case Study
                                    </div>
                                </a>
                            </motion.div>
                        ))}
                    </div>

                </motion.div>
            </div>
        </section>
    )
}
