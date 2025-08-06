"use client"

import { Mail, Linkedin, Phone } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function ContactDetails() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-gray-900 text-white p-8 rounded-lg shadow-lg flex flex-col justify-center"
    >
      <h2 className="text-2xl font-bold mb-6">My Contact Information</h2>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Mail className="w-7 h-7 text-purple-400 flex-shrink-0" />
          <Link
            href="mailto:diptopodder95@gmail.com"
            className="text-lg text-gray-200 hover:text-purple-400 transition-colors break-all"
          >
            diptopodder95@gmail.com
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Phone className="w-7 h-7 text-purple-400 flex-shrink-0" />
          <Link href="tel:+8801734537627" className="text-lg text-gray-200 hover:text-purple-400 transition-colors">
            +8801734537627
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Linkedin className="w-7 h-7 text-purple-400 flex-shrink-0" />
          <Link
            href="https://bd.linkedin.com/in/soykot-podder-424684146"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg text-gray-200 hover:text-purple-400 transition-colors"
          >
            LinkedIn Profile
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
