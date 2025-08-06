"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Star, GitFork, Code } from "lucide-react";

interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
}

export default function ProjectsSection() {
  const [projects, setProjects] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Define a mapping of project names to specific placeholder images
  // IMPORTANT: Replace "your-repo-name" with the EXACT name of your GitHub repository
  // and "/images/your-image.png" with the path to your static image in the public folder.
  const projectImages: { [key: string]: string } = {
    // Example:
    // "my-machine-learning-project": "/images/ml-project-screenshot.png",
    // "django-web-app": "/images/django-app-preview.jpg",
    // "fastapi-api-service": "/images/fastapi-api.png",
    // "computer-vision-tool": "/images/cv-tool.jpeg",
    podderSoykot: "/placeholder.svg?height=200&width=300", // Example for your profile repo
    Personal_protfolio: "/placeholder.svg?height=200&width=300",
    AI_Chatbot: "/placeholder.svg?height=200&width=300",
    Rag_System: "/placeholder.svg?height=200&width=300",
    Multi_model_Memryx: "/placeholder.svg?height=200&width=300",
    memryx3: "/placeholder.svg?height=200&width=300",
    Memryx_face_detection2: "/placeholder.svg?height=200&width=300",
    Memryx_face_detection: "/placeholder.svg?height=200&width=300",
    // Add more mappings for your specific projects
  };

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch("/api/github-repos");
        if (!response.ok) {
          // Attempt to read error message from response body if available
          const errorBody = await response.text();
          throw new Error(
            `HTTP error! Status: ${response.status}, Message: ${
              errorBody || response.statusText
            }`
          );
        }
        const data: GitHubRepo[] = await response.json();
        setProjects(data);
      } catch (e: any) {
        setError(e.message || "Failed to load projects.");
        console.error("Error fetching projects in ProjectsSection:", e); // Log client-side error
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={containerVariants}
      id="projects"
      className="w-full py-12 md:py-24 lg:py-32 bg-transparent" // Changed background to transparent
    >
      <div className="container px-4 md:px-6 max-w-6xl mx-auto">
        {/* Section title and description are now in app/projects/page.tsx */}

        {loading && (
          <div className="text-center text-gray-200 text-lg py-10">
            <div className="animate-spin inline-block w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full mr-3"></div>
            Loading projects...
          </div>
        )}

        {error && (
          <div className="text-center text-red-400 text-lg py-10">
            Error fetching projects: {error}. Please try again later.
          </div>
        )}

        {!loading && !error && projects.length === 0 && (
          <div className="text-center text-gray-200 text-lg py-10">
            No public projects found on GitHub.
          </div>
        )}

        {!loading && !error && projects.length > 0 && (
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects.map((project, index) => {
              const imageUrl =
                projectImages[project.name] ||
                `/placeholder.svg?height=200&width=300&query=${
                  project.language || "code"
                }`;
              return (
                <motion.div
                  key={project.id}
                  variants={itemVariants}
                  whileHover={{
                    scale: 1.03,
                    boxShadow: "0 15px 25px rgba(0, 0, 0, 0.15)",
                  }}
                  className="transition-all duration-300"
                >
                  <Card className="flex flex-col overflow-hidden rounded-lg shadow-xl transition-shadow duration-300 h-full border border-purple-700 hover:border-purple-400 bg-gray-900 text-white">
                    <div className="relative w-full h-56 bg-gray-800 flex items-center justify-center overflow-hidden">
                      <Image
                        src={imageUrl || "/placeholder.svg"}
                        alt={project.name}
                        layout="fill"
                        objectFit="cover"
                        className="transition-transform duration-300 group-hover:scale-105"
                      />
                      {/* Subtle gradient overlay for text readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      {/* Fallback icon if no specific image is provided */}
                      {!projectImages[project.name] && (
                        <Code className="absolute w-16 h-16 text-white opacity-50" />
                      )}
                    </div>
                    <CardHeader className="p-6 pb-4">
                      <CardTitle className="text-xl font-bold text-white line-clamp-1">
                        {project.name.replace(/-/g, " ")}{" "}
                        {/* Make project names more readable */}
                      </CardTitle>
                      <CardDescription className="text-gray-300 line-clamp-3">
                        {project.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-6 pt-0 mt-auto">
                      <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                        <div className="flex items-center gap-2">
                          <Star className="w-4 h-4 text-yellow-400" />
                          <span>{project.stargazers_count} Stars</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <GitFork className="w-4 h-4 text-blue-400" />
                          <span>{project.forks_count} Forks</span>
                        </div>
                        {project.language && (
                          <div className="flex items-center gap-2">
                            <Code className="w-4 h-4 text-green-400" />
                            <span>{project.language}</span>
                          </div>
                        )}
                      </div>
                      <Button
                        asChild
                        variant="outline"
                        className="w-full border-purple-400 text-purple-400 hover:bg-purple-900 hover:text-white bg-transparent transition-colors duration-200"
                      >
                        <Link
                          href={project.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View on GitHub
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </motion.section>
  );
}
