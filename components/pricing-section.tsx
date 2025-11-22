"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { Check, Sparkles, Zap, Crown, ArrowRight } from "lucide-react"
import { useRef } from "react"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Básico",
    subtitle: "Ideal para começar",
    price: "Sob Consulta",
    description: "Perfeito para negócios que querem começar a gerar leads qualificados",
    features: [
      "Google Meu Negócio (GMB) Otimizado",
      "Meta Ads OU Google Ads",
      "Relatórios Mensais",
      "Suporte via WhatsApp",
      "Otimização Contínua",
    ],
    icon: Sparkles,
    color: "cyan",
    gradient: "from-cyan-500 to-blue-600",
    popular: false,
  },
  {
    name: "Intermediário",
    subtitle: "Mais completo e eficaz",
    price: "Sob Consulta",
    description: "Para negócios que querem escalar com um funil completo de vendas",
    features: [
      "Tudo do Plano Básico",
      "Google Meu Negócio (GMB)",
      "Meta Ads E Google Ads",
      "Landing Page de Alta Conversão",
      "Copy Estratégica",
      "Testes A/B",
      "Relatórios Semanais",
      "Consultoria Estratégica Mensal",
    ],
    icon: Zap,
    color: "orange",
    gradient: "from-orange-500 to-red-600",
    popular: true,
  },
  {
    name: "Premium",
    subtitle: "Solução completa e automatizada",
    price: "Sob Consulta",
    description: "Para negócios que querem máxima performance e automação total",
    features: [
      "Tudo do Plano Intermediário",
      "Automação de WhatsApp",
      "CRM Integrado",
      "Funil de Vendas Completo",
      "Remarketing Avançado",
      "Chatbot Inteligente",
      "Relatórios em Tempo Real",
      "Consultoria Estratégica Semanal",
      "Suporte Prioritário 24/7",
    ],
    icon: Crown,
    color: "purple",
    gradient: "from-purple-500 to-pink-600",
    popular: false,
  },
]

export function PricingSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const scrollToContact = () => {
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="planos"
      ref={ref}
      className="relative py-16 sm:py-24 lg:py-32 px-4 sm:px-6 bg-gradient-to-b from-black via-gray-950 to-black overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          style={{
            x: useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]),
          }}
          className="absolute top-1/4 left-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"
        />
        <motion.div
          style={{
            x: useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]),
          }}
          className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"
        />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,165,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,165,0,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 mb-6">
            <Sparkles className="w-4 h-4 text-orange-400" />
            <span className="text-sm font-medium text-orange-400">Planos Personalizados</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 sm:mb-6 text-balance px-4"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            <span className="text-white">Escolha o Plano</span>{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-purple-400">
              Ideal para Seu Momento
            </span>
          </h2>

          <p className="text-base sm:text-lg lg:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed px-4">
            Soluções personalizadas de acordo com a estratégia e momento do seu negócio
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {plans.map((plan, index) => {
            const Icon = plan.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className={`group relative ${plan.popular ? "md:col-span-2 lg:col-span-1 lg:scale-110 lg:z-10" : ""}`}
              >
                {plan.popular && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="absolute -top-5 left-1/2 -translate-x-1/2 z-20"
                  >
                    <div className="px-6 py-2 rounded-full bg-gradient-to-r from-orange-500 to-red-600 text-white text-sm font-bold shadow-lg shadow-orange-500/50">
                      MAIS POPULAR
                    </div>
                  </motion.div>
                )}

                <div
                  className={`relative h-full bg-gradient-to-br from-gray-900 via-gray-900 to-black border-2 ${plan.popular ? "border-orange-500/50" : "border-gray-800"} rounded-3xl p-8 hover:border-cyan-500/50 transition-all duration-500 overflow-hidden`}
                >
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  />

                  <div className="relative z-10">
                    <motion.div
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${plan.gradient} mb-6`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>

                    <h3 className="text-3xl font-black text-white mb-2">{plan.name}</h3>
                    <p
                      className={`text-sm font-semibold mb-4 bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`}
                    >
                      {plan.subtitle}
                    </p>

                    <div className="mb-6">
                      <div className="text-4xl font-black text-white mb-2">{plan.price}</div>
                      <p className="text-sm text-gray-400">{plan.description}</p>
                    </div>

                    <ul className="space-y-4 mb-8">
                      {plan.features.map((feature, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.15 + i * 0.05 }}
                          className="flex items-start gap-3"
                        >
                          <div
                            className={`flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br ${plan.gradient} flex items-center justify-center mt-0.5`}
                          >
                            <Check className="w-3 h-3 text-white" />
                          </div>
                          <span className="text-sm text-gray-300 leading-relaxed">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <Button
                      onClick={scrollToContact}
                      className={`w-full bg-gradient-to-r ${plan.gradient} hover:opacity-90 text-white font-bold py-6 rounded-xl shadow-lg transition-all duration-300 group/btn`}
                    >
                      <span className="flex items-center justify-center gap-2">
                        Solicitar Proposta
                        <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                      </span>
                    </Button>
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
          className="mt-12 sm:mt-16 text-center"
        >
          <div className="inline-flex flex-col items-center gap-4 px-6 sm:px-8 py-6 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-orange-500/10 border border-cyan-500/20">
            <p className="text-base sm:text-lg text-gray-300">
              <span className="font-bold text-cyan-400">Não tem certeza qual plano escolher?</span>
            </p>
            <p className="text-sm sm:text-base text-gray-400 max-w-2xl px-4">
              Agende uma sessão estratégica gratuita e vamos identificar juntos a melhor solução para o seu negócio
            </p>
            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-orange-500 hover:from-cyan-600 hover:to-orange-600 text-black font-bold w-full sm:w-auto"
            >
              Agendar Sessão Gratuita
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
