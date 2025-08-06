"use client"

import { motion } from "framer-motion"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import {
  PiIcon as Python,
  Brain,
  Sparkles,
  Server,
  GitBranch,
  Layers,
  Code,
  CpuIcon as Cpp,
  Cloud,
  BarChart,
  Terminal,
  Bot,
  Webcam,
  Users,
  Puzzle,
  LineChart,
  Settings,
  DockIcon as Docker,
  Globe,
  CloudCog,
} from "lucide-react"

export default function SkillsSection() {
  const skillCategories = [
    {
      name: "Programming Languages",
      skills: [
        { name: "Python", icon: Python },
        { name: "C", icon: Terminal },
        { name: "C++", icon: Cpp },
      ],
    },
    {
      name: "ML/DL Frameworks & Concepts",
      skills: [
        { name: "Machine Learning", icon: Brain },
        { name: "Deep Learning", icon: Sparkles },
        { name: "Transformers (ML)", icon: Layers },
        { name: "LLM Finetuning", icon: Bot },
        { name: "Scikit-learn", icon: Brain },
        { name: "Pandas", icon: LineChart },
        { name: "Keras", icon: Sparkles },
        { name: "PyTorch", icon: Code },
        { name: "Computer Vision", icon: Webcam },
        { name: "Human-Computer Interaction", icon: Users },
      ],
    },
    {
      name: "Web Frameworks",
      skills: [
        { name: "Django", icon: Server },
        { name: "FastAPI", icon: Cloud },
      ],
    },
    {
      name: "Tools & Concepts",
      skills: [
        { name: "Docker", icon: Docker }, // Added Docker
        { name: "AWS", icon: CloudCog }, // Added AWS
        { name: "Server Deployment", icon: Globe }, // Added Server Deployment
        { name: "AI Accelerators", icon: Settings },
        { name: "Git & Version Control", icon: GitBranch },
        { name: "Problem Solving", icon: Puzzle },
        { name: "Data Analysis", icon: BarChart },
      ],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, // Stagger categories
      },
    },
  }

  const categoryVariants = {
    hidden: { opacity: 0, y: 50 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    show: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  }

  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={containerVariants}
      id="skills"
      className="w-full py-12 md:py-24 lg:py-32 bg-transparent relative overflow-hidden" // Changed background to transparent
    >
      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 z-0 opacity-5"
        style={{
          backgroundImage: 'url("/placeholder.svg?height=300&width=300")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="container px-4 md:px-6 max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col items-center text-center space-y-6 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">My Skills & Expertise</h2>{" "}
          {/* Changed text to white */}
          <p className="text-lg text-gray-200 max-w-2xl">
            {" "}
            {/* Changed text to gray-200 */}A comprehensive overview of my technical proficiencies and the tools I
            leverage to build intelligent solutions.
          </p>
        </div>

        <div className="space-y-16">
          {skillCategories.map((category, catIndex) => (
            <motion.div key={catIndex} variants={categoryVariants}>
              <h3 className="text-2xl font-bold text-white mb-8 text-center">{category.name}</h3>{" "}
              {/* Changed text to white */}
              <motion.div
                variants={containerVariants} // Apply container variants for staggering items within category
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
              >
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, boxShadow: "0 12px 20px rgba(0,0,0,0.15)" }}
                    className="transition-all duration-300"
                  >
                    <Card className="flex flex-col items-center justify-center p-6 text-center bg-gray-900 shadow-lg h-full border border-purple-700 hover:border-purple-400 text-white">
                      {" "}
                      {/* Changed card background to dark and text to white */}
                      <CardHeader className="pb-4 flex flex-col items-center">
                        <div className="p-3 rounded-full bg-purple-700 text-white mb-4 shadow-inner">
                          {" "}
                          {/* Adjusted icon background */}
                          <skill.icon className="w-10 h-10" />
                        </div>
                        <CardTitle className="text-lg font-semibold text-white">{skill.name}</CardTitle>{" "}
                        {/* Changed text to white */}
                      </CardHeader>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
