"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { Search, Target, MapPin, TrendingUp, Zap } from "lucide-react"
import { useRef } from "react"

const trafficServices = [
  {
    icon: MapPin,
    title: "Google Meu Negócio (GMB)",
    description: "Domine as Buscas Locais",
    details:
      "Otimização completa do seu perfil GMB para aparecer nas primeiras posições quando clientes procuram seus serviços na região.",
    benefits: [
      "Apareça no Google Maps",
      "Avaliações e Reputação",
      "Fotos e Posts Estratégicos",
      "Insights de Desempenho",
    ],
    color: "green",
    gradient: "from-green-500 to-emerald-600",
    iconType: "gmb",
  },
  {
    icon: Search,
    title: "Google Ads",
    description: "Capture Clientes com Intenção de Compra",
    details:
      "Anúncios estratégicos na Rede de Pesquisa e Display do Google para capturar clientes no momento exato em que procuram sua solução.",
    benefits: ["Palavras-chave Estratégicas", "Anúncios de Alta Conversão", "Remarketing Inteligente", "ROI Otimizado"],
    color: "blue",
    gradient: "from-blue-500 to-cyan-600",
    iconType: "google",
  },
  {
    icon: Target,
    title: "Meta Ads",
    description: "Alcance Seu Público Ideal",
    details:
      "Campanhas no Facebook e Instagram com segmentação avançada para atingir exatamente quem tem o perfil do seu cliente ideal.",
    benefits: ["Segmentação Precisa", "Criativos de Alto Impacto", "Testes A/B Contínuos", "Funil Completo"],
    color: "purple",
    gradient: "from-purple-500 to-pink-600",
    iconType: "meta",
  },
]

export function TrafficSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  return (
    <section
      id="trafego-pago"
      ref={ref}
      className="relative py-32 px-4 bg-gradient-to-b from-black via-gray-950 to-black overflow-hidden"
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
          className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"
        />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-medium text-cyan-400">Tráfego Pago Estratégico</span>
          </div>

          <h2
            className="text-4xl md:text-6xl font-black mb-6 text-balance"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            <span className="text-white">Domine os</span>{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              3 Pilares do Tráfego Pago
            </span>
          </h2>

          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Atraia clientes qualificados através das plataformas mais poderosas do marketing digital
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {trafficServices.map((service, index) => {
            const Icon = service.icon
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
                    className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  />

                  <div className="relative z-10">
                    <motion.div
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} mb-6 relative overflow-hidden`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      {service.iconType === "google" && (
                        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="white">
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                      )}
                      {service.iconType === "meta" && (
                        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="white">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                      )}
                      {service.iconType === "gmb" && <MapPin className="w-8 h-8 text-white relative z-10" />}
                    </motion.div>

                    <h3 className="text-2xl font-black text-white mb-2">{service.title}</h3>
                    <p className="text-lg font-semibold text-cyan-400 mb-4">{service.description}</p>
                    <p className="text-gray-400 leading-relaxed mb-6">{service.details}</p>

                    <ul className="space-y-3">
                      {service.benefits.map((benefit, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.2 + i * 0.1 }}
                          className="flex items-center gap-3 text-sm text-gray-300"
                        >
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.gradient}`} />
                          {benefit}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            <span className="text-gray-300">
              <span className="font-bold text-cyan-400">Estratégia Integrada:</span> Combinamos as 3 plataformas para
              maximizar seus resultados
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
