"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { Magnet, Zap, TrendingUp, ArrowRight } from "lucide-react"
import { useRef } from "react"

const phases = [
  {
    icon: Magnet,
    phase: "Fase 1",
    title: "Atração Magnética",
    description: "O Cliente Certo, no Momento Certo",
    details:
      "Estratégias de tráfego pago de alta performance: Google Ads, Meta Ads e Google Meu Negócio (GMB) otimizado que atuam como um ímã, atraindo apenas seu cliente ideal.",
    tag: "Fim do desperdício de verba",
    color: "cyan",
    features: [
      "Google Meu Negócio (GMB) Otimizado",
      "Google Ads de Alta Performance",
      "Meta Ads Estratégico",
      "Segmentação Precisa de Público",
    ],
  },
  {
    icon: Zap,
    phase: "Fase 2",
    title: "Engajamento Irresistível",
    description: "Construção de Autoridade",
    details:
      "Sites e Landing Pages que não são apenas bonitos, mas que convertem. Comunicação que quebra objeções e constrói confiança antes do primeiro contato.",
    tag: "Seu vendedor 24h",
    color: "orange",
    features: ["Landing Pages de Alta Conversão", "Copy Persuasiva", "Design Estratégico"],
  },
  {
    icon: TrendingUp,
    phase: "Fase 3",
    title: "Conversão Otimizada",
    description: "Ofertas Impossíveis de Ignorar",
    details: "Processos de vendas otimizados que transformam interesse em lucro real e recorrente.",
    tag: "Onde o dinheiro entra",
    color: "cyan",
    features: ["Funil Automatizado", "Follow-up Inteligente", "Métricas em Tempo Real"],
  },
]

export function SolutionSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  return (
    <section
      id="solucao"
      ref={ref}
      className="relative py-16 sm:py-24 lg:py-32 px-4 sm:px-6 bg-gradient-to-b from-black via-gray-950 to-black overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          style={{
            x: useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]),
          }}
          className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"
        />
        <motion.div
          style={{
            x: useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]),
          }}
          className="absolute bottom-1/4 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"
        />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-medium text-cyan-400">A Metodologia Comprovada</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 sm:mb-6 text-balance px-4"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-orange-400">
              A SOLUÇÃO DEFINITIVA:
            </span>
            <br />
            <span className="text-white">O Funil de Vendas que Tira Seu Negócio do Caos</span>
            <br />
            <span className="text-white">e o Coloca no</span>{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-cyan-400">
              Automático
            </span>
          </h2>

          <p className="text-base sm:text-lg lg:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed px-4">
            Nossa Metodologia de 3 Fases, testada e comprovada para gerar{" "}
            <span className="text-cyan-400 font-semibold">Vendas Previsíveis</span>.
          </p>
        </motion.div>

        {/* Phases */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {phases.map((phase, index) => {
            const Icon = phase.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                <div className="relative h-full bg-gradient-to-br from-gray-900 via-gray-900 to-black border border-gray-800 rounded-3xl p-8 hover:border-cyan-500/50 transition-all duration-500 overflow-hidden">
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${phase.color === "cyan" ? "from-cyan-500/10 via-cyan-500/5 to-transparent" : "from-orange-500/10 via-orange-500/5 to-transparent"} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    animate={{
                      backgroundPosition: ["0% 0%", "100% 100%"],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatType: "reverse",
                    }}
                  />

                  <motion.div
                    className="absolute top-4 right-4 text-7xl font-black text-gray-800/30"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {index + 1}
                  </motion.div>

                  <div className="relative z-10">
                    <motion.div
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${phase.color === "cyan" ? "bg-cyan-500/10" : "bg-orange-500/10"} mb-6 relative overflow-hidden`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <motion.div
                        className={`absolute inset-0 ${phase.color === "cyan" ? "bg-cyan-500/20" : "bg-orange-500/20"}`}
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.5, 0, 0.5],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Number.POSITIVE_INFINITY,
                        }}
                      />
                      <Icon
                        className={`w-8 h-8 ${phase.color === "cyan" ? "text-cyan-400" : "text-orange-400"} relative z-10`}
                      />
                    </motion.div>

                    <div
                      className={`text-sm font-bold ${phase.color === "cyan" ? "text-cyan-400" : "text-orange-400"} mb-2`}
                    >
                      {phase.phase}
                    </div>

                    <h3 className="text-3xl font-black text-white mb-3">{phase.title}</h3>

                    <p className="text-lg font-semibold text-gray-300 mb-4">{phase.description}</p>

                    <p className="text-gray-400 leading-relaxed mb-6">{phase.details}</p>

                    <ul className="space-y-2 mb-6">
                      {phase.features.map((feature, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.2 + i * 0.1 }}
                          className="flex items-center gap-2 text-sm text-gray-400"
                        >
                          <ArrowRight
                            className={`w-4 h-4 ${phase.color === "cyan" ? "text-cyan-400" : "text-orange-400"}`}
                          />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>

                    <span
                      className={`inline-block px-4 py-2 rounded-full ${phase.color === "cyan" ? "bg-cyan-500/10 border-cyan-500/20 text-cyan-400" : "bg-orange-500/10 border-orange-500/20 text-orange-400"} border text-sm font-semibold`}
                    >
                      {phase.tag}
                    </span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
