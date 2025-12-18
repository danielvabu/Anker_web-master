"use client"

import { motion, Variants } from "framer-motion"
import { Montserrat } from "next/font/google"
import {
  BookOpen,
  Shield,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  FileSearch,
  GanttChartSquare,
  BadgeCheck,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"; // Import Link
import { useInView } from "react-intersection-observer"
import { useState, useEffect } from "react"
import Features from "@/components/Features"
import HeroSection from "@/components/HeroSection"
import InteractiveBackground from "@/components/InteractiveBackground"
import WhatsAppButton from "@/components/whatsapp"
import Footer from "@/components/Footer"
import Header from "@/components/Header"

const montserrat = Montserrat({ subsets: ["latin"] })

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
}

export default function CustomsConsulting() {
  const [language, setLanguage] = useState<"en" | "es">("es")
  useEffect(() => {
    const userLang = navigator.language
    if (userLang.startsWith("en")) {
      setLanguage("en")
    }
  }, [])

  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 })

  const t = {
    hero: {
      button: language === "en" ? "Learn More" : "Conoce Más",
    },
    benefitsTitle: language === "en" ? "BENEFITS OF OUR CONSULTANCY" : "BENEFICIOS DE NUESTRA CONSULTORÍA",
    benefitsItems: [
      {
        icon: TrendingUp,
        title: language === "en" ? "Cost Optimization" : "Optimización de Costos",
        description: language === "en"
          ? "Reduction of operating expenses and tax benefits"
          : "Reducción de gastos operativos y aprovechamiento de beneficios fiscales",
      },
      {
        icon: Shield,
        title: language === "en" ? "Legal Compliance" : "Cumplimiento Legal",
        description: language === "en"
          ? "Ensuring conformity with current customs regulations"
          : "Garantía de conformidad con la normativa aduanera vigente",
      },
      {
        icon: FileSearch,
        title: language === "en" ? "Preventive Audits" : "Auditorías Preventivas",
        description: language === "en"
          ? "Early identification and correction of potential contingencies"
          : "Identificación y corrección temprana de posibles contingencias",
      },
    ],
    expertiseTitle: language === "en" ? "AREAS OF EXPERTISE" : "ÁREAS DE ESPECIALIZACIÓN",
    expertiseDescription: language === "en"
      ? "Our team of experts is highly trained in all areas of international trade"
      : "Nuestro equipo de expertos está altamente capacitado en todas las áreas del comercio internacional",
    expertiseAreas: [
      {
        icon: BookOpen,
        title: language === "en" ? "International Regulations" : "Normativa Internacional",
        items: language === "en"
          ? ["WTO", "Trade Agreements", "International Treaties"]
          : ["OMC", "Acuerdos Comerciales", "Tratados Internacionales"],
      },
      {
        icon: GanttChartSquare,
        title: language === "en" ? "Process Management" : "Gestión de Procesos",
        items: language === "en"
          ? ["Import", "Export", "Customs Transit"]
          : ["Importación", "Exportación", "Tránsito Aduanero"],
      },
      {
        icon: AlertCircle,
        title: language === "en" ? "Risk Prevention" : "Prevención de Riesgos",
        items: language === "en" ? ["Audits", "Contingencies", "Action Plans"] : ["Auditorías", "Contingencias", "Planes de Acción"],
      },
      {
        icon: BadgeCheck,
        title: language === "en" ? "Certifications" : "Certificaciones",
        items: language === "en" ? ["OEA", "BASC", "ISO 9001"] : ["OEA", "BASC", "ISO 9001"],
      },
    ],
    cta: {
      title: language === "en"
        ? "Need specialized customs advice?"
        : "¿Necesita asesoría especializada en temas aduaneros?",
      description: language === "en"
        ? "Our team of experts is ready to help you optimize your international trade operations."
        : "Nuestro equipo de expertos está listo para ayudarle a optimizar sus operaciones de comercio exterior",
      button: language === "en" ? "Contact a Specialist" : "Contactar un Especialista",
    },
  }

  return (
    <div className={`relative w-full ${montserrat.className}`}>
      <Header language={language} setLanguage={setLanguage} />
      <HeroSection language={language} />
      <InteractiveBackground />

      <div className="relative z-10">
        <Features language={language} />

        <motion.section
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          className="py-24 relative bg-gradient-to-b from-white via-gray-50/50 to-white"
        >
          <div className="container mx-auto px-4 relative">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.05 }}
                transition={{ duration: 1 }}
                className="absolute -right-1/4 top-0 w-[600px] h-[600px] bg-[#29A6DF]/30 rounded-full blur-[128px]"
              />
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.05 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="absolute -left-1/4 bottom-0 w-[600px] h-[600px] bg-[#7FC9EC]/30 rounded-full blur-[128px]"
              />
            </div>

            <div className="relative grid lg:grid-cols-2 gap-12 items-center">
              <motion.div variants={itemVariants} className="relative h-[600px] order-2 lg:order-1">
                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.pexels.com/photos/7019311/pexels-photo-7019311.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                    alt="Profesionales de logística inspeccionando instalaciones"
                    fill
                    style={{ objectFit: "cover" }}
                    className="transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F4B66]/40 to-transparent" />
                </div>
                <motion.div
                  initial={{ x: -100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="absolute -left-4 top-1/4 max-w-[200px]"
                >
                  <div className="bg-white/90 backdrop-blur-lg p-4 rounded-lg shadow-xl">
                    <div className="text-[#29A6DF] font-bold text-lg mb-1">15+ {language === "en" ? "Years" : "Años"}</div>
                    <div className="text-gray-600 text-sm">
                      {language === "en"
                        ? "of international logistics experience"
                        : "de experiencia en logística internacional"}
                    </div>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                  className="absolute -right-4 top-2/3 max-w-[200px]"
                >
                  <div className="bg-[#29A6DF]/90 backdrop-blur-lg p-4 rounded-lg shadow-xl">
                    <div className="text-white font-bold text-lg mb-1">500+</div>
                    <div className="text-blue-50 text-sm">
                      {language === "en" ? "Satisfied Clients" : "Clientes Satisfechos"}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
              <motion.div variants={itemVariants} className="space-y-8 order-1 lg:order-2">
                <div className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="inline-block"
                  >
                    <span className="bg-blue-100 text-[#29A6DF] text-sm font-semibold px-4 py-1 rounded-full">
                      {language === "en" ? "Logistics Services" : "Servicios Logísticos"}
                    </span>
                  </motion.div>
                  <h2 className="text-4xl font-bold text-gray-900 leading-tight">
                    {language === "en" ? "Comprehensive Supply Chain" : "Experiencia Integral en"}{" "}
                    <span className="block text-[#29A6DF]">
                      {language === "en" ? "Experience" : "Cadena Logística"}
                    </span>
                  </h2>
                </div>
                <div className="prose prose-lg">
                  <p className="text-gray-600 font-medium text-lg leading-relaxed">
                    {language === "en"
                      ? "Extensive experience in handling all additional services of the supply chain such as customs clearance, warehousing, cargo insurance, labeling and handling hazardous cargo."
                      : "Amplia experiencia en el manejo de servicios adicionales de la cadena logística como agenciamiento aduanero, almacenamiento, seguros para carga, etiquetado de mercancías y manejo de carga peligrosa."}
                  </p>
                </div>
                <div className="grid gap-4">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-6 rounded-xl bg-gradient-to-br from-white to-gray-50 shadow-lg border border-gray-100 transition-all duration-300"
                  >
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {language === "en" ? "Business Challenges" : "Desafíos Empresariales"}
                    </h3>
                    <p className="text-gray-600">
                      {language === "en"
                        ? "Finding the right balance can be challenging. Growth, budgeting, risk mitigation and compliance can distract from broader optimization goals."
                        : "Encontrar el equilibrio adecuado para tu negocio es una tarea complicada. Temas como el crecimiento, la elaboración de presupuestos, la mitigación de riesgos y el cumplimiento pueden llevarle tiempo y distraerlo de los objetivos de optimización más amplios."}
                    </p>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-6 rounded-xl bg-gradient-to-br from-[#29A6DF] to-[#1C89BB] shadow-lg text-white transition-all duration-300"
                  >
                    <h3 className="text-xl font-semibold mb-2">
                      {language === "en" ? "Innovation & Efficiency" : "Innovación y Eficiencia"}
                    </h3>
                    <p className="text-blue-50">
                      {language === "en"
                        ? "It can be difficult to know where to start, what innovations are relevant and how to reduce costs to be more efficient."
                        : "Puede ser difícil saber por dónde empezar, qué innovaciones son relevantes para tu negocio y cómo disminuir costos en tu logística para ser más eficientes en la cadena de suministro."}
                    </p>
                  </motion.div>
                </div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
                   <Link href="/some-other-page" className="group relative inline-flex items-center justify-center px-8 py-3 font-bold text-white bg-[#29A6DF] rounded-lg overflow-hidden transition-all duration-300 hover:bg-[#1C89BB]">
                     <span className="relative z-10">{t.hero.button}</span>
                     <div className="absolute inset-0 bg-gradient-to-r from-[#54B7E5] to-[#29A6DF] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                     <div className="absolute right-0 -mr-4 w-8 h-32 bg-white/20 rotate-12 transform translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                   </Link>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.section>
        <motion.section
          ref={ref}
          variants={sectionVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="py-16 bg-gray-50 bg-opacity-95"
        >
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div variants={itemVariants} className="space-y-8">
                <h2 className="text-3xl font-bold text-[#0F4B66]">{t.benefitsTitle}</h2>
                <div className="space-y-4">
                  {t.benefitsItems.map((benefit, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      <div className="bg-blue-100 p-3 rounded-full">
                        <benefit.icon className="w-6 h-6 text-[#29A6DF]" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1">{benefit.title}</h3>
                        <p className="text-gray-600">{benefit.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              <motion.div variants={itemVariants} className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://ankerweb.s3.us-east-1.amazonaws.com/consultancy.webp"
                  alt="Customs Consulting Services"
                  fill
                  style={{ objectFit: "cover" }}
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F4B66]/80 via-[#0F4B66]/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { number: "15+", label: language === "en" ? "Years Experience" : "Años de Experiencia" },
                      { number: "500+", label: language === "en" ? "Satisfied Clients" : "Clientes Satisfechos" },
                      { number: "1000+", label: language === "en" ? "Successful Cases" : "Casos Exitosos" },
                      { number: "24/7", label: language === "en" ? "Support Available" : "Soporte Disponible" },
                    ].map((stat, index) => (
                      <div key={index} className="text-center">
                        <div className="text-2xl font-bold text-white mb-1">{stat.number}</div>
                        <div className="text-sm text-blue-100">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          className="py-16 bg-gradient-to-br from-[#0f4b66] via-[#166A91] to-[#0f4b66]"
        >
          <div className="container mx-auto px-4">
            <motion.div variants={itemVariants} className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">{t.expertiseTitle}</h2>
              <p className="text-blue-100 max-w-2xl mx-auto">{t.expertiseDescription}</p>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.expertiseAreas.map((area, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  transition={{ delay: 0.2 * index }}
                  className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20"
                  whileHover={{ y: -5 }}
                >
                  <area.icon className="w-12 h-12 text-[#7FC9EC] mb-4" aria-hidden="true" />
                  <h3 className="text-xl font-bold text-white mb-4">{area.title}</h3>
                  <ul className="space-y-2">
                    {area.items.map((item, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-blue-100">
                        <CheckCircle2 className="w-4 h-4 text-[#7FC9EC]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          className="py-16 bg-gray-50 bg-opacity-95"
        >
          <div className="container mx-auto px-4">
              <div className="bg-[#1C89BB] rounded-2xl p-8 md:p-12">
                <div className="max-w-3xl mx-auto text-center">
                  <h2 className="text-3xl font-bold text-white mb-6">{t.cta.title}</h2>
                  <p className="text-blue-100 mb-8">{t.cta.description}</p>
                  {/* Replace Link with an anchor tag for WhatsApp */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-block" // Keep this for motion effects
                  >
                    <a // Changed from Link to a
                      href="https://wa.me/3011264653?text=Hola%20me%20gustar%C3%ADa%20saber%20m%C3%A1s%20informaci%C3%B3n" // WhatsApp link
                      target="_blank" // Open in new tab
                      rel="noopener noreferrer" // Security measure
                      className="bg-white text-[#29A6DF] font-bold py-3 px-8 rounded-lg hover:bg-blue-50 transition-colors inline-block" // Keep existing styles
                    >
                      {t.cta.button}
                    </a>
                  </motion.div>
                </div>
              </div>
            </div>
        </motion.section>

        <Footer language={language} />
      </div>
      {/* Botón flotante de WhatsApp */}
      <WhatsAppButton language={language} />
    </div>
  )
}