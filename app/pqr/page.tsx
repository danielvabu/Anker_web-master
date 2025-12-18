"use client"

import { useState, useEffect } from "react"
import { motion, Variants } from "framer-motion"
import { Montserrat } from "next/font/google"
import { CheckCircle2 } from "lucide-react"
// Removed unused icons: User, Building2, Mail, Phone, Hash, FileSpreadsheet, Ship, FileTextIcon as FileText2
// Removed: useInView from "react-intersection-observer" since it was unused
import Footer from "@/components/Footer"
import Header from "@/components/Header"

// Removed: unused function LucideIcon

const montserrat = Montserrat({ subsets: ["latin"] })

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export default function PQRPage() {
  const [language, setLanguage] = useState<"en" | "es">("es")

  useEffect(() => {
    const userLang = navigator.language
    if (userLang.startsWith("en")) {
      setLanguage("en")
    }
  }, [])

  const t = {
    heroBadge:
      language === "en" ? "Experience Management System" : "Sistema de Gestión de Experiencia",
    heroHeading:
      language === "en"
        ? "Unified PQR Request Form"
        : "Formato Único de Peticiones PQR",
    heroSubheading:
      language === "en"
        ? "Select the department for your Request, Complaint, or Claim to help us improve our services."
        : "Seleccione el área por la cual desea realizar una Petición, Queja o Reclamación para mejorar nuestros servicios",
    satisfactionButton:
      language === "en" ? "PQR Forms" : "Formulario PQR's",
    infoMessage:
      language === "en"
        ? "For Anker, all the information you provide is very important and helps us improve."
        : "Para Anker toda la información que puedas darnos es muy importante y nos ayuda a mejorar.",
  }
  return (
    <div className={`relative w-full min-h-screen ${montserrat.className} bg-[#0B384D]`}>
      <Header language={language} setLanguage={setLanguage} />
      <section className="h-[90vh] relative flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
            <source
              src="https://videos.pexels.com/video-files/1851190/1851190-uhd_2560_1440_24fps.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B384D]/80 via-[#0B384D]/70 to-[#0B384D]" />
          <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-center opacity-20"></div>
          <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-[#1EA1DB]/10 blur-[100px]"></div>
          <div className="absolute bottom-1/3 right-1/3 w-96 h-96 rounded-full bg-[#167AA5]/10 blur-[120px]"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-4xl mx-auto">
            <motion.div
              variants={fadeInUp}
              className="inline-block px-4 py-1 mb-6 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-[#1EA1DB]"
            >
              {t.heroBadge}
            </motion.div>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-bold mb-6 text-white leading-tight">
              {t.heroHeading}
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl mb-10 text-white/80 max-w-2xl mx-auto">
              {t.heroSubheading}
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-4">
              <motion.a
                href="https://www.sgestion.co/sg_panel/pqrv2.php?emp=sg_anker"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#167AA5] to-[#1EA1DB] text-white px-6 py-3 rounded-xl flex items-center gap-2 font-medium shadow-lg shadow-[#1EA1DB]/20 transition-all duration-300"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>{t.satisfactionButton}</span>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>
      <motion.section
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative py-16 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#167AA5] to-[#1EA1DB] opacity-90"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-white/10 blur-[50px]"></div>
          <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-white/10 blur-[70px]"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md p-10 rounded-3xl border border-white/20"
          >
            <motion.p className="text-2xl md:text-3xl font-medium text-white text-center leading-relaxed">
              {t.infoMessage}
            </motion.p>
          </motion.div>
        </div>
      </motion.section>
      <Footer language={language} />
    </div>
  )
}