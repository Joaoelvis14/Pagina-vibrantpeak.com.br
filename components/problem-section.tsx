"use client"

import { motion } from "framer-motion"
import { AlertCircle, TrendingDown, DollarSign, Globe, Users } from "lucide-react"

const problems = [
  {
    icon: Users,
    title: "Redes Sociais",
    description: 'Posta todo dia, mas o "engajamento" não paga as contas.',
    tag: "É só vaidade",
  },
  {
    icon: DollarSign,
    title: "Tráfego Pago",
    description: "O dinheiro some em anúncios que só atraem curiosos.",
    tag: "ROI negativo",
  },
  {
    icon: Globe,
    title: 'Site "Bonito"',
    description: "É uma vitrine cara que ninguém visita e não gera um único contato.",
    tag: "É um custo, não um ativo",
  },
  {
    icon: TrendingDown,
    title: "Indicações",
    description: "Seu faturamento é uma montanha russa imprevisível.",
    tag: "Você não tem controle do seu futuro",
  },
]

export function ProblemSection() {
  return (
    <section className="relative py-24 px-4 bg-gradient-to-b from-gray-950 to-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 mb-6">
            <AlertCircle className="w-4 h-4 text-red-400" />
            <span className="text-sm font-medium text-red-400">O Problema Real</span>
          </div>

          <h2
            className="text-4xl md:text-6xl font-black mb-6 text-balance"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">
              A VERDADE CRUA:
            </span>
            <br />
            <span className="text-white">Você está sendo sabotado por</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">
              ESTRATÉGIAS ISOLADAS
            </span>
            <br />
            <span className="text-white">que só queimam seu tempo e dinheiro</span>
          </h2>

          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Se você se identifica com isso, saiba que a culpa não é sua. O problema é a falta de um{" "}
            <span className="text-cyan-400 font-semibold">SISTEMA que funcione</span>.
          </p>
        </motion.div>

        {/* Problems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {problems.map((problem, index) => {
            const Icon = problem.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group relative"
              >
                <div className="relative bg-gradient-to-br from-gray-900 to-black border border-red-900/30 rounded-2xl p-8 hover:border-red-500/50 transition-all duration-300 overflow-hidden">
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative z-10">
                    <Icon className="w-10 h-10 text-red-400 mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-3">{problem.title}</h3>
                    <p className="text-gray-300 text-lg mb-4 leading-relaxed">{problem.description}</p>
                    <span className="inline-block px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-semibold">
                      {problem.tag}
                    </span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bridge to solution */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-cyan-500/10 to-orange-500/10 border border-cyan-500/20 rounded-2xl p-8">
            <p className="text-2xl md:text-3xl font-bold text-white leading-relaxed">
              Chegou a hora de parar de improvisar. Apenas um{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-orange-400">
                Funil de Vendas Digital completo e inteligente
              </span>{" "}
              pode te dar a previsibilidade que você precisa.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
