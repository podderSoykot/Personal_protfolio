"use client";

import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Briefcase, CalendarDays } from "lucide-react";

export default function ExperienceSection() {
  const experiences = [
    {
      company: "Way-wise Tech",
      role: "Senior AI Developer",
      duration: "January 2025 - Present",
      description:
        "Leading the development of advanced AI solutions, focusing on scalable machine learning models and integrating AI capabilities into core products. Responsible for architectural design and team mentorship.",
    },
    {
      company: "Antt Robotics",
      role: "Machine Learning Engineer",
      duration: "January 2023 - December 2024",
      description:
        "Developed and deployed machine learning algorithms for robotic applications, including computer vision and sensor data processing. Optimized models for real-time performance on embedded systems.",
    },
    {
      company: "Naptech Games",
      role: "Game Developer ",
      duration: "June 2020 - April 2021", // Updated duration
      description:
        "Developed and implemented game mechanics, user interfaces, and optimized performance for various game titles. Collaborated with designers and artists to bring creative visions to life.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
      id="experience"
      className="w-full py-12 md:py-24 lg:py-32 bg-transparent" // Changed background to transparent
    >
      <div className="container px-4 md:px-6 max-w-6xl mx-auto">
        <div className="flex flex-col items-center text-center space-y-6 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Work Experience
          </h2>{" "}
          {/* Changed text to white */}
          <p className="text-lg text-gray-200 max-w-2xl">
            {" "}
            {/* Changed text to gray-200 */}
            My professional journey in the field of Artificial Intelligence,
            Machine Learning, and Game Development.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {experiences.map((exp, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="flex flex-col h-full p-6 bg-gray-900 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-purple-700 text-white">
                {" "}
                {/* Changed card background to dark and text to white */}
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-4 mb-2">
                    <Briefcase className="w-8 h-8 text-purple-400" />
                    <CardTitle className="text-2xl font-bold text-white">
                      {exp.company}
                    </CardTitle>{" "}
                    {/* Changed text to white */}
                  </div>
                  <CardDescription className="text-lg font-medium text-gray-300">
                    {exp.role}
                  </CardDescription>{" "}
                  {/* Changed text to gray-300 */}
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    {" "}
                    {/* Changed text to gray-400 */}
                    <CalendarDays className="w-4 h-4" />
                    <span>{exp.duration}</span>
                  </div>
                </CardHeader>
                <CardContent className="text-gray-300 leading-relaxed">
                  {" "}
                  {/* Changed text to gray-300 */}
                  <p>{exp.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
