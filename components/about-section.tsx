"use client"

import { motion } from "framer-motion"
// Removed Image import as it's no longer needed

export default function AboutSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      id="about"
      className="w-full py-12 md:py-24 lg:py-32 bg-transparent"
    >
      <div className="container px-4 md:px-6 max-w-4xl mx-auto">
        <div className="flex flex-col items-center text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">About Me</h2>
          <p className="text-lg text-gray-200 leading-relaxed">
            As a Machine Learning Engineer with over 4 years of hands-on experience, I specialize in building
            intelligent, high-performance AI systems — from core algorithm design to scalable deployment.
          </p>
          <p className="text-lg text-gray-200 leading-relaxed">
            My expertise spans a wide range of domains, including traditional machine learning, deep learning, and large
            language model fine-tuning. I’m proficient in Python, C, and C++, and have deep experience with leading
            ML/DL frameworks such as PyTorch, Keras, scikit-learn, and pandas. I also develop full-stack AI applications
            using modern web frameworks like FastAPI and Django.
          </p>
          <p className="text-lg text-gray-200 leading-relaxed">
            In addition, I’ve worked with AI hardware accelerators like Memryx, allowing me to fine-tune and optimize
            models for real-time and resource-constrained environments.
          </p>
          <p className="text-lg text-gray-200 leading-relaxed">
            Driven by curiosity and a commitment to continuous learning, I’m passionate about applying innovative AI
            solutions to solve real-world challenges, with a focus on efficiency, scalability, and meaningful impact.
          </p>
        </div>
      </div>
    </motion.section>
  )
}
