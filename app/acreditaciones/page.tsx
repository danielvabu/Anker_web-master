"use client"
import { motion, useScroll, useTransform, Variants } from "framer-motion"
import { Montserrat } from "next/font/google"
import { FileText } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useRef, useState, useEffect } from "react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"

const montserrat = Montserrat({ subsets: ["latin"] })

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeInOut",
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

// Componente decorativo para añadir elementos visuales elegantes
const DecorativeElement = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1C89BB]/10 rounded-full blur-3xl" />
    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#0F4B66]/10 rounded-full blur-3xl" />
  </div>
)

// Componente para el efecto de brillo en hover
const ShineEffect = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-700">
    <div className="absolute top-0 -left-[100%] w-[200%] h-full bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 group-hover:animate-shine" />
  </div>
)

export default function Reconocimientos() {
  const targetRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])

  // Language state based on browser preference with toggle support
  const [language, setLanguage] = useState<"en" | "es">("es")
  useEffect(() => {
    const userLang = navigator.language
    if (userLang.startsWith("en")) {
      setLanguage("en")
    }
  }, [])

  const certifications = [
    {
      title: "ISO 28000:2022",
      image: "https://ankerweb.s3.us-east-1.amazonaws.com/BERAU-VERITAS-2022.webp",
      alt: "ISO 28000:2022 Bureau Veritas Certification",
      url: "https://ankerweb.s3.us-east-1.amazonaws.com/acreditaciones/ANKER_LOGISTICA_Y_CARGA_ISO+28K_22.pdf",
    },
    {
      title: "ISO 9001:2015",
      image: "https://ankerweb.s3.us-east-1.amazonaws.com/ISO_9001-2015-ANKER.webp",
      alt: "ISO 9001:2015 Bureau Veritas Certification",
      url: "https://ankerweb.s3.us-east-1.amazonaws.com/acreditaciones/ANKER+LOGISTICA+Y+CARGA+S.A.S+9K.pdf",
    },
    {
      title: "Resolución DIAN ACI 463",
      image: "https://ankerweb.s3.us-east-1.amazonaws.com/resolucion_dian_ACI.webp",
      alt: "Resolución DIAN ACI 463",
      url: "/documentacion/resolucion-dian-aci-463",
    },
    {
      title: "Project Cargo Network",
      image: "https://ankerweb.s3.us-east-1.amazonaws.com/Logo-1-2.webp",
      alt: "Project Cargo Network",
      url: "https://ankerweb.s3.us-east-1.amazonaws.com/acreditaciones/PCN_compressed.pdf",
    },
    {
      title: "IATA",
      image: "https://ankerweb.s3.us-east-1.amazonaws.com/IATA-2.webp",
      alt: "IATA Certification",
      url: "https://ankerweb.s3.us-east-1.amazonaws.com/acreditaciones/Certificate+IATA+2024.pdf",
    },
  ]

  return (
    <div className={`min-h-screen bg-gray-50 ${montserrat.className}`}>
      <Header language={language} setLanguage={setLanguage} />
      {/* Hero Section con Parallax */}
      <motion.section
        style={{ y }}
        className="relative py-20 bg-gradient-to-br from-[#0F4B66] via-[#166A91] to-[#1C89BB] overflow-hidden"
      >
        <DecorativeElement />
        <div className="absolute inset-0 bg-[url('/placeholder.svg')] opacity-10 bg-cover bg-center" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              {language === "en" ? "CERTIFICATIONS" : "RECONOCIMIENTOS"}
            </h1>
            <p className="text-xl text-[#7FC9EC] font-light">
              {language === "en"
                ? "Our commitment to excellence backed by international certifications"
                : "Nuestro compromiso con la excelencia respaldado por certificaciones internacionales"}
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Certifications Grid con animaciones mejoradas */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-16 bg-white relative"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#0F4B66] text-center mb-12">
          {language === "en"
            ? "Accreditations and Recognitions"
            : "Acreditaciones y reconocimientos"}
        </h2>
        <DecorativeElement />
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.6,
                      delay: index * 0.2,
                      ease: "easeOut",
                    },
                  },
                }}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.3 },
                }}
                className="group relative bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500"
              >
                <ShineEffect />
                <div className="p-6 flex flex-col items-center relative z-10">
                <Link href={cert.url}>
                    <div className="w-48 h-48 relative mb-6 transform transition-transform duration-500 group-hover:scale-105">
                      <Image
                        src={cert.image || "/placeholder.svg"}
                        alt={cert.alt}
                        fill
                        style={{ objectFit: "contain" }}
                        className="rounded-lg"
                      />
                    </div>
                  </Link>
                  {cert.title !== "Resolución DIAN ACI 463" && (
                    <Link href={cert.url}>
                      <Button className="w-full bg-[#0F4B66] hover:bg-[#1C89BB] text-white transition-all duration-300 transform group-hover:-translate-y-1">
                        <FileText className="w-4 h-4 mr-2" />
                        {language === "en" ? "VIEW DOCUMENTATION" : "VER LA DOCUMENTACIÓN"}
                      </Button>
                    </Link>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Management System Section con efectos mejorados */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-16 bg-gray-50 relative"
      >
        <DecorativeElement />
        <div className="container mx-auto px-4">
          <motion.div variants={itemVariants} className="max-w-4xl mx-auto space-y-12">
            {/* Sistema de Gestión */}
            <div className="group bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
              <ShineEffect />
              <h2 className="text-3xl md:text-4xl font-bold text-[#0F4B66] text-center mb-6 relative z-10">
                {language === "en" ? "MANAGEMENT SYSTEM" : "SISTEMA DE GESTIÓN"}
              </h2>
              <div className="mt-6">
                <Link href="https://ankerweb.s3.us-east-1.amazonaws.com/acreditaciones/Politica+de+calidad+y+seguridad+firmada+(2).pdf">
                  <Button className="w-full bg-[#0F4B66] hover:bg-[#1C89BB] text-white">
                    <FileText className="w-4 h-4 mr-2" />
                    {language === "en" ? "VIEW DOCUMENTATION" : "VER LA DOCUMENTACIÓN"}
                  </Button>
                </Link>
              </div>
            </div>

            {/* Data Treatment Section */}
            <div className="group bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
              <ShineEffect />
              <h2 className="text-3xl font-bold text-[#0F4B66] text-center mb-6">
                {language === "en" ? "DATA TREATMENT" : "TRATAMIENTO DE DATOS"}
              </h2>
              <h3 className="text-2xl font-bold text-[#1C89BB] mb-6">
                {language === "en" ? "POLICY" : "POLÍTICA"}
              </h3>
              <Link href="https://ankerweb.s3.us-east-1.amazonaws.com/acreditaciones/TRATAMIENTO+DE+DATOS+PERSONALES+V.02.pdf">
                <Button className="w-full bg-[#0F4B66] hover:bg-[#1C89BB] text-white">
                  <FileText className="w-4 h-4 mr-2" />
                  {language === "en" ? "VIEW DOCUMENTATION" : "VER LA DOCUMENTACIÓN"}
                </Button>
              </Link>
            </div>

            {/* Occupational Health and Safety Section */}
            <div className="group bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
              <ShineEffect />
              <h2 className="text-3xl font-bold text-[#0F4B66] text-center mb-6">
                {language === "en"
                  ? "OCCUPATIONAL HEALTH AND SAFETY"
                  : "SEGURIDAD Y SALUD EN EL TRABAJO"}
              </h2>
              <div className="mt-6">
                <Link href="https://ankerweb.s3.us-east-1.amazonaws.com/acreditaciones/Politica+SST_firmada+(2).pdf">
                  <Button className="w-full bg-[#0F4B66] hover:bg-[#1C89BB] text-white">
                    <FileText className="w-4 h-4 mr-2" />
                    {language === "en" ? "VIEW DOCUMENTATION" : "VER LA DOCUMENTACIÓN"}
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Estilos globales necesarios */}
      <style jsx global>{`
        @keyframes shine {
          0% {
            transform: translateX(-100%) skewX(-12deg);
          }
          100% {
            transform: translateX(100%) skewX(-12deg);
          }
        }

        .animate-shine {
          animation: shine 1.5s ease-in-out infinite;
        }
      `}</style>
      <Footer language={language} />
    </div>
  )
}