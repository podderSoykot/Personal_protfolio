"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import ContactForm from "@/components/contact-form"
import ContactDetails from "@/components/contact-details"
import { motion } from "framer-motion"

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-900">
      <Header />
      <main className="flex-1 py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center space-y-6 mb-12"
          >
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">Get in Touch</h1>
            <p className="text-lg text-gray-700 max-w-2xl">
              I'm always open to discussing new projects, collaborations, or opportunities. Feel free to reach out
              through the form below or directly via my contact details.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <ContactForm />
            <ContactDetails />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
