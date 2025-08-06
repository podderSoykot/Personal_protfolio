"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"

export default function HeroSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white flex items-center justify-center min-h-[600px] overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: 'url("/placeholder.svg?height=500&width=500")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(2px)",
        }}
      />
      <div className="container px-4 md:px-6 flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-4">
          <motion.h1
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 drop-shadow-lg"
          >
            Soykot Podder
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-xl sm:text-2xl text-gray-200 max-w-2xl leading-relaxed"
          >
            Machine Learning Engineer | Passionate about building intelligent systems and leveraging data to solve
            complex problems.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 mt-6"
          >
            <Button
              asChild
              className="px-8 py-3 text-lg bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-xl transition-all"
            >
              <Link href="/projects">View Projects</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="px-8 py-3 text-lg border-gray-400 text-gray-200 hover:bg-gray-700 hover:text-white bg-transparent shadow-lg hover:shadow-xl transition-all"
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          whileHover={{ scale: 1.05, rotate: 2 }}
          className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-purple-600 shadow-2xl mt-8 lg:mt-0 flex-shrink-0"
        >
          <Image
            src="/images/profile.png" // Updated to use your actual profile image
            alt="Profile Picture"
            layout="fill"
            objectFit="cover"
            className="rounded-full"
          />
        </motion.div>
      </div>
    </motion.section>
  )
}
