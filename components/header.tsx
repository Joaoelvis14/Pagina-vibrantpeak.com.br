"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToContact = () => {
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })
    setMobileMenuOpen(false)
  }

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setMobileMenuOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-cyan-500/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <Image
            src="/vibrant-peak-logo-horizontal.jpeg"
            alt="Vibrant Peak - Assessoria em Marketing Digital"
            width={200}
            height={60}
            className="h-8 sm:h-10 md:h-12 w-auto"
            priority
          />
        </motion.div>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          <a href="#solucao" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium text-sm">
            Solução
          </a>
          <a href="#trafego-pago" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium text-sm">
            Tráfego Pago
          </a>
          <a href="#planos" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium text-sm">
            Planos
          </a>
          <a href="#depoimentos" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium text-sm">
            Depoimentos
          </a>
          <a href="#cases" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium text-sm">
            Cases
          </a>
          <a href="#sobre" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium text-sm">
            Sobre
          </a>
        </nav>

        <Button
          onClick={scrollToContact}
          className="hidden sm:flex bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-black font-bold px-4 md:px-6 py-2 rounded-lg shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 text-sm"
        >
          Agendar Sessão
        </Button>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-cyan-400 hover:bg-cyan-500/10 rounded-lg transition-colors"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-cyan-500/20"
        >
          <nav className="flex flex-col px-4 py-6 space-y-4">
            <a
              href="#solucao"
              onClick={() => scrollToSection("solucao")}
              className="text-gray-300 hover:text-cyan-400 transition-colors font-medium py-2"
            >
              Solução
            </a>
            <a
              href="#trafego-pago"
              onClick={() => scrollToSection("trafego-pago")}
              className="text-gray-300 hover:text-cyan-400 transition-colors font-medium py-2"
            >
              Tráfego Pago
            </a>
            <a
              href="#planos"
              onClick={() => scrollToSection("planos")}
              className="text-gray-300 hover:text-cyan-400 transition-colors font-medium py-2"
            >
              Planos
            </a>
            <a
              href="#depoimentos"
              onClick={() => scrollToSection("depoimentos")}
              className="text-gray-300 hover:text-cyan-400 transition-colors font-medium py-2"
            >
              Depoimentos
            </a>
            <a
              href="#cases"
              onClick={() => scrollToSection("cases")}
              className="text-gray-300 hover:text-cyan-400 transition-colors font-medium py-2"
            >
              Cases
            </a>
            <a
              href="#sobre"
              onClick={() => scrollToSection("sobre")}
              className="text-gray-300 hover:text-cyan-400 transition-colors font-medium py-2"
            >
              Sobre
            </a>
            <Button
              onClick={scrollToContact}
              className="w-full bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-black font-bold py-3 rounded-lg shadow-lg"
            >
              Agendar Sessão
            </Button>
          </nav>
        </motion.div>
      )}
    </motion.header>
  )
}
