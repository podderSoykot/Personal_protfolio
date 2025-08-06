"use client" // Mark as client component to use motion

import { motion } from "framer-motion" // Import motion

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }} // Start slightly below and invisible
      animate={{ opacity: 1, y: 0 }} // Animate to visible and correct position
      transition={{ duration: 0.5, delay: 0.2 }} // Smooth transition with a slight delay
      className="w-full py-6 bg-gray-900 text-gray-300 text-center text-sm"
    >
      <div className="container px-4 md:px-6 mx-auto">
        <p>&copy; {new Date().getFullYear()} Soykot Podder. All rights reserved.</p>
      </div>
    </motion.footer>
  )
}
