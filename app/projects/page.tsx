"use client"

import Header from "@/components/header"
import ProjectsSection from "@/components/projects-section"
import Footer from "@/components/footer"
import ScrollToTopButton from "@/components/scroll-to-top-button"
import { motion } from "framer-motion"

export default function ProjectsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-transparent text-white">
      {" "}
      {/* Changed background to transparent and text to white */}
      <Header />
      <main className="flex-1 py-12 md:py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="container px-4 md:px-6 max-w-6xl mx-auto text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">My Projects</h1>{" "}
          {/* Changed text to white */}
          <p className="text-lg text-gray-200 max-w-2xl mx-auto mt-4">
            {" "}
            {/* Changed text to gray-200 */}A collection of my work, showcasing various machine learning, deep learning,
            and full-stack development projects.
          </p>
        </motion.div>
        <ProjectsSection /> {/* The actual projects content */}
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  )
}
