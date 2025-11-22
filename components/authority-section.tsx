"use client"

import { motion } from "framer-motion"
import { Award, Target, Zap, TrendingUp } from "lucide-react"

export function AuthoritySection() {
  return (
    <section id="sobre" className="relative py-24 px-4 bg-gradient-to-b from-black to-gray-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden border-4 border-cyan-500/30 shadow-2xl shadow-cyan-500/20">
              <img
                src="/images/design-mode/JO%C3%83O%20ELVIS%20%2839%29.JPG.jpeg"
                alt="João Elvis - Fundador Vibrant Peak"
                className="w-full h-auto"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl p-6 shadow-2xl shadow-cyan-500/50">
              <Award className="w-12 h-12 text-black mb-2" />
              <div className="text-black font-black text-2xl">+5 Anos</div>
              <div className="text-black/80 text-sm font-semibold">de Experiência</div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
              <Target className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium text-cyan-400">Seu Arquiteto de Vendas</span>
            </div>

            <h2
              className="text-4xl md:text-5xl font-black mb-6 text-balance"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              <span className="text-white">Olá, eu sou</span>{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-orange-400">
                João Elvis
              </span>
              <br />
              <span className="text-white">seu Arquiteto de Vendas Digital na Vibrant Peak</span>
            </h2>

            <div className="space-y-6 text-lg text-gray-300 leading-relaxed mb-8">
              <p>
                Há mais de <span className="text-cyan-400 font-semibold">5 anos</span> transformo negócios que patinavam
                em <span className="text-orange-400 font-semibold">máquinas de vendas previsíveis</span>.
              </p>

              <p>
                Já ajudei <span className="text-cyan-400 font-semibold">centenas de empresários</span> a conquistarem a
                liberdade de saber exatamente quanto vão faturar no próximo mês.
              </p>

              <p>
                Minha missão é simples: fazer com que o seu produto incrível chegue ao{" "}
                <span className="text-orange-400 font-semibold">cliente certo</span>, através de estratégias que{" "}
                <span className="text-cyan-400 font-semibold">realmente funcionam</span>.
              </p>
            </div>

            {/* Key points */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { icon: Target, text: "Foco em ROI Real" },
                { icon: Zap, text: "Resultados Rápidos" },
                { icon: Award, text: "Metodologia Comprovada" },
                { icon: TrendingUp, text: "Vendas Previsíveis" },
              ].map((item, index) => {
                const Icon = item.icon
                return (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-gray-900/50 border border-gray-800 rounded-xl p-4"
                  >
                    <Icon className="w-6 h-6 text-cyan-400 flex-shrink-0" />
                    <span className="text-white font-semibold">{item.text}</span>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
