"use client"

import { motion } from "framer-motion"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Database, Cloud } from "lucide-react" // Using Server for relational, Cloud for NoSQL

export default function DatabaseSection() {
  const databases = [
    { name: "PostgreSQL", icon: Database, type: "relational" },
    { name: "MySQL", icon: Database, type: "relational" },
    { name: "SQLite", icon: Database, type: "relational" },
    { name: "MongoDB", icon: Cloud, type: "nosql" }, // Using Cloud to subtly hint at NoSQL/distributed
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.07,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    show: {
      opacity: 1,
      y: 0,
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
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
      id="databases"
      className="w-full py-12 md:py-24 lg:py-32 bg-transparent" // Changed background to transparent
    >
      <div className="container px-4 md:px-6 max-w-6xl mx-auto">
        <div className="flex flex-col items-center text-center space-y-6 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Database Technologies</h2>{" "}
          {/* Changed text to white */}
          <p className="text-lg text-gray-200 max-w-2xl">
            {" "}
            {/* Changed text to gray-200 */}
            My experience with various database systems for efficient data storage, retrieval, and management.
          </p>
        </div>
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6" // Adjusted grid for 4 items
        >
          {databases.map((db, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, boxShadow: "0 8px 16px rgba(0,0,0,0.1)" }}
            >
              <Card className="flex flex-col items-center justify-center p-4 text-center bg-gray-900 shadow-md transition-all duration-300 h-full border border-purple-700 text-white">
                {" "}
                {/* Changed card background to dark and text to white */}
                <CardHeader className="pb-2">
                  <db.icon className="w-10 h-10 text-purple-400 mb-2" />
                  <CardTitle className="text-lg font-semibold text-white">{db.name}</CardTitle>{" "}
                  {/* Changed text to white */}
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
