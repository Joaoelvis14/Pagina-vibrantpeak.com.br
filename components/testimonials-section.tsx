"use client"

import { motion } from "framer-motion"
import { Star, Quote, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    name: "Carlos Mendes",
    company: "TechSolutions Brasil",
    role: "CEO",
    image: "/professional-businessman-smiling.jpg",
    text: "Com a Vibrant Peak, saímos de 5 para 25 leads qualificados por semana. O investimento se pagou no primeiro mês!",
    rating: 5,
    result: "+400% em Leads Qualificados",
  },
  {
    name: "Ana Paula Silva",
    company: "Clínica Estética Premium",
    role: "Proprietária",
    image: "/professional-businesswoman-smiling.jpg",
    text: "A clareza da estratégia do João Elvis foi o ponto chave para transformar nosso marketing em um ativo, não um custo.",
    rating: 5,
    result: "ROI de 350% em 3 meses",
  },
  {
    name: "Roberto Almeida",
    company: "E-commerce Fashion",
    role: "Diretor de Marketing",
    image: "/professional-man-smiling-confident.jpg",
    text: "Finalmente conseguimos previsibilidade nas vendas. Agora sabemos exatamente quanto vamos faturar no próximo mês.",
    rating: 5,
    result: "Vendas Previsíveis Todo Mês",
  },
]

export function TestimonialsSection() {
  const scrollToContact = () => {
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="depoimentos" className="relative py-32 px-4 bg-gradient-to-b from-black to-gray-950 overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/3 left-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
            <Quote className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-medium text-cyan-400">Prova Social</span>
          </div>

          <h2
            className="text-4xl md:text-6xl font-black mb-6 text-balance"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-orange-400">
              O QUE NOSSOS CLIENTES
            </span>
            <br />
            <span className="text-white">ESTÃO FALANDO SOBRE NÓS</span>
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative"
            >
              <div className="relative h-full bg-gradient-to-br from-gray-900 via-gray-900 to-black border border-gray-800 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-500 overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                  }}
                />

                <div className="relative z-10">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.3 }}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-cyan-500/10 to-orange-500/10 border border-cyan-500/20 mb-4"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-bold text-cyan-400">{testimonial.result}</span>
                  </motion.div>

                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.15 + i * 0.05 }}
                      >
                        <Star className="w-5 h-5 fill-orange-400 text-orange-400" />
                      </motion.div>
                    ))}
                  </div>

                  <motion.div
                    animate={{
                      rotate: [0, 5, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Number.POSITIVE_INFINITY,
                    }}
                  >
                    <Quote className="w-10 h-10 text-cyan-400/20 mb-4" />
                  </motion.div>

                  {/* Testimonial text */}
                  <p className="text-gray-300 text-lg leading-relaxed mb-6">"{testimonial.text}"</p>

                  {/* Author */}
                  <div className="flex items-center gap-4 pt-4 border-t border-gray-800">
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full border-2 border-cyan-500/30 object-cover"
                    />
                    <div>
                      <div className="font-bold text-white">{testimonial.name}</div>
                      <div className="text-sm text-gray-400">{testimonial.role}</div>
                      <div className="text-sm text-cyan-400 font-semibold">{testimonial.company}</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button
            onClick={scrollToContact}
            size="lg"
            className="group relative bg-gradient-to-r from-cyan-500 via-cyan-600 to-cyan-500 hover:from-cyan-600 hover:via-cyan-700 hover:to-cyan-600 text-black font-bold text-lg px-10 py-7 rounded-xl shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 overflow-hidden"
          >
            <motion.span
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
            <span className="relative z-10">QUERO CRESCER MAIS</span>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
