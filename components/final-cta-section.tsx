"use client"

import type React from "react"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Clock, CheckCircle2, ArrowRight, Send } from "lucide-react"
import { useState } from "react"

export function FinalCTASection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const subject = encodeURIComponent("Nova Solicitação de Sessão Estratégica - Vibrant Peak")
      const body = encodeURIComponent(
        `Nova solicitação de sessão estratégica:\n\nNome: ${formData.name}\nEmail: ${formData.email}\nTelefone: ${formData.phone}\n\nOrigem: Formulário da Landing Page`,
      )

      const mailtoLink = `mailto:vibrantpeaks@gmail.com?subject=${subject}&body=${body}`
      window.location.href = mailtoLink

      setIsSubmitted(true)

      setTimeout(() => {
        setIsSubmitted(false)
        setFormData({ name: "", email: "", phone: "" })
      }, 5000)
    } catch (error) {
      console.error("Error submitting form:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact-form"
      className="relative py-24 px-4 bg-gradient-to-b from-gray-950 via-black to-gray-950 overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-500/10 border border-red-500/30 animate-pulse">
            <Clock className="w-5 h-5 text-red-400" />
            <span className="text-sm font-bold text-red-400">VAGAS LIMITADAS - AGENDA QUASE CHEIA</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2
            className="text-4xl md:text-6xl font-black mb-6 text-balance"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">AVISO:</span>
            <br />
            <span className="text-white">Nossa agenda de Estratégia</span>
            <br />
            <span className="text-white">está</span>{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">
              quase cheia
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-gray-300 mb-4 leading-relaxed">
            Garanta sua vaga <span className="text-cyan-400 font-bold">HOJE</span>
          </p>

          <p className="text-lg text-gray-400 mb-8">
            Sessão Estratégica de 30 minutos: Vamos mapear o seu Funil de Vendas ideal.
            <br />
            <span className="text-cyan-400 font-semibold">Custo Zero, Compromisso Zero.</span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <div className="relative bg-gradient-to-br from-gray-900 to-black border-2 border-cyan-500/30 rounded-3xl p-8 md:p-12 shadow-2xl shadow-cyan-500/20">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-orange-500/5 rounded-3xl" />

            <div className="relative z-10">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Input
                      type="text"
                      placeholder="Seu Nome Completo"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="h-14 bg-black/50 border-gray-700 text-white placeholder:text-gray-500 text-lg rounded-xl focus:border-cyan-500 focus:ring-cyan-500"
                    />
                  </div>

                  <div>
                    <Input
                      type="email"
                      placeholder="Seu Melhor E-mail"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="h-14 bg-black/50 border-gray-700 text-white placeholder:text-gray-500 text-lg rounded-xl focus:border-cyan-500 focus:ring-cyan-500"
                    />
                  </div>

                  <div>
                    <Input
                      type="tel"
                      placeholder="Seu WhatsApp (com DDD)"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="h-14 bg-black/50 border-gray-700 text-white placeholder:text-gray-500 text-lg rounded-xl focus:border-cyan-500 focus:ring-cyan-500"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full h-16 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-black font-black text-xl rounded-xl shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 animate-glow disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                        >
                          <Send className="w-6 h-6" />
                        </motion.div>
                        ENVIANDO...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        QUERO MINHA VAGA AGORA!
                        <ArrowRight className="w-6 h-6" />
                      </span>
                    )}
                  </Button>

                  <p className="text-sm text-gray-500 text-center">
                    Seus dados estão seguros. Não compartilhamos com terceiros.
                  </p>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <CheckCircle2 className="w-20 h-20 text-cyan-400 mx-auto mb-4" />
                  <h3 className="text-3xl font-black text-white mb-2">Solicitação Enviada!</h3>
                  <p className="text-lg text-gray-300">
                    Entraremos em contato em breve para agendar sua sessão estratégica.
                  </p>
                </motion.div>
              )}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {["Análise Gratuita do Seu Negócio", "Estratégia Personalizada", "Sem Compromisso"].map(
              (benefit, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 bg-gray-900/50 border border-gray-800 rounded-xl p-4"
                >
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-white font-semibold text-sm">{benefit}</span>
                </div>
              ),
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
