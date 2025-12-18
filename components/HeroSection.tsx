"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Building2, Scale, Globe2, ShieldCheck } from "lucide-react"
// Link import is removed as it's no longer used for this button

interface HeroSectionProps {
  language: "en" | "es"
}

function FloatingParticle({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 1, repeat: Infinity, repeatType: "mirror" }}
      className="absolute bg-white rounded-full w-2 h-2"
    />
  )
}

export default function HeroSection({ language }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const t = {
    heading:
      language === "en"
        ? "Customs Consultancy"
        : "Consultoría Aduanera",
    subtitle:
      language === "en"
        ? "Experts in customs advisory and management to optimize your international trade operations"
        : "Expertos en asesoría y gestión aduanera para optimizar sus operaciones de comercio exterior",
    button: language === "en" ? "Contact a Specialist" : "Contactar un Especialista",
    stats:
      language === "en"
        ? [
            { icon: <Building2 className="w-6 h-6" />, label: "Years of Experience", value: "15+" },
            { icon: <Scale className="w-6 h-6" />, label: "Successful Shipments", value: "1000+" },
            { icon: <Globe2 className="w-6 h-6" />, label: "Satisfied Clients", value: "500+" },
            { icon: <ShieldCheck className="w-6 h-6" />, label: "Certifications", value: "10+" },
          ]
        : [
            { icon: <Building2 className="w-6 h-6" />, label: "Años de Experiencia", value: "15+" },
            { icon: <Scale className="w-6 h-6" />, label: "Trámites Exitosos", value: "1000+" },
            { icon: <Globe2 className="w-6 h-6" />, label: "Clientes Satisfechos", value: "500+" },
            { icon: <ShieldCheck className="w-6 h-6" />, label: "Certificaciones", value: "10+" },
          ],
  }

  const whatsappLink = "https://wa.me/3011264653?text=Hola%20me%20gustar%C3%ADa%20saber%20m%C3%A1s%20informaci%C3%B3n"; // Define the WhatsApp link

  return (
    <section ref={containerRef} className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C89BB]/30 via-[#1C89BB]/60 to-[#1C89BB]/90"></div>
        {[...Array(50)].map((_, i) => (
          <FloatingParticle key={i} delay={i * 0.1} />
        ))}
      </div>

      <motion.div style={{ y, opacity }} className="relative pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight relative">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-blue-50">
                {t.heading}
              </span>
              <motion.span
                className="absolute -inset-1 bg-white/20 rounded-full blur-3xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.1, 0] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
              />
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white max-w-3xl mx-auto font-medium">
              {t.subtitle}
            </p>
            <div className="relative z-10">
              {/* Replace Link with an anchor tag */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block" // Added for motion wrapper
              >
                <a // Changed from Link to a
                  href={whatsappLink} // Use the WhatsApp link variable
                  target="_blank" // Open in new tab
                  rel="noopener noreferrer" // Security measure
                  className="bg-white text-[#1C89BB] hover:bg-[#29A6DF] hover:text-white text-lg px-5 py-3 rounded-full transition-colors relative group font-bold inline-flex items-center" // Added inline-flex and items-center
                >
                  <span className="relative z-10">{t.button}</span>
                  <motion.span
                    animate={{ x: 0 }}
                    transition={{ duration: 0.2 }}
                    className="ml-2 relative z-10"
                  >
                    →
                  </motion.span>
                </a>
              </motion.div>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {t.stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/15 rounded-xl p-6 backdrop-blur-lg border border-white/30 transition-colors hover:border-blue-300 hover:bg-white/20"
                >
                  <div className="mb-2 text-white flex justify-center">
                    {stat.icon}
                  </div>
                  <motion.div
                    className="text-3xl font-bold mb-1 text-white"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-sm text-white">
                    {stat.label}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}