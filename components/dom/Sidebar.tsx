'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
// Using inline SVGs to avoid dependency issues since react-icons is not installed.

// Using inline SVGs to avoid dependency issues if react-icons isn't installed.
const Icons = {
    LinkedIn: (props: any) => (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
    ),
    GitHub: (props: any) => (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
    ),
    Email: (props: any) => (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
            <path d="M0 3v18h24v-18h-24zm6.623 7.929l-4.623 5.712v-11.179l4.623 5.467zm-4.484-6.069h20.366l-9.841 10.743c-.458.5-1.152.546-1.559.049-2.887-3.411-6.176-7.391-8.966-10.792zm7.697 6.648l4.157 4.5 4.168-4.511 4.542 6.503h-17.581l4.714-6.492zm12.384-1.161l-4.576-4.967 4.576-4.997v9.964z" />
        </svg>
    ),
    Globe: (props: any) => (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="2" y1="12" x2="22" y2="12"></line>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        </svg>
    )
}

export default function Sidebar() {
    const links = [
        { label: 'LinkedIn', icon: Icons.LinkedIn, href: 'https://www.linkedin.com/in/lalithavelagapudi/' },
        { label: 'GitHub', icon: Icons.GitHub, href: 'https://github.com/Lalitha-9912' },
        { label: 'Neuralyn', icon: Icons.Globe, href: 'https://www.neuralyn.health/' },
        { label: 'Email', icon: Icons.Email, href: 'mailto:vlalitha0925@gmail.com' },
    ]

    return (
        <motion.aside
            className="fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 1 }}
        >
            {/* Vertical Line with Dots */}
            <div className="relative h-64 w-[1px] bg-black/80">
                <div className="absolute -top-1 -left-[2.5px] w-1.5 h-1.5 bg-black rounded-full" />
                <div className="absolute -bottom-1 -left-[2.5px] w-1.5 h-1.5 bg-black rounded-full" />
            </div>

            {/* Icons Stack */}
            <div className="flex flex-col gap-6 items-center">
                {links.map((link) => {
                    const Icon = link.icon
                    return (
                        <Link
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            className="text-gray-500 hover:text-black hover:scale-110 transition-all duration-300"
                            title={link.label}
                        >
                            <Icon className="w-5 h-5" />
                        </Link>
                    )
                })}
            </div>
        </motion.aside>
    )
}
