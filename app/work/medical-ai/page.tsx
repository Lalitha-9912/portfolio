'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function MedicalAICaseStudy() {
    return (
        <main className="bg-[#F5F5F5] min-h-screen w-full text-black selection:bg-gray-200">
            {/* Nav */}
            <nav className="fixed top-32 left-0 w-full px-8 z-50 text-gray-500">
                <Link href="/" className="inline-flex items-center gap-2 hover:text-black transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="19" y1="12" x2="5" y2="12"></line>
                        <polyline points="12 19 5 12 12 5"></polyline>
                    </svg>
                    <span className="uppercase tracking-widest text-xs">Back to Portfolio</span>
                </Link>
            </nav>

            {/* Hero Section */}
            <section className="h-screen flex flex-col justify-center px-8 md:px-24 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                >
                    <span className="text-sm font-medium tracking-[0.2em] text-gray-500 uppercase mb-6 block">
                        Architect
                    </span>
                    <h1 className="text-5xl md:text-8xl font-normal leading-[1.1] mb-12 max-w-5xl">
                        Medical AI must be engineered for <span className="font-serif italic text-gray-600">reality</span>, not <span className="font-serif italic text-gray-600">prototypes</span>.
                    </h1>
                </motion.div>
            </section>

            {/* Editorial Content Layout */}
            <div className="px-8 md:px-24 max-w-5xl mx-auto pb-32 space-y-48">

                {/* 1. Context */}
                <section>
                    <h2 className="text-xs font-medium tracking-[0.2em] text-gray-400 uppercase mb-8">01 The Context</h2>
                    <p className="text-2xl md:text-4xl font-light leading-relaxed text-gray-800">
                        Training models is easy. Deploying them in dynamic, regulated clinical environments is infinitely harder. The real challenge lies not in the algorithm, but in data quality, accountability, and the seamless integration of prediction into practice.
                    </p>
                </section>

                {/* 2. System Design */}
                <section className="grid md:grid-cols-2 gap-16 items-start">
                    <div>
                        <h2 className="text-xs font-medium tracking-[0.2em] text-gray-400 uppercase mb-8">02 System Design</h2>
                        <p className="text-xl font-light leading-relaxed text-gray-600">
                            We architected pipelines that treat AI models as ephemeral components within a robust, long-lived infrastructure. This 'Cloud-Native' approach allows for rapid iteration without breaking clinical SLAs.
                        </p>
                    </div>
                    <div className="pt-12 md:pt-0">
                        <div className="bg-white p-8 md:p-12 shadow-sm border border-gray-100">
                            <h3 className="text-2xl font-normal mb-4">Architecture</h3>
                            <ul className="space-y-4 text-gray-500 font-light">
                                <li className="border-l border-gray-200 pl-4">Scalable ML Pipelines</li>
                                <li className="border-l border-gray-200 pl-4">Model Selection Strategies</li>
                                <li className="border-l border-gray-200 pl-4">Continuous Monitoring</li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* 3. Responsible AI */}
                <section>
                    <h2 className="text-xs font-medium tracking-[0.2em] text-gray-400 uppercase mb-8">03 Responsible AI</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div>
                            <h4 className="text-lg font-medium mb-2">Accuracy</h4>
                            <p className="text-sm text-gray-500 leading-relaxed">Rigorous validation against diverse datasets to prevent bias.</p>
                        </div>
                        <div>
                            <h4 className="text-lg font-medium mb-2">Explainability</h4>
                            <p className="text-sm text-gray-500 leading-relaxed">Clinicians must understand 'why' a prediction was made.</p>
                        </div>
                        <div>
                            <h4 className="text-lg font-medium mb-2">Reliability</h4>
                            <p className="text-sm text-gray-500 leading-relaxed">Failsafes and fallbacks for when models face uncertainty.</p>
                        </div>
                    </div>
                </section>

                {/* 4. Philosophy */}
                <section>
                    <h2 className="text-xs font-medium tracking-[0.2em] text-gray-400 uppercase mb-8">04 Philosophy</h2>
                    <div className="space-y-8 max-w-3xl">
                        <p className="text-xl md:text-2xl font-light leading-relaxed text-gray-700">
                            AI is infrastructure, not magic.
                        </p>
                        <p className="text-lg font-light leading-relaxed text-gray-500">
                            I build systems with the long view in mind. It's not about the initial deployment excitement, but the relentless reliability required for day 1,000.
                        </p>
                    </div>
                </section>

                {/* 5. Takeaway */}
                <section className="py-32 flex flex-col items-center text-center">
                    <p className="text-3xl md:text-5xl font-serif italic text-gray-800 max-w-4xl leading-tight mb-8">
                        “We build for <span className="text-black not-italic font-normal">outcomes</span>, not just output.”
                    </p>
                    <Link href="/" className="text-xs uppercase tracking-widest border-b border-gray-300 pb-1 hover:border-black transition-colors">
                        Return Home
                    </Link>
                </section>

            </div>
        </main>
    )
}
