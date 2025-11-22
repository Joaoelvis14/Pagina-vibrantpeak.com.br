"use client"

import { motion } from "framer-motion"
import { TrendingUp, Calendar, DollarSign } from "lucide-react"

const cases = [
  {
    icon: TrendingUp,
    segment: "E-commerce de Nicho",
    result: "+300% de Retorno sobre Investimento (ROI)",
    period: "em 6 meses",
    color: "cyan",
    metrics: [
      { label: "ROI", value: "+300%" },
      { label: "Período", value: "6 meses" },
    ],
  },
  {
    icon: Calendar,
    segment: "Clínica Odontológica",
    result: "Agenda Lotada com 90% de leads",
    period: "vindo do Google Meu Negócio otimizado",
    color: "orange",
    metrics: [
      { label: "Taxa de Conversão", value: "90%" },
      { label: "Fonte", value: "Google" },
    ],
  },
  {
    icon: DollarSign,
    segment: "Serviço B2B",
    result: "Redução de 45% no Custo por Aquisição (CPA)",
    period: "de clientes",
    color: "cyan",
    metrics: [
      { label: "Redução CPA", value: "-45%" },
      { label: "Eficiência", value: "Alta" },
    ],
  },
]

export function CasesSection() {
  return (
    <section id="cases" className="relative py-24 px-4 bg-gradient-to-b from-gray-950 to-black">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 mb-6">
            <TrendingUp className="w-4 h-4 text-orange-400" />
            <span className="text-sm font-medium text-orange-400">Resultados Reais</span>
          </div>

          <h2
            className="text-4xl md:text-6xl font-black mb-6 text-balance"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-cyan-400">
              CASES DE SUCESSO:
            </span>
            <br />
            <span className="text-white">Veja a Transformação em Números</span>
          </h2>
        </motion.div>

        {/* Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((caseItem, index) => {
            const Icon = caseItem.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="group relative"
              >
                <div className="relative h-full bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-8 hover:border-orange-500/50 transition-all duration-300 overflow-hidden">
                  {/* Glow effect */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${caseItem.color === "cyan" ? "from-cyan-500/10 to-transparent" : "from-orange-500/10 to-transparent"} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  <div className="relative z-10">
                    {/* Icon */}
                    <div
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${caseItem.color === "cyan" ? "bg-cyan-500/10" : "bg-orange-500/10"} mb-6`}
                    >
                      <Icon className={`w-8 h-8 ${caseItem.color === "cyan" ? "text-cyan-400" : "text-orange-400"}`} />
                    </div>

                    {/* Segment */}
                    <div className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">
                      {caseItem.segment}
                    </div>

                    {/* Result */}
                    <h3
                      className={`text-2xl font-black mb-2 ${caseItem.color === "cyan" ? "text-cyan-400" : "text-orange-400"}`}
                    >
                      {caseItem.result}
                    </h3>

                    <p className="text-gray-300 mb-6">{caseItem.period}</p>

                    {/* Metrics */}
                    <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-800">
                      {caseItem.metrics.map((metric, idx) => (
                        <div key={idx}>
                          <div className="text-xs text-gray-500 mb-1">{metric.label}</div>
                          <div
                            className={`text-lg font-bold ${caseItem.color === "cyan" ? "text-cyan-400" : "text-orange-400"}`}
                          >
                            {metric.value}
                          </div>
                        </div>
                      ))}
                    </div>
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
