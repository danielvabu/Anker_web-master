"use client"

import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"
import Image from "next/image"

interface FeaturesProps {
  language: "en" | "es"
}

const spanishFeatures = [
  { text: "Proporcionar integración de un extremo a otro." },
  { text: "Gestionar el riesgo y la imprevisibilidad." },
  { text: "Ofreciendo más control de cumplimiento." },
  { text: "Optimización de su cadena de suministro." },
  { text: "Colaboración con los agentes de despacho de aduanas." },
]

const englishFeatures = [
  { text: "Providing end-to-end integration." },
  { text: "Managing risk and uncertainty." },
  { text: "Offering greater compliance control." },
  { text: "Optimizing your supply chain." },
  { text: "Collaboration with customs clearance agents." },
]

export default function Features({ language }: FeaturesProps) {
  const featuresItems = language === "en" ? englishFeatures : spanishFeatures

  const t = {
    title:
      language === "en"
        ? "OUR CUSTOMS ADVISORY & INTERNATIONAL TRADE PORTFOLIO"
        : "NUESTRO PORTAFOLIO DE CONSULTORÍA ADUANERA Y COMERCIO EXTERIOR",
    service1: {
      title:
        language === "en"
          ? "CUSTOMS BROKERAGE & CONSULTATION"
          : "AGENCIAMIENTO Y ASESORÍA ADUANERA",
      desc:
        language === "en"
          ? "Adaptability with our partners across all origins and destinations, and speed in all procedures of our AIR shipments."
          : "Adaptabilidad con nuestros aliados en todos los orígenes y destinos de nuestras cargas y rapidez en todos los trámites de nuestros despachos AIR.",
      imageSrc:
        "https://ankerweb.s3.us-east-1.amazonaws.com/AGENCIAMIENTO+Y+ASESOR%C3%8DA+ADUANERA.webp",
      alt: language === "en" ? "Customs brokerage team" : "Equipo de agenciamiento aduanero",
    },
    service2: {
      title:
        language === "en" ? "CUSTOMS CONSULTATION" : "ASESORÍA ADUANERA",
      desc:
        language === "en"
          ? "National free zone regime and compliance with import and export procedures."
          : "Régimen de zonas francas nacional y cumplimiento de procedimientos de importaciones y exportaciones.",
      imageSrc:
        "https://ankerweb.s3.us-east-1.amazonaws.com/ASESORIA+ADUANERA.webp",
      alt: language === "en" ? "Customs consultation in action" : "Asesoría aduanera en acción",
    },
    question:
      language === "en"
        ? "DO WE NEED CUSTOMS SERVICES?"
        : "¿NECESITAMOS SERVICIOS DE ADUANAS?",
    comingSoon: language === "en" ? "COMING SOON" : "PRÓXIMAMENTE",
    aeoAlt:
      language === "en"
        ? "Authorized Economic Operator (AEO)"
        : "Operador Económico Autorizado",
  }

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center mb-12 text-[#0f4b66]"
        >
          {t.title}
        </motion.h2>

        {/* Main Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Service 1 */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-xl group"
          >
            <div className="relative h-[400px]">
              <Image
                src={t.service1.imageSrc}
                alt={t.service1.alt}
                fill
                style={{ objectFit: "cover" }}
                className="transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0f4b66]/60 to-[#0f4b66]/90" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {t.service1.title}
                </h3>
                <p className="text-blue-100">{t.service1.desc}</p>
              </div>
            </div>
          </motion.div>

          {/* Service 2 */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative overflow-hidden rounded-xl group"
          >
            <div className="relative h-[400px]">
              <Image
                src={t.service2.imageSrc}
                alt={t.service2.alt}
                fill
                style={{ objectFit: "cover" }}
                className="transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0f4b66]/60 to-[#0f4b66]/90" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {t.service2.title}
                </h3>
                <p className="text-blue-100">{t.service2.desc}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Services Question Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center bg-white rounded-xl p-8 shadow-lg mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h3 className="text-2xl font-bold text-[#0f4b66] mb-6">{t.question}</h3>
            <ul className="space-y-4">
              {featuresItems.map((feature, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-[#29A6DF] flex-shrink-0" />
                  <span className="text-gray-700">{feature.text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center"
          >
            <h3 className="text-2xl font-bold text-[#0f4b66] mb-6">{t.comingSoon}</h3>
            <div className="rounded-lg p-6 inline-block">
              <Image 
                src="https://ankerweb.s3.us-east-1.amazonaws.com/OEA.webp"
                alt={t.aeoAlt}
                width={200}
                height={150}
                className="object-contain"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}