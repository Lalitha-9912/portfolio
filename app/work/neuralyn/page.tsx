'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function NeuralynCaseStudy() {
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
                        Co-Founder & COO
                    </span>
                    <h1 className="text-5xl md:text-8xl font-normal leading-[1.1] mb-12 max-w-5xl">
                        Building intelligent healthcare systems where <span className="font-serif italic text-gray-600">trust</span>, precision, and <span className="font-serif italic text-gray-600">human impact</span> matter.
                    </h1>
                </motion.div>
            </section>

            {/* Editorial Content Layout */}
            <div className="px-8 md:px-24 max-w-5xl mx-auto pb-32 space-y-48">

                {/* 1. The Problem */}
                <section>
                    <h2 className="text-xs font-medium tracking-[0.2em] text-gray-400 uppercase mb-8">01 The Problem</h2>
                    <p className="text-2xl md:text-4xl font-light leading-relaxed text-gray-800">
                        Healthcare is reactive, not predictive. Post-operative care relies on lagging indicators, meaning complications are often caught only after they escalate. In high-stakes environments, the gap between data generation and clinical decision-making can be the difference between recovery and readmission.
                    </p>
                </section>

                {/* 2. The Vision */}
                <section className="grid md:grid-cols-2 gap-16 items-start">
                    <div>
                        <h2 className="text-xs font-medium tracking-[0.2em] text-gray-400 uppercase mb-8">02 The Vision</h2>
                        <p className="text-xl font-light leading-relaxed text-gray-600">
                            We set out to build Neuralyn not just as an algorithm, but as a safety layer for clinical teams. Our goal was to close the loop—transforming raw physiological signals into real-time, actionable foresight.
                        </p>
                    </div>
                    <div className="pt-12 md:pt-0">
                        <div className="bg-white p-8 md:p-12 shadow-sm border border-gray-100">
                            <h3 className="text-2xl font-normal mb-4">Core Principles</h3>
                            <ul className="space-y-4 text-gray-500 font-light">
                                <li className="border-l border-gray-200 pl-4">Trust over Black Boxes</li>
                                <li className="border-l border-gray-200 pl-4">Precision at Scale</li>
                                <li className="border-l border-gray-200 pl-4">Seamless Clinical Integration</li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* 3. The System (Visual/Abstract) */}
                <section>
                    <h2 className="text-xs font-medium tracking-[0.2em] text-gray-400 uppercase mb-8">03 The System</h2>
                    <div className="w-full bg-gray-200 rounded-sm overflow-hidden relative">
                        <img
                            src="/NIP.png"
                            alt="Neuralyn Intelligence Pipeline"
                            className="w-full h-auto object-cover"
                        />
                    </div>
                    <div className="mt-8 grid md:grid-cols-3 gap-8">
                        <div>
                            <h4 className="text-lg font-medium mb-2">Signal Ingestion</h4>
                            <p className="text-sm text-gray-500 leading-relaxed">High-fidelity data capture from diverse clinical monitoring endpoints.</p>
                        </div>
                        <div>
                            <h4 className="text-lg font-medium mb-2">Predictive Core</h4>
                            <p className="text-sm text-gray-500 leading-relaxed">Ensemble models detecting subtle deviations before thresholds are breached.</p>
                        </div>
                        <div>
                            <h4 className="text-lg font-medium mb-2">Clinical Delivery</h4>
                            <p className="text-sm text-gray-500 leading-relaxed">Context-aware alerts that integrate directly into provider workflows.</p>
                        </div>
                    </div>
                </section>

                {/* 4. Leadership & Execution */}
                <section>
                    <h2 className="text-xs font-medium tracking-[0.2em] text-gray-400 uppercase mb-8">04 Execution</h2>
                    <div className="space-y-8 max-w-3xl">
                        <p className="text-xl md:text-2xl font-light leading-relaxed text-gray-700">
                            As COO and Co-Founder, my role extends beyond code. It is about orchestrating the collision of AI strategy, product development, and operational reality.
                        </p>
                        <p className="text-lg font-light leading-relaxed text-gray-500">
                            I lead the execution of our roadmap, ensuring that our technical ambition never outpaces our clinical responsibility. This involves bridging cross-functional teams—translating data science breakthroughs into robust, deployable product features while navigating the complex regulatory landscape of healthtech.
                        </p>
                    </div>
                </section>

                {/* 5. Impact */}
                <section className="border-t border-gray-300 pt-16">
                    <h2 className="text-xs font-medium tracking-[0.2em] text-gray-400 uppercase mb-12">05 Impact</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div>
                            <span className="block text-6xl md:text-8xl font-thin text-gray-300 mb-4">0 -&gt; 1</span>
                            <p className="text-lg font-medium">Concept to Deployment</p>
                            <p className="text-gray-500 mt-2 font-light">Led the platform from initial research architecture to a production-ready clinical support system.</p>
                        </div>
                        <div>
                            <span className="block text-6xl md:text-8xl font-thin text-gray-300 mb-4">100%</span>
                            <p className="text-lg font-medium">Focus on Trust</p>
                            <p className="text-gray-500 mt-2 font-light">Established XAI (Explainable AI) protocols as a non-negotiable standard for all model outputs.</p>
                        </div>
                    </div>
                </section>

                {/* 6. Takeaway */}
                <section className="py-32 flex flex-col items-center text-center">
                    <p className="text-3xl md:text-5xl font-serif italic text-gray-800 max-w-4xl leading-tight mb-8">
                        “Healthcare AI succeeds only when intelligence earns <span className="text-black not-italic font-normal">trust</span>.”
                    </p>
                    <Link href="/" className="text-xs uppercase tracking-widest border-b border-gray-300 pb-1 hover:border-black transition-colors">
                        Return Home
                    </Link>
                </section>

            </div>
        </main>
    )
}
