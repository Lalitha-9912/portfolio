'use client'

import { motion } from 'framer-motion'
import { usePathname } from 'next/navigation'

export default function ScrollIndicator() {
    const pathname = usePathname()
    const isContactPage = pathname === '/contact'

    if (isContactPage) return null

    return (
        <motion.div
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 mix-blend-difference"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
        >
            <div className="flex flex-col items-center gap-2">
                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400">Scroll Down</span>
                <motion.div
                    className="w-[1px] h-8 bg-gray-400"
                    animate={{ scaleY: [0, 1, 0], originY: 0 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>
        </motion.div>
    )
}
