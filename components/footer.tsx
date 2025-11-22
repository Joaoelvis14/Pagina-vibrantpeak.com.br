"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Instagram, Linkedin, Facebook } from "lucide-react"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-black to-gray-950 border-t border-cyan-500/20 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-8 sm:mb-12">
          <div className="sm:col-span-2">
            <motion.div whileHover={{ scale: 1.02 }} className="mb-6">
              <Image
                src="/vibrant-peak-logo-horizontal.jpeg"
                alt="Vibrant Peak"
                width={200}
                height={60}
                className="h-10 sm:h-12 w-auto"
              />
            </motion.div>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-6 max-w-md">
              Transformamos negócios em máquinas de vendas previsíveis através de funis de vendas digitais de alta
              performance.
            </p>
            <div className="flex items-center gap-4">
              <motion.a
                whileHover={{ scale: 1.1, rotate: 5 }}
                href="#"
                className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/30 rounded-lg flex items-center justify-center hover:bg-cyan-500/20 transition-colors"
              >
                <Instagram className="w-5 h-5 text-cyan-400" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, rotate: 5 }}
                href="#"
                className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/30 rounded-lg flex items-center justify-center hover:bg-cyan-500/20 transition-colors"
              >
                <Linkedin className="w-5 h-5 text-cyan-400" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, rotate: 5 }}
                href="#"
                className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/30 rounded-lg flex items-center justify-center hover:bg-cyan-500/20 transition-colors"
              >
                <Facebook className="w-5 h-5 text-cyan-400" />
              </motion.a>
            </div>
          </div>

          <div>
            <h3
              className="text-white font-bold text-base sm:text-lg mb-4"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Links Rápidos
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#solucao" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Nossa Solução
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Depoimentos
                </a>
              </li>
              <li>
                <a href="#cases" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Cases de Sucesso
                </a>
              </li>
              <li>
                <a href="#sobre" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Sobre Nós
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3
              className="text-white font-bold text-base sm:text-lg mb-4"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Contato
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <a href="mailto:vibrantpeaks@gmail.com" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  vibrantpeaks@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <a href="https://wa.me/5554991435405" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  +55 (54) 99143-5405
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">Brasil</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-xs sm:text-sm text-center sm:text-left">
              © 2025 Vibrant Peak. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm">
              <a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
