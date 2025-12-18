"use client"
import { motion, Variants } from "framer-motion"
import Image from "next/image"
import { Ship, Plane, Truck, FileText } from "lucide-react"

// Animation variants
const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
}

// Define props interface
interface ReconocimientosProps {
  language: "en" | "es";
  // setLanguage is not directly used here but passed for consistency if needed later
  setLanguage: (lang: "en" | "es") => void;
}

export default function Reconocimientos({ language }: ReconocimientosProps) {
  // Define service data with translations
  const services = [
    {
      icon: Ship,
      title: { en: "NVOCC", es: "NVOCC" },
      description: {
        en: "Import and Export Maritime Consolidation",
        es: "Consolidación Marítima de Importación y Exportación",
      },
    },
    {
      icon: Plane,
      title: { en: "AIR", es: "Aéreo" },
      description: {
        en: "Import and Export Air Consolidation",
        es: "Consolidación Aérea de Importación y exportación",
      },
    },
    {
      icon: Truck,
      title: { en: "TRUCK", es: "Terrestre" },
      description: {
        en: "Goods Movement for OTM - DTA Trip Cargo",
        es: "Movimiento de Mercancías para Carga de Viaje OTM - DTA",
      },
    },
    {
      icon: FileText,
      title: { en: "SERVICE", es: "Servicios" },
      description: {
        en: "All Additional Services in the Logistics Chain",
        es: "Todos los Servicios Adicionales en la Cadena Logística",
      },
    },
  ];

  // Define accreditation data with translations for alt text
  const accreditations = [
    { src: "https://ankerweb.s3.us-east-1.amazonaws.com/Logo-1-2.webp", alt: { en: "Project Cargo Network", es: "Project Cargo Network" } },
    { src: "https://ankerweb.s3.us-east-1.amazonaws.com/Logo-3.webp", alt: { en: "Neptune", es: "Neptune" } },
    { src: "https://ankerweb.s3.us-east-1.amazonaws.com/resolucion_dian_ACI.webp", alt: { en: "DIAN Resolution", es: "Resolución DIAN ACI" } },
    { src: "https://ankerweb.s3.us-east-1.amazonaws.com/IATA-2.webp", alt: { en: "IATA", es: "IATA" } },
    { src: "https://ankerweb.s3.us-east-1.amazonaws.com/Logo-2+(1).webp", alt: { en: "CGLI", es: "CGLI" } },
    { src: "https://ankerweb.s3.us-east-1.amazonaws.com/brand-logo-black.webp", alt: { en: "Global Air Cargo", es: "Global Air Cargo" } },
  ];

  return (
    <>
      {/* Services Grid Section */}
      <motion.section variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          {/* Services Grid */}
          <motion.div
            variants={itemVariants}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.map((service, index) => (
              <motion.div
                key={service.title.es} // Use a consistent key
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 * index }}
                className="bg-white p-6 rounded-lg text-center shadow-lg"
                style={{ color: "#1C89BB" }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex justify-center mb-4">
                  <service.icon size={48} />
                </div>
                <h3 className="text-xl font-bold mb-2">{service.title[language]}</h3>
                <p className="text-sm">{service.description[language]}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Accreditations Section */}
      <motion.section variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-center text-[#1C89BB] mb-12">
            {language === 'en' ? 'ACCREDITATIONS AND RECOGNITIONS' : 'ACREDITACIONES Y RECONOCIMIENTOS'}
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center"
          >
            {accreditations.map((accreditation, index) => (
               <motion.div
                 key={index}
                 variants={itemVariants}
                 initial="hidden"
                 whileInView="visible"
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: index * 0.1 }}
               >
                <Image
                  src={accreditation.src}
                  alt={accreditation.alt[language]}
                  width={150}
                  height={80}
                  className="object-contain h-20"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Service Conditions Banner */}
      <motion.section variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-[#1C89BB] py-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
          <motion.h2 variants={itemVariants} className="text-2xl md:text-3xl font-bold text-white mb-4 md:mb-0 text-center md:text-left">
            {language === 'en' ? 'SERVICE NOTES AND CONDITIONS' : 'NOTAS Y CONDICIONES AL SERVICIO'}
          </motion.h2>
          <motion.a
            variants={itemVariants}
            href="/notas_servicio" // Consider making this link dynamic if the target page is also translated
            className="inline-flex items-center justify-center px-6 py-2 bg-white text-[#1C89BB] font-semibold rounded-md hover:bg-gray-100 transition-colors"
          >
            {language === 'en' ? 'View Documentation' : 'Ver Documentación'}
          </motion.a>
        </div>
      </motion.section>
    </>
  );
}