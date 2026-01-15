'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function EthicalHackingCaseStudy() {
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
                        Instructor & Mentor
                    </span>
                    <h1 className="text-5xl md:text-8xl font-normal leading-[1.1] mb-12 max-w-5xl">
                        Security isn’t a feature. <br />It’s a <span className="font-serif italic text-gray-600">mindset</span>.
                    </h1>
                </motion.div>
            </section>

            {/* Editorial Content Layout */}
            <div className="px-8 md:px-24 max-w-5xl mx-auto pb-32 space-y-48">

                {/* 1. Why Security Matters */}
                <section>
                    <h2 className="text-xs font-medium tracking-[0.2em] text-gray-400 uppercase mb-8">01 Why Security Matters</h2>
                    <p className="text-2xl md:text-4xl font-light leading-relaxed text-gray-800">
                        In an era where AI agents make autonomous decisions, security cannot be an afterthought. It must be a fundamental design principle. My work starts from the assumption that every system will be challenged, and resilience is built by anticipating those challenges before they happen.
                    </p>
                </section>

                {/* 2. The Platform */}
                <section className="grid md:grid-cols-2 gap-16 items-start">
                    <div>
                        <h2 className="text-xs font-medium tracking-[0.2em] text-gray-400 uppercase mb-8">02 The Platform</h2>
                        <p className="text-xl font-light leading-relaxed text-gray-600">
                            I took this philosophy to Udemy, one of the world's largest learning platforms, to democratize access to advanced security concepts. Teaching isn't just about explaining tools; it's about instilling a disciplined, adversarial way of thinking in the next generation of engineers.
                        </p>
                    </div>
                    <div className="pt-12 md:pt-0">
                        <div className="bg-white p-8 md:p-12 shadow-sm border border-gray-100">
                            <h3 className="text-2xl font-normal mb-4">Curriculum Focus</h3>
                            <ul className="space-y-4 text-gray-500 font-light">
                                <li className="border-l border-gray-200 pl-4">Defensive Systems Thinking</li>
                                <li className="border-l border-gray-200 pl-4">Vulnerability Assessment</li>
                                <li className="border-l border-gray-200 pl-4">Threat Modeling for AI</li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* 3. Impact at Scale */}
                <section className="border-t border-gray-300 pt-16">
                    <h2 className="text-xs font-medium tracking-[0.2em] text-gray-400 uppercase mb-12">03 Global Impact</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div>
                            <span className="block text-6xl md:text-8xl font-thin text-gray-300 mb-4">4,600+</span>
                            <p className="text-lg font-medium">Learners Trained</p>
                            <p className="text-gray-500 mt-2 font-light">Engineers, students, and professionals across the globe.</p>
                        </div>
                        <div>
                            <span className="block text-6xl md:text-8xl font-thin text-gray-300 mb-4">Global</span>
                            <p className="text-lg font-medium">Community Reach</p>
                            <p className="text-gray-500 mt-2 font-light">Creating a ripple effect of security-first engineering practices.</p>
                        </div>
                    </div>
                </section>

                {/* 4. How this shaped my work */}
                <section>
                    <h2 className="text-xs font-medium tracking-[0.2em] text-gray-400 uppercase mb-8">04 Retrospective</h2>
                    <div className="space-y-8 max-w-3xl">
                        <p className="text-xl md:text-2xl font-light leading-relaxed text-gray-700">
                            This experience sharpened my ability to think adversarially.
                        </p>
                        <p className="text-lg font-light leading-relaxed text-gray-500">
                            When designing AI platforms today, I don't just ask "Does it work?"—I ask "How could it break?". This adversarial mindset is critical for building robust healthcare systems where failure is not an option.
                        </p>
                    </div>
                </section>

                {/* 5. Takeaway */}
                <section className="py-32 flex flex-col items-center text-center">
                    <p className="text-3xl md:text-5xl font-serif italic text-gray-800 max-w-4xl leading-tight mb-8">
                        “We don't just build code. We build <span className="text-black not-italic font-normal">responsibility</span>.”
                    </p>
                    <Link href="/" className="text-xs uppercase tracking-widest border-b border-gray-300 pb-1 hover:border-black transition-colors">
                        Return Home
                    </Link>
                </section>

            </div>
        </main>
    )
}
