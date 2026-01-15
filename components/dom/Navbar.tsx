'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLenis } from 'lenis/react'

export default function Navbar() {
    const pathname = usePathname()
    const lenis = useLenis()
    const isProjectsPage = pathname === '/projects'

    const links = [
        { label: 'Home', href: '/' },
        { label: 'Skills', href: '#skills' },
        { label: 'Neuralyn', href: 'https://neuralyn.health' },
        // { label: 'Works', href: '#works' }, // Commented out until sections exist
    ]

    return (
        <nav className={`fixed top-0 left-0 w-full px-6 md:px-8 py-6 md:py-8 flex justify-between items-center z-50 pointer-events-none transition-colors duration-300 ${isProjectsPage ? 'text-white/50' : 'text-gray-500'}`}>

            {/* Logo Area - Top Left */}
            <Link href="/" className="pointer-events-auto">
                <span className={`font-bold text-2xl tracking-tighter transition-colors duration-300 ${isProjectsPage ? 'text-white' : 'text-black'}`}>LV.</span>
            </Link>

            {/* Right Navigation */}
            <div className="flex items-center gap-8 pointer-events-auto">
                {links.map((link) => (
                    <Link
                        key={link.label}
                        href={link.href}
                        onClick={(e) => {
                            if (link.href.startsWith('#')) {
                                if (pathname === '/') {
                                    e.preventDefault()
                                    lenis?.scrollTo(link.href, { offset: -100 })
                                }
                            }
                        }}
                        className="text-sm font-medium hover:text-black transition-colors"
                    >
                        {link.label}
                    </Link>
                ))}

                <Link
                    href="/contact"
                    className="px-6 py-2 bg-black text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors pointer-events-auto"
                >
                    Contact
                </Link>
            </div>

        </nav>
    )
}
