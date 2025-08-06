"use client" // Mark as client component to use motion

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion" // Import motion

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }} // Start slightly above and invisible
      animate={{ opacity: 1, y: 0 }} // Animate to visible and correct position
      transition={{ duration: 0.5, delay: 0.1 }} // Smooth transition with a slight delay
      className="sticky top-0 z-50 w-full bg-gray-900 text-white shadow-md"
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="text-2xl font-bold text-purple-400 hover:text-purple-300 transition-colors">
          Soykot Podder
        </Link>
        <nav className="hidden md:flex items-center space-x-6">
          <Link href="/" className="text-lg font-medium hover:text-purple-400 transition-colors">
            Home
          </Link>
          <Link href="/#about" className="text-lg font-medium hover:text-purple-400 transition-colors">
            About
          </Link>
          <Link href="/#experience" className="text-lg font-medium hover:text-purple-400 transition-colors">
            Experience
          </Link>
          <Link href="/#education" className="text-lg font-medium hover:text-purple-400 transition-colors">
            Education
          </Link>
          <Link href="/#skills" className="text-lg font-medium hover:text-purple-400 transition-colors">
            Skills
          </Link>
          <Link href="/#databases" className="text-lg font-medium hover:text-purple-400 transition-colors">
            Databases
          </Link>
          <Link href="/projects" className="text-lg font-medium hover:text-purple-400 transition-colors">
            Projects
          </Link>
          <Button asChild variant="ghost" className="text-lg font-medium hover:bg-gray-800 hover:text-purple-400">
            <Link href="/contact">Contact</Link>
          </Button>
        </nav>
        {/* Mobile navigation can be added here if needed */}
      </div>
    </motion.header>
  )
}
