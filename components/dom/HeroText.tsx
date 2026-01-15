'use client'

import { motion, Variants } from 'framer-motion'
import { cn } from '@/lib/utils'

export default function HeroText() {
    const words = ["Lalitha", "Velagapudi"]
    const title = "AI/ML Engineer · HealthTech Founder · COO @ Neuralyn"

    const container: Variants = {
        hidden: { opacity: 0 },
        visible: (i: number = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: 0.5 * i },
        }),
    }

    const child: Variants = {
        visible: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
                duration: 1.5 // Slow, cinematic
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
            filter: 'blur(10px)', // Cinematic blur in
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
    }

    return (
        <section className="h-screen w-full flex flex-col justify-center items-center px-4 pointer-events-none relative z-10">

            {/* Name */}
            <motion.div
                className="flex relative z-20 pb-4 md:pb-8"
                variants={container}
                initial="hidden"
                animate="visible"
            >
                {words.map((word, index) => (
                    <div key={index} className="relative">
                        <motion.h1
                            variants={child}
                            className="text-5xl md:text-8xl lg:text-[10rem] font-medium tracking-tighter mr-2 md:mr-4 last:mr-0 text-black leading-[0.9]"
                        >
                            {word}
                        </motion.h1>

                        {index === 1 && (
                            <motion.div
                                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                                transition={{
                                    delay: 2.2,
                                    duration: 2.5, // Slower, more deliberate writing
                                    ease: "easeInOut"
                                }}
                                className="absolute -bottom-6 md:-bottom-8 right-0 text-xl md:text-2xl lg:text-4xl font-signature text-black/40 rotate-0 pointer-events-none select-none whitespace-nowrap"
                                style={{ fontFamily: 'var(--font-signature), cursive' }}
                            >
                                Lalitha.V
                            </motion.div>
                        )}
                    </div>
                ))}
            </motion.div>

            {/* Subtitle / Role */}
            <motion.div
                className="mt-12 overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 1.5, ease: "easeOut" }}
            >
                <p className="text-sm md:text-base text-gray-600 font-normal tracking-[0.2em] uppercase text-center mt-6">
                    {title.split("").map((char, index) => (
                        <span key={index} className="inline-block hover:text-black transition-opacity duration-300">
                            {char === " " ? "\u00A0" : char}
                        </span>
                    ))}
                </p>
            </motion.div>

        </section>
    )
}
