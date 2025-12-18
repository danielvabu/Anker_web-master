"use client"
import React, { useEffect, useState } from "react"
import { motion, Variants } from "framer-motion"
import { FileText, Award, Shield, Download, Eye } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
}

interface CardData {
  title: string;
  pdfLink: string;
  icon?: React.ReactNode;
}

interface CertificationData {
  title: string;
  image: string;
  alt: string;
  url: string;
}

const LegalDocuments: React.FC = () => {
  const [language, setLanguage] = useState<"en" | "es">("es")

  useEffect(() => {
    const userLang = navigator.language
    if (userLang.startsWith("en")) {
      setLanguage("en")
    }
  }, [])

  // Documentos de notas de servicio
  const serviceNotes: CardData[] = [
    { title: "CONDICIONES CONTRACTUALES", pdfLink: "https://ankerweb.s3.us-east-1.amazonaws.com/Notas+al+servicio/Condiciones+contractuales+Anker+2025.pdf", icon: <FileText className="w-5 h-5" /> },
    { title: "Notas de las cotizaciones FCL", pdfLink: "https://ankerweb.s3.us-east-1.amazonaws.com/Notas+al+servicio/Notas+de+las+cotizaciones+Anker+FCL+2025.pdf", icon: <FileText className="w-5 h-5" /> },
    { title: "Notas de las cotizaciones LCL", pdfLink: "https://ankerweb.s3.us-east-1.amazonaws.com/Notas+al+servicio/Notas+de+las+cotizaciones+Anker+LCL+2025.pdf", icon: <FileText className="w-5 h-5" /> },
    { title: "NOTAS COTIZACIONES ALMACENAMIENTO", pdfLink: "https://ankerweb.s3.us-east-1.amazonaws.com/Notas+al+servicio/NOTAS+COTIZACIONES+ALMACENAMIENTO.pdf", icon: <FileText className="w-5 h-5" /> },
    { title: "NOTAS COTIZACIONES CARGA BREAK BULK", pdfLink: "https://ankerweb.s3.us-east-1.amazonaws.com/Notas+al+servicio/NOTAS+COTIZACIONES+CARGA+BREAK+BULK.pdf", icon: <FileText className="w-5 h-5" /> },
    { title: "NOTAS COTIZACIONES TRANSPORTE OTM", pdfLink: "https://ankerweb.s3.us-east-1.amazonaws.com/Notas+al+servicio/NOTAS+COTIZACIONES+TRANSPORTE+OTM.pdf", icon: <FileText className="w-5 h-5" /> },
    { title: "NOTAS COTIZACIONES TRANSPORTE TERRESTRE", pdfLink: "https://ankerweb.s3.us-east-1.amazonaws.com/Notas+al+servicio/NOTAS+COTIZACIONES+TRANSPORTE+TERRESTRE.pdf", icon: <FileText className="w-5 h-5" /> },
    { title: "NOTAS DE SERVICIO DEPÓSITOS ADUANEROS", pdfLink: "https://ankerweb.s3.us-east-1.amazonaws.com/Notas+al+servicio/NOTAS+DE+SERVICIO+DEP%C3%93SITOS+ADUANEROS.pdf", icon: <FileText className="w-5 h-5" /> },
  ]

  // Certificaciones
  const certifications: CertificationData[] = [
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

  // Documentos del sistema de gestión
  const managementDocs: CardData[] = [
    { 
      title: language === "en" ? "MANAGEMENT SYSTEM" : "SISTEMA DE GESTIÓN", 
      pdfLink: "https://ankerweb.s3.us-east-1.amazonaws.com/acreditaciones/Politica+de+calidad+y+seguridad+firmada+(2).pdf",
      icon: <Shield className="w-5 h-5" />
    },
    { 
      title: language === "en" ? "DATA TREATMENT POLICY" : "POLÍTICA DE TRATAMIENTO DE DATOS", 
      pdfLink: "https://ankerweb.s3.us-east-1.amazonaws.com/acreditaciones/TRATAMIENTO+DE+DATOS+PERSONALES+V.02.pdf",
      icon: <Shield className="w-5 h-5" />
    },
    { 
      title: language === "en" ? "OCCUPATIONAL HEALTH AND SAFETY" : "SEGURIDAD Y SALUD EN EL TRABAJO", 
      pdfLink: "https://ankerweb.s3.us-east-1.amazonaws.com/acreditaciones/Politica+SST_firmada+(2).pdf",
      icon: <Shield className="w-5 h-5" />
    },
  ]

  return (
    <div className="p-6 space-y-8">
      {/* Header Section */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          {language === "en" ? "Legal Documentation" : "Documentación Legal"}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          {language === "en"
            ? "Complete documentation including certifications, service conditions and policies"
            : "Documentación completa incluyendo certificaciones, condiciones de servicio y políticas"}
        </p>
        
        {/* Language Toggle */}
        <div className="flex justify-center mt-4">
          <div className="bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
            <button
              onClick={() => setLanguage("es")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                language === "es"
                  ? "bg-[#0F4B66] text-white"
                  : "text-gray-600 dark:text-gray-400 hover:text-[#0F4B66] dark:hover:text-[#1C89BB]"
              }`}
            >
              Español
            </button>
            <button
              onClick={() => setLanguage("en")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                language === "en"
                  ? "bg-[#0F4B66] text-white"
                  : "text-gray-600 dark:text-gray-400 hover:text-[#0F4B66] dark:hover:text-[#1C89BB]"
              }`}
            >
              English
            </button>
          </div>
        </div>
      </motion.div>

      {/* Service Notes Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-2xl text-[#0F4B66] dark:text-[#1C89BB] flex items-center gap-2">
              <FileText className="w-6 h-6" />
              {language === "en" ? "Service Conditions and Notes" : "Condiciones y Notas de Servicio"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {serviceNotes.map((doc, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: index * 0.1 }}
                  className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-all duration-300 hover:border-[#1C89BB] dark:hover:border-[#1C89BB] bg-white dark:bg-gray-800"
                >
                  <div className="flex items-start gap-3 mb-4">
                    <div className="text-[#1C89BB] mt-1">
                      {doc.icon}
                    </div>
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 flex-1 leading-tight">
                      {doc.title}
                    </h3>
                  </div>
                  <a
                    href={doc.pdfLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full"
                  >
                    <Button size="sm" className="w-full bg-[#1C89BB] hover:bg-[#166A91] text-white">
                      <Eye className="w-4 h-4 mr-2" />
                      {language === "en" ? "View" : "Ver"}
                    </Button>
                  </a>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.section>

      {/* Certifications Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-2xl text-[#0F4B66] dark:text-[#1C89BB] flex items-center gap-2">
              <Award className="w-6 h-6" />
              {language === "en" ? "Certifications and Accreditations" : "Certificaciones y Acreditaciones"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: index * 0.1 }}
                  className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-all duration-300 hover:border-[#1C89BB] dark:hover:border-[#1C89BB] text-center bg-white dark:bg-gray-800"
                >
                  <Link href={cert.url}>
                    <div className="w-32 h-32 relative mx-auto mb-4 hover:scale-105 transition-transform duration-300">
                      <Image
                        src={cert.image || "/placeholder.svg"}
                        alt={cert.alt}
                        fill
                        style={{ objectFit: "contain" }}
                        className="rounded-lg"
                      />
                    </div>
                  </Link>
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
                    {cert.title}
                  </h3>
                  {cert.title !== "Resolución DIAN ACI 463" && (
                    <Link href={cert.url} className="block w-full">
                      <Button size="sm" className="w-full bg-[#0F4B66] hover:bg-[#1C89BB] text-white">
                        <Download className="w-4 h-4 mr-2" />
                        {language === "en" ? "Download" : "Descargar"}
                      </Button>
                    </Link>
                  )}
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.section>

      {/* Management System Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-2xl text-[#0F4B66] dark:text-[#1C89BB] flex items-center gap-2">
              <Shield className="w-6 h-6" />
              {language === "en" ? "Policies and Management System" : "Políticas y Sistema de Gestión"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {managementDocs.map((doc, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: index * 0.1 }}
                  className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-all duration-300 hover:border-[#1C89BB] dark:hover:border-[#1C89BB] text-center bg-white dark:bg-gray-800"
                >
                  <div className="flex justify-center mb-4">
                    <div className="text-[#1C89BB]">
                      {doc.icon}
                    </div>
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">
                    {doc.title}
                  </h3>
                  <Link href={doc.pdfLink}>
                    <Button size="sm" className="w-full bg-[#0F4B66] hover:bg-[#1C89BB] text-white">
                      <FileText className="w-4 h-4 mr-2" />
                      {language === "en" ? "View Policy" : "Ver Política"}
                    </Button>
                  </Link>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.section>
    </div>
  )
}

export default LegalDocuments
