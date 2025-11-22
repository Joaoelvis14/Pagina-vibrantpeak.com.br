"use client"

import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, X, Megaphone, TrendingUp, MapPin, Globe, Calendar } from "lucide-react"
import { useState } from "react"

export function WhatsAppFloat() {
  const [isOpen, setIsOpen] = useState(false)

  const getWhatsAppLink = (source: string) => {
    const phone = "5554991435405"
    const message = encodeURIComponent(`Olá! Vim através da página de vendas e gostaria de saber mais sobre: ${source}`)
    return `https://wa.me/${phone}?text=${message}`
  }

  const handleClick = () => {
    setIsOpen(!isOpen)
  }

  const handleOptionClick = (source: string) => {
    window.open(getWhatsAppLink(source), "_blank")
    setIsOpen(false)
  }

  const menuOptions = [
    {
      icon: Megaphone,
      label: "Funil Completo",
      source: "Funil de Vendas Digital Completo",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: TrendingUp,
      label: "Tráfego Pago Meta",
      source: "Tráfego Pago Meta Ads (Facebook/Instagram)",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: TrendingUp,
      label: "Google Ads",
      source: "Google Ads (Rede de Pesquisa e Display)",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: MapPin,
      label: "Google Meu Negócio",
      source: "Google Meu Negócio (GMB)",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Globe,
      label: "Site/Landing Page",
      source: "Desenvolvimento de Site ou Landing Page",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Calendar,
      label: "Agendar Reunião",
      source: "Agendar Reunião Estratégica",
      color: "from-cyan-500 to-purple-500",
    },
  ]

  return (
    <>
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-20 right-0 bg-gray-900/95 border-2 border-green-500/30 rounded-2xl p-4 shadow-2xl shadow-green-500/20 backdrop-blur-xl w-80"
            >
              <div className="mb-4">
                <h3 className="text-white font-bold text-base mb-1 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-green-400" />
                  Fale Conosco no WhatsApp
                </h3>
                <p className="text-gray-400 text-xs">Escolha o assunto do seu interesse:</p>
              </div>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {menuOptions.map((option, index) => {
                  const Icon = option.icon
                  return (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => handleOptionClick(option.source)}
                      className="w-full text-left px-4 py-3 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-green-500/50 rounded-xl text-white text-sm font-medium transition-all duration-300 flex items-center gap-3 group"
                    >
                      <div
                        className={`w-8 h-8 rounded-lg bg-gradient-to-br ${option.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="flex-1">{option.label}</span>
                      <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-green-400 group-hover:translate-x-1 transition-all" />
                    </motion.button>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleClick}
          className="relative w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full shadow-2xl shadow-green-500/50 flex items-center justify-center group overflow-hidden"
          animate={{
            boxShadow: [
              "0 20px 60px rgba(34, 197, 94, 0.5)",
              "0 20px 80px rgba(34, 197, 94, 0.7)",
              "0 20px 60px rgba(34, 197, 94, 0.5)",
            ],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            animate={{
              x: ["-200%", "200%"],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
          {isOpen ? (
            <X className="w-7 h-7 text-white relative z-10" />
          ) : (
            <MessageCircle className="w-7 h-7 text-white relative z-10 group-hover:scale-110 transition-transform" />
          )}
        </motion.button>

        <motion.div
          className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-gray-900"
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </motion.div>
    </>
  )
}

import { ArrowRight } from "lucide-react"
