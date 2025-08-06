import { Mail, Linkedin, Phone } from "lucide-react"
import Link from "next/link"

export default function ContactSection() {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32 bg-gray-900 text-white">
      <div className="container px-4 md:px-6 max-w-4xl mx-auto">
        <div className="flex flex-col items-center text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Get in Touch</h2>
          <p className="text-lg text-gray-300 max-w-2xl">
            I'm always open to discussing new projects, collaborations, or opportunities. Feel free to reach out!
          </p>
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 mt-8">
            <div className="flex items-center gap-3">
              <Mail className="w-6 h-6 text-purple-400" />
              <Link
                href="mailto:diptopodder95@gmail.com"
                className="text-lg text-gray-200 hover:text-purple-400 transition-colors"
              >
                diptopodder95@gmail.com
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-6 h-6 text-purple-400" />
              <Link href="tel:+8801734537627" className="text-lg text-gray-200 hover:text-purple-400 transition-colors">
                +8801734537627
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <Linkedin className="w-6 h-6 text-purple-400" />
              <Link
                href="https://bd.linkedin.com/in/soykot-podder-424684146"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg text-gray-200 hover:text-purple-400 transition-colors"
              >
                LinkedIn
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
