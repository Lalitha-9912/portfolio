'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { cn } from '@/lib/utils'

export default function ContactForm() {
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setStatus('sending')
        // Simulate sending
        setTimeout(() => setStatus('sent'), 2000)
    }

    if (status === 'sent') {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center p-12 text-center"
            >
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h3 className="text-2xl font-light text-black mb-2">Message Sent</h3>
                <p className="text-gray-500 font-light">I'll get back to you as soon as possible.</p>
                <button
                    onClick={() => setStatus('idle')}
                    className="mt-8 text-xs font-bold tracking-widest uppercase border-b border-black pb-1"
                >
                    Send Another
                </button>
            </motion.div>
        )
    }

    return (
        <div className="w-[90vw] max-w-[400px] md:max-w-[600px] p-6 md:p-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="text-4xl md:text-5xl font-light tracking-tighter text-black mb-8 md:mb-12">
                    Let's <span className="font-serif italic text-gray-600">connect.</span>
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                    <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-[0.2em] text-gray-600 block ml-1 font-bold">Name</label>
                        <input
                            required
                            type="text"
                            className="w-full bg-transparent border-b border-gray-300 py-3 px-1 text-black placeholder:text-gray-400 focus:outline-none focus:border-black transition-colors font-light"
                            placeholder="John Doe"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-[0.2em] text-gray-600 block ml-1 font-bold">Email</label>
                        <input
                            required
                            type="email"
                            className="w-full bg-transparent border-b border-gray-300 py-3 px-1 text-black placeholder:text-gray-400 focus:outline-none focus:border-black transition-colors font-light"
                            placeholder="john@example.com"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-[0.2em] text-gray-600 block ml-1 font-bold">Message</label>
                        <textarea
                            required
                            rows={4}
                            className="w-full bg-transparent border-b border-gray-300 py-3 px-1 text-black placeholder:text-gray-400 focus:outline-none focus:border-black transition-colors font-light resize-none"
                            placeholder="Tell me about your project..."
                        />
                    </div>

                    <div className="pt-8 flex justify-end">
                        <button
                            type="submit"
                            disabled={status === 'sending'}
                            className={cn(
                                "group relative px-12 py-4 bg-black text-white rounded-full text-sm font-medium transition-all duration-500 overflow-hidden",
                                status === 'sending' ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-800"
                            )}
                        >
                            <span className={cn("relative z-10", status === 'sending' && "opacity-0")}>
                                {status === 'sending' ? 'Sending...' : 'Send Message'}
                            </span>
                            {status === 'sending' && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                </div>
                            )}
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    )
}
