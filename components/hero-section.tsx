"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, TrendingUp, Zap, Target, Rocket } from "lucide-react"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const scrollToContact = () => {
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 py-24 sm:py-32"
    >
      <motion.div style={{ y }} className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-cyan-950/30" />

      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "30%"]) }}
        className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "40%"]) }}
        className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.25, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "20%"]) }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-cyan-500/10 to-orange-500/10 rounded-full blur-3xl"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left max-w-4xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 px-3 sm:px-5 py-2 sm:py-3 rounded-full bg-gradient-to-r from-cyan-500/20 to-orange-500/20 border-2 border-cyan-500/40 mb-6 sm:mb-8 backdrop-blur-sm shadow-lg shadow-cyan-500/20"
          >
            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            >
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" />
            </motion.div>
            <span className="text-xs sm:text-sm font-bold bg-gradient-to-r from-cyan-400 to-orange-400 bg-clip-text text-transparent">
              Funil de Vendas Digital de Alta Performance
            </span>
            <motion.div
              animate={{
                y: [0, -3, 0],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400" />
            </motion.div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl font-black leading-[1.1] mb-6 sm:mb-8 text-balance"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="block text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]"
            >
              PARE DE PERDER VENDAS:
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600 mt-2 drop-shadow-[0_0_50px_rgba(0,255,255,0.5)]"
            >
              Transforme seu produto incrível
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="block mt-2"
            >
              <span className="text-white">em uma </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 relative drop-shadow-[0_0_50px_rgba(255,165,0,0.5)]">
                MÁQUINA DE CLIENTES PREVISÍVEL
                <motion.span
                  className="absolute -bottom-2 left-0 right-0 h-1.5 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full shadow-lg shadow-orange-500/50"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1, duration: 0.8 }}
                />
              </span>
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-white font-medium mb-8 sm:mb-12 leading-relaxed max-w-3xl"
            style={{
              fontFamily: "var(--font-poppins)",
              textShadow: "0 2px 20px rgba(0, 0, 0, 0.9), 0 0 40px rgba(0, 255, 255, 0.3)",
            }}
          >
            Chega de depender de sorte ou indicações. Nós construímos o{" "}
            <span className="text-cyan-300 font-bold">Funil de Vendas Digital</span> que atrai, engaja e converte
            clientes qualificados <span className="text-orange-300 font-bold">todos os dias no automático</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            <Button
              onClick={scrollToContact}
              size="lg"
              className="group relative bg-gradient-to-r from-cyan-500 via-cyan-600 to-cyan-500 hover:from-cyan-600 hover:via-cyan-700 hover:to-cyan-600 text-black font-black text-sm sm:text-base lg:text-lg px-6 sm:px-8 lg:px-12 py-6 sm:py-7 lg:py-8 rounded-xl sm:rounded-2xl shadow-2xl hover:shadow-cyan-500/60 transition-all duration-300 overflow-hidden border-2 border-cyan-400/50 w-full sm:w-auto"
            >
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                animate={{
                  x: ["-200%", "200%"],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
              />
              <span className="relative z-10 flex items-center justify-center gap-2 sm:gap-3">
                <Zap className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="hidden sm:inline">QUERO MINHA SESSÃO ESTRATÉGICA GRATUITA</span>
                <span className="sm:hidden">SESSÃO GRATUITA</span>
                <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-2 transition-transform duration-300" />
              </span>
            </Button>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="flex flex-wrap items-center gap-3 sm:gap-4 lg:gap-6 mt-6 sm:mt-8 text-xs sm:text-sm"
            >
              <div className="flex items-center gap-2 bg-green-500/10 px-3 sm:px-4 py-2 rounded-full border border-green-500/30">
                <div className="w-2 sm:w-2.5 h-2 sm:h-2.5 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50" />
                <span className="text-green-400 font-semibold">Vagas Limitadas</span>
              </div>
              <div className="flex items-center gap-2 bg-cyan-500/10 px-3 sm:px-4 py-2 rounded-full border border-cyan-500/30">
                <Sparkles className="w-3 sm:w-4 h-3 sm:h-4 text-cyan-400" />
                <span className="text-cyan-400 font-semibold">100% Gratuito</span>
              </div>
              <div className="flex items-center gap-2 bg-orange-500/10 px-3 sm:px-4 py-2 rounded-full border border-orange-500/30">
                <Target className="w-3 sm:w-4 h-3 sm:h-4 text-orange-400" />
                <span className="text-orange-400 font-semibold">Sem Compromisso</span>
              </div>
              <div className="flex items-center gap-2 bg-purple-500/10 px-3 sm:px-4 py-2 rounded-full border border-purple-500/30">
                <Rocket className="w-3 sm:w-4 h-3 sm:h-4 text-purple-400" />
                <span className="text-purple-400 font-semibold">Resultados Rápidos</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
