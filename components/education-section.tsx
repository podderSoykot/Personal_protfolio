"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { GraduationCap, BookOpenText, CalendarDays } from "lucide-react"
import Link from "next/link"

export default function EducationSection() {
  const educationEntries = [
    {
      degree: "M.Tech in AI & ML",
      institution: "IIITDMJ",
      duration: "2021 - 2023", // Updated duration
      details: "Specialized in Artificial Intelligence and Machine Learning.",
      research: {
        title: "Research on [Your Research Topic]", // Placeholder, replace with actual topic if desired
        link: "https://www.sciencedirect.com/science/article/abs/pii/S0045790625000333",
      },
    },
    {
      degree: "B.Sc. in Computer Science and Engineering",
      institution: "AIUB",
      duration: "2016 - 2020", // Example duration, adjust as needed
      details: "Focused on Computer Vision and Human-Computer Interaction.",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
      id="education"
      className="w-full py-12 md:py-24 lg:py-32 bg-transparent" // Changed background to transparent
    >
      <div className="container px-4 md:px-6 max-w-6xl mx-auto">
        <div className="flex flex-col items-center text-center space-y-6 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Education</h2>{" "}
          {/* Changed text to white */}
          <p className="text-lg text-gray-200 max-w-2xl">My academic background and research contributions.</p>{" "}
          {/* Changed text to gray-200 */}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {educationEntries.map((entry, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="flex flex-col h-full p-6 bg-gray-900 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-purple-700 text-white">
                {" "}
                {/* Changed card background to dark and text to white */}
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-4 mb-2">
                    <GraduationCap className="w-8 h-8 text-purple-400" />
                    <CardTitle className="text-2xl font-bold text-white">{entry.degree}</CardTitle>{" "}
                    {/* Changed text to white */}
                  </div>
                  <CardDescription className="text-lg font-medium text-gray-300">{entry.institution}</CardDescription>{" "}
                  {/* Changed text to gray-300 */}
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    {" "}
                    {/* Changed text to gray-400 */}
                    <CalendarDays className="w-4 h-4" />
                    <span>{entry.duration}</span>
                  </div>
                </CardHeader>
                <CardContent className="text-gray-300 leading-relaxed">
                  {" "}
                  {/* Changed text to gray-300 */}
                  <p>{entry.details}</p>
                  {entry.research && (
                    <div className="mt-4 flex items-center gap-2">
                      <BookOpenText className="w-5 h-5 text-purple-300" />
                      <Link
                        href={entry.research.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-300 hover:underline text-sm font-medium"
                      >
                        View Research: {entry.research.title || "Paper"}
                      </Link>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
