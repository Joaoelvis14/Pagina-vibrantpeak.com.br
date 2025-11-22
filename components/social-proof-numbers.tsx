"use client"

import { motion } from "framer-motion"
import { TrendingUp, Users, Target } from "lucide-react"

const stats = [
  {
    icon: TrendingUp,
    value: "+5 ANOS",
    label: "de experiência focada em ROI",
    color: "cyan",
  },
  {
    icon: Users,
    value: "CENTENAS",
    label: "de empresas que pararam de depender de indicações",
    color: "orange",
  },
  {
    icon: Target,
    value: "MILHARES",
    label: "de Leads transformados em VENDAS REAIS",
    color: "cyan",
  },
]

export function SocialProofNumbers() {
  return (
    <section className="relative py-20 px-4 bg-gradient-to-b from-black to-gray-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="relative group"
              >
                <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden">
                  {/* Glow effect */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${stat.color === "cyan" ? "from-cyan-500/5 to-transparent" : "from-orange-500/5 to-transparent"} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  <div className="relative z-10">
                    <Icon className={`w-12 h-12 mb-4 ${stat.color === "cyan" ? "text-cyan-400" : "text-orange-400"}`} />
                    <div
                      className={`text-4xl md:text-5xl font-black mb-3 ${stat.color === "cyan" ? "text-cyan-400" : "text-orange-400"}`}
                    >
                      {stat.value}
                    </div>
                    <p className="text-gray-300 text-lg leading-relaxed">{stat.label}</p>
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
