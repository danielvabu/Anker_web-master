"use client"
import React, { useEffect, useRef, useState } from "react"
import { motion, useAnimation, useScroll, useTransform, Variants } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Montserrat } from "next/font/google"
import Header from "@/components/Header" // Assuming Header accepts language and setLanguage
import Footer from "@/components/Footer" // Assuming Footer accepts language
import WhatsAppButton from "@/components/whatsapp" // Assuming WhatsAppButton accepts language
import {
  Users, Award, Globe, MapPin, Check, Truck, Plane, ConeIcon as Crane, FileText, ArrowRight, Shield, Calendar, Map, PackageOpen, Lock, Anchor, Phone,
} from "lucide-react"
import Image from "next/image"
import BannerOficinas from "@/components/banner-oficinas";

const montserrat = Montserrat({ subsets: ["latin"] })

interface ServiceCardProps {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  index: number
}

interface LocationInfoProps {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string | React.ReactNode  // Modified to accept both string and JSX
  index: number
}

interface BenefitProps {
  text: string;
  icon: React.ComponentType<{ className?: string }>;
}

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon: Icon, title, description, index }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.03 }}
      className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 relative overflow-hidden"
    >
      <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#1C89BB]/5 rounded-full" />
      <div className="absolute right-10 bottom-10 w-20 h-20 bg-[#1C89BB]/5 rounded-full" />
      <div className="w-16 h-16 bg-[#1C89BB]/10 rounded-full flex items-center justify-center mb-6 relative z-10">
        <Icon className="w-8 h-8 text-[#1C89BB]" />
      </div>
      <h3 className="text-xl font-bold text-[#0F4B66] mb-4 relative z-10">{title}</h3>
      <p className="text-gray-600 relative z-10">{description}</p>
    </motion.div>
  )
}

const LocationInfoCard: React.FC<LocationInfoProps> = ({ icon: Icon, title, description, index }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-md"
    >
      <div className="bg-[#1C89BB]/10 p-3 rounded-full">
        <Icon className="w-6 h-6 text-[#1C89BB]" />
      </div>
      <div>
        <h3 className="text-lg font-bold text-[#0F4B66] mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </motion.div>
  )
}

const WavyBackground: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden">
    <svg
      className="absolute bottom-0 left-0 w-full"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
    >
      <path
        fill="#1C89BB"
        fillOpacity="0.1"
        d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
      ></path>
    </svg>
    <svg
      className="absolute bottom-0 left-0 w-full"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
    >
      <path
        fill="#1C89BB"
        fillOpacity="0.2"
        d="M0,288L48,272C96,256,192,224,288,213.3C384,203,480,213,576,229.3C672,245,768,267,864,261.3C960,256,1056,224,1152,213.3C1248,203,1344,213,1392,218.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
      ></path>
    </svg>
  </div>
)

const OficinaCostaRica: React.FC = () => {
  // 1. Configuración Inicial
  const [language, setLanguage] = useState<"en" | "es">("es")
  const controls = useAnimation()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] })

  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.8])
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100])

  // 1. Detección automática del idioma del navegador
  useEffect(() => {
    const userLang = navigator.language
    if (userLang.startsWith("en")) {
      setLanguage("en")
    }
  }, [])

  useEffect(() => {
    // The component ref (`ref` from useInView) needs to be assigned
    // to the section you want to trigger the animation.
    // It's currently assigned to the "Nuestra Oficina en Costa Rica" section.
    if (inView) {
      controls.start("visible")
    }
  }, [controls, inView])

  // 4. Traducción de Datos Estructurados
  const locationData: Omit<LocationInfoProps, "index">[] = language === "en"
      ? [
          { icon: MapPin, title: "Address", description: "San Jose, nunciatura rorhmoser, 50 mt norte de Euromobilia." },
          { icon: Users, title: "Team", description: "Over 10 professionals specialized in international logistics" },
          { icon: Globe, title: "Coverage", description: "Services throughout Costa Rica and Central America" },
          { icon: Phone, title: "Contact", description: <>Phone: (+506) 400 172 36. Opt: 4. Ext: 3001 - 3002 - 3003<br /><br />Cell: (+506) 7054 1012<br /><br />Email: supervisor.cr@ankerlogistica.com</> },
        ]
      : [
          { icon: MapPin, title: "Dirección", description: "San Jose, nunciatura rorhmoser, 50 mt norte de Euromobilia." },
          { icon: Users, title: "Equipo", description: "Más de 10 profesionales especializados en logística internacional" },
          { icon: Globe, title: "Cobertura", description: "Servicios en todo Costa Rica y Centroamérica" },
          { icon: Phone, title: "Contacto", description: <>Teléfono: (+506) 400 172 36. Opc: 4. Ext: 3001 - 3002 - 3003<br /><br />Celular: (+506) 7054 1012<br /><br />Correo: supervisor.cr@ankerlogistica.com</> },
        ];

  const ventajas = language === "en"
    ? [
        {
          title: "Strategic Location",
          items: [
            "Direct access to major ports on the Atlantic and Pacific.",
            "Connection to the main airports in the region.",
            "Air hub with connections to all of Latin America, North America, and Europe.",
          ],
        },
        {
          title: "Commercial Advantages",
          items: [
            "Access to free trade zones and industrial parks.",
            "International financial system with over 80 established banks.",
            "Free trade agreements with major world economies.",
          ],
        },
        {
          title: "Infrastructure",
          items: [
            "Modern facilities with state-of-the-art technology.",
            "Real-time tracking systems.",
            "Warehouses with temperature control and 24/7 security.",
          ],
        },
      ]
    : [
        {
          title: "Ubicación Estratégica",
          items: [
            "Acceso directo a los principales puertos del Atlántico y el Pacífico.",
            "Conexión con los principales aeropuertos de la región.",
            "Hub aéreo con conexiones a toda América Latina, Norteamérica y Europa.",
          ],
        },
        {
          title: "Ventajas Comerciales",
          items: [
            "Acceso a zonas francas y parques industriales.",
            "Sistema financiero internacional con más de 80 bancos establecidos.",
            "Tratados de libre comercio con las principales economías mundiales.",
          ],
        },
        {
          title: "Infraestructura",
          items: [
            "Instalaciones modernas con tecnología de punta.",
            "Sistemas de seguimiento en tiempo real.",
            "Almacenes con control de temperatura y seguridad 24/7.",
          ],
        },
      ];

  const benefitsData: BenefitProps[] = language === "en"
    ? [
        { text: "Guaranteed Spaces", icon: Shield },
        { text: "Weekly Departures", icon: Calendar },
        { text: "Transits via Costa Rica", icon: Map }, // Updated text
        { text: "Pick Up at all origins", icon: PackageOpen },
        { text: "DOOR TO DOOR Insurance", icon: Lock },
      ]
    : [
        { text: "Espacios Garantizados", icon: Shield },
        { text: "Salidas Semanales", icon: Calendar },
        { text: "Tránsitos Vía Costa Rica", icon: Map }, // Updated text
        { text: "Pick Up en todos los orígenes", icon: PackageOpen },
        { text: "Seguros DOOR TO DOOR", icon: Lock },
      ];

  const servicesData = language === "en"
    ? [
        {
          icon: Truck,
          title: "Land Transport",
          description: "Door-to-door / port-to-port deliveries in LTL and FTL (less than truckload and full truckload).",
        },
        {
          icon: Plane,
          title: "Air Transport",
          description: "Specialized division and team for international air freight for import and export; for your air cargo requiring fast and timely handling.",
        },
        {
          icon: Crane,
          title: "Project Cargo",
          description: "Handling of delicate, hazardous cargo and special transport for oversized and overweight loads.",
        },
        {
          icon: FileText,
          title: "Import and Export Customs",
          description: "Consolidation and deconsolidation, free zone storage, documentation, revalidations, bonded warehouse, open yards for special cargo handling.",
        },
      ]
    : [
        {
          icon: Truck,
          title: "Transporte Terrestre",
          description: "Entregas puerta a puerta / puerto a puerta en LTL y FTL (less than truckload y full truckload).",
        },
        {
          icon: Plane,
          title: "Transporte Aéreo",
          description: "División y equipo especializado en el transporte internacional de fletes aéreos en importación y exportación; para sus cargas aéreas que requieran un manejo rápido y oportuno.",
        },
        {
          icon: Crane,
          title: "Cargas Proyecto",
          description: "Manejo de cargas delicadas, peligrosas y transporte especial para cargas extradimensionadas y extrapesadas.",
        },
        {
          icon: FileText,
          title: "Aduana de Importación y Exportación",
          description: "Consolidación y desconsolidación, almacenamiento en zona libre, documentaciones, revalidaciones, almacén fiscal, patios a cielo abierto para manejo de cargas especiales.",
        },
      ];

  const coreValues = language === "en"
    ? [ "Commitment", "Ethics", "Teamwork", "Quality", "Experience", "Transparency", "Trust" ]
    : [ "Compromiso", "Ética", "Trabajo en equipo", "Calidad", "Experiencia", "Transparencia", "Confianza" ];


  return (
    <div className={`relative w-full ${montserrat.className}`}>
      {/* 2. Configuración de Componentes Compartidos */}
      <Header language={language} setLanguage={setLanguage} />

      {/* 5. Secciones específicas a traducir: Hero */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
            <source src="https://videos.pexels.com/video-files/27971104/12276997_2560_1440_30fps.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-br from-[#0F4B66]/80 via-[#166A91]/80 to-[#1C89BB]/80"></div>
        </div>
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="container mx-auto px-4 z-10 text-center"
        >
          <motion.div initial="hidden" animate="visible" variants={itemVariants} className="max-w-3xl mx-auto">
            <div className="relative inline-block mb-6">
              {/* 3. Traducción de Contenido: Título principal */}
              <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                {language === "en" ? "Freight Forwarder" : "Agente de Carga"}
                <br />
                <span className="text-[#7FC9EC] relative">
                  {language === "en" ? "COSTA RICA" : "COSTA RICA"}
                  <svg
                    className="absolute -bottom-2 left-0 w-full"
                    height="10"
                    viewBox="0 0 200 10"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M0,5 Q50,9 100,5 T200,5" fill="none" stroke="#7FC9EC" strokeWidth="2" />
                  </svg>
                </span>
              </h1>
            </div>
            {/* 3. Traducción de Contenido: Subtítulos y párrafos */}
            <p className="text-xl text-white/90 mb-8">
              {language === "en"
                ? "Comprehensive logistics solutions for your business in Costa Rica and Central America"
                : "Soluciones logísticas integrales para su negocio en Costa Rica y Centroamérica"}
            </p>
            <a
              href="#contacto"
              className="inline-block bg-white text-[#1C89BB] font-bold py-4 px-8 rounded-full hover:bg-[#7FC9EC] hover:text-white transition duration-300 text-lg relative overflow-hidden group"
            >
              {/* 3. Traducción de Contenido: Botones */}
              <span className="relative z-10">
                {language === "en" ? "Contact Us" : "Contáctenos"}
              </span>
              <span className="absolute inset-0 bg-white group-hover:bg-[#7FC9EC] transition-colors duration-300"></span>
              <span className="absolute bottom-0 left-0 w-full h-1 bg-[#7FC9EC] group-hover:bg-white transition-colors duration-300"></span>
            </a>
          </motion.div>
        </motion.div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}>
            <ArrowRight className="w-10 h-10 text-white opacity-50" />
          </motion.div>
        </div>
      </section>

      {/* 5. Secciones específicas a traducir: Nuestra Compañía */}
      <motion.section variants={sectionVariants} initial="hidden" animate="visible" className="py-24 bg-white relative">
        <WavyBackground />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div variants={itemVariants} className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/3 flex justify-center">
                <div className="relative">
                  <div className="w-40 h-40 rounded-full bg-[#1C89BB]/20 flex items-center justify-center">
                    <Anchor className="w-20 h-20 text-[#1C89BB]" />
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-[#7FC9EC]/30"></div>
                  <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full border-2 border-white shadow-md overflow-hidden">
                    <Image
                      src="https://cdn-icons-png.flaticon.com/512/16022/16022039.png" // Costa Rica flag icon
                      alt={language === "en" ? "Costa Rica Flag" : "Bandera de Costa Rica"}
                      width={64}
                      height={64}
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
              <div className="md:w-2/3">
                <h2 className="text-4xl font-bold text-[#0F4B66] mb-8 relative">
                  {language === "en" ? "Our Company" : "Nuestra Compañía"}
                  <span className="absolute -bottom-3 left-0 w-20 h-1 bg-[#1C89BB]"></span>
                </h2>
                <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                  {language === "en"
                    ? "Founded in 2007, we specialize in meeting the needs of the supply chain and its various actors. We manage, coordinate, and supervise the transport of goods nationally and internationally, for both import and export."
                    : "Fundada en 2007, nos especializamos en satisfacer las necesidades de la cadena logística y sus diversos actores. Gestionamos, coordinamos y supervisamos el transporte de mercancías a nivel nacional e internacional, tanto para importación como exportación."}
                </p>
                <p className="text-xl text-gray-700 leading-relaxed">
                  {language === "en"
                    ? "With over a decade of experience, our team of professionals is committed to the economic development of Costa Rica, offering your business an environment of tranquility and satisfaction."
                    : "Con más de una década de experiencia, nuestro equipo de profesionales está comprometido con el desarrollo económico de Costa Rica, ofreciendo a su negocio un entorno de tranquilidad y satisfacción."}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* 5. Secciones específicas a traducir: Conectamos */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        className="py-24 bg-[#1C89BB] relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <svg
            className="absolute top-0 left-0 w-full opacity-10"
            viewBox="0 0 1000 1000"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
          <div className="absolute top-20 left-20 w-40 h-40 rounded-full bg-white opacity-10"></div>
          <div className="absolute bottom-20 right-20 w-60 h-60 rounded-full bg-white opacity-10"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div variants={itemVariants} className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl font-bold mb-12 text-white">
              <span className="relative inline-block">
                {language === "en" ? "WE CONNECT ALL OF AMERICA AND THE CARIBBEAN" : "CONECTAMOS TODO AMÉRICA Y EL CARIBE"}
                <svg
                  className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-40"
                  height="10"
                  viewBox="0 0 200 10"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M0,5 Q50,9 100,5 T200,5" fill="none" stroke="white" strokeWidth="2" />
                </svg>
              </span>
            </h2>
            <div className="space-y-8">
              <p className="text-2xl text-white leading-relaxed">
                {language === "en"
                  ? "Looking for a Freight Forwarder that connects all of America and the Caribbean with weekly import and export services to and from major countries worldwide?"
                  : "¿Busca un Agente de Carga que conecte todo América y el Caribe con servicios semanales de importación y exportación desde y hacia los principales países del mundo?"}
              </p>
              <p className="text-xl text-white/90 leading-relaxed">
                {language === "en"
                  ? "At Anker, we pick up your cargo at the origin and take it wherever you need it, offering optimal transit time."
                  : "En Anker recogemos su carga en origen y la llevamos hasta donde la necesite, ofreciendo un tiempo de tránsito óptimo."}
              </p>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* 5. Secciones específicas a traducir: Beneficios */}
      <motion.section variants={sectionVariants} initial="hidden" animate="visible" className="py-24 bg-white relative">
        <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-gray-100 to-white"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div variants={itemVariants} className="max-w-5xl mx-auto text-center">
            <div className="inline-block relative mb-16">
              <h2 className="text-4xl font-bold text-[#0F4B66] relative z-10">
                {language === "en" ? "Exclusive Benefits for your Cargo" : "Beneficios Exclusivos para su Carga"}
              </h2>
              <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-1/2 h-1 bg-[#1C89BB]"></div>
              <div className="absolute -z-10 -top-6 -left-6 w-20 h-20 bg-[#1C89BB]/10 rounded-full"></div>
              <div className="absolute -z-10 -bottom-6 -right-6 w-16 h-16 bg-[#7FC9EC]/20 rounded-full"></div>
            </div>
            {/* Benefits data is now language-dependent */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
              {benefitsData.map((benefit, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="group flex flex-col items-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-[#1C89BB]/30 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-[#1C89BB] transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  <div className="w-16 h-16 bg-[#1C89BB]/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-[#1C89BB]/20 transition-colors duration-300">
                    {React.createElement(benefit.icon, { className: "w-8 h-8 text-[#1C89BB]" })}
                  </div>
                  <p className="text-[#0F4B66] font-medium text-lg text-center">{benefit.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* 5. Secciones específicas a traducir: Soluciones Logísticas */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        className="py-24 bg-gray-50 relative"
      >
        <div className="container mx-auto px-4 relative z-10">
          <motion.div variants={itemVariants} className="text-center max-w-5xl mx-auto mb-16">
            <div className="inline-block relative mb-6">
              <h2 className="text-4xl md:text-5xl font-bold text-[#0F4B66] relative inline-block">
                {language === "en" ? "Logistics Solutions in Costa Rica" : "Soluciones Logísticas en Costa Rica"}
                <div className="absolute -bottom-3 left-0 w-full h-1 bg-[#1C89BB]/50"></div>
              </h2>
            </div>
            <div className="mb-8">
              <h3 className="text-2xl md:text-3xl font-semibold text-[#0F4B66]">
                {language === "en" ? "International Freight Forwarding FCL, LCL" : "Agenciamiento Internacional de Carga FCL, LCL"}
              </h3>
              <p className="text-gray-600">
                {language === "en"
                  ? "Specialized division and team in international consolidated sea freight transport, LCL/FCL shipments. We cover over 700 origins and reach more than 500 destinations."
                  : "División y equipo especializado en el transporte internacional de carga marítima consolidada, embarques LCL/FCL. Cubrimos más de 700 orígenes y llegamos a mas de 500 destinos."}
              </p>
            </div>
          </motion.div>

          {/* Services data is now language-dependent */}
          <div className="grid md:grid-cols-2 gap-8">
            {servicesData.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                index={index}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* 5. Secciones específicas a traducir: Promesa de Valor */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        className="w-screen relative overflow-hidden"
      >
        <div className="grid md:grid-cols-2 w-full h-full">
          <div className="bg-[#1C89BB] p-16 md:p-24 flex items-center justify-center min-h-[600px] relative overflow-hidden">
            <div className="absolute inset-0">
              <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-white opacity-5"></div>
              <div className="absolute bottom-20 right-20 w-60 h-60 rounded-full bg-white opacity-5"></div>
            </div>
            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight relative z-10"
            >
              {language === "en" ? "OUR VALUE" : "NUESTRA PROMESA"}
              <br />
              {language === "en" ? "PROMISE" : "DE VALOR SE"}
              <br />
              <span className="relative inline-block">
                {language === "en" ? "FOCUSES 100%" : "ENFOCA 100%"}
                <svg
                  className="absolute -bottom-3 left-0 w-full"
                  height="8"
                  viewBox="0 0 200 8"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M0,4 Q50,7 100,4 T200,4" fill="none" stroke="white" strokeWidth="2" />
                </svg>
              </span>
            </motion.h2>
          </div>

          <div className="bg-white p-16 md:p-24 flex items-center min-h-[600px] relative">
            <div className="absolute inset-0 bg-[#1C89BB]/5 clip-path-diagonal-reverse"></div>
            <motion.div
              variants={itemVariants}
              className="space-y-8 w-full relative z-10 flex flex-col max-w-sm mx-auto"
            >
              {/* Core values data is now language-dependent */}
              {coreValues.map((value, index) => (
                <div key={index} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 flex-shrink-0 bg-[#1C89BB]/10 rounded-full flex items-center justify-center group-hover:bg-[#1C89BB]/20 transition-colors duration-300">
                    <Check className="w-5 h-5 text-[#1C89BB]" />
                  </div>
                  <span className="text-xl text-[#0F4B66] font-medium group-hover:text-[#1C89BB] transition-colors duration-300">
                    {value}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* 5. Secciones específicas a traducir: Ventajas */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        className="py-24 bg-gray-50 relative"
      >
        <div className="container mx-auto px-4 relative z-10">
          <motion.div variants={itemVariants} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-[#0F4B66] mb-4 relative inline-block">
              {language === "en" ? "Strategic Advantages" : "Ventajas Estratégicas"}
              <div className="absolute -bottom-3 left-0 w-full h-1 bg-[#1C89BB]"></div>
            </h2>
            <p className="text-xl text-gray-600 mt-6">
              {language === "en"
                ? "Why choose our Costa Rica office for your logistics operations?"
                : "¿Por qué elegir nuestra oficina en Costa Rica para sus operaciones logísticas?"}
            </p>
          </motion.div>

          {/* Ventajas data is now language-dependent */}
          <div className="flex flex-col space-y-6">
            {ventajas.map((ventaja, vIndex) => (
              <div key={vIndex} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                 <div className={`flex flex-col md:flex-row ${vIndex === 1 ? 'md:flex-row-reverse' : ''}`}> {/* Handle alternating layout */}
                  <div className="md:w-1/3 bg-[#1C89BB] p-8 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-4">
                        {/* Dynamic icon based on index */}
                        {vIndex === 0 && <Globe className="w-10 h-10 text-white" />}
                        {vIndex === 1 && <Award className="w-10 h-10 text-white" />}
                        {vIndex === 2 && <Truck className="w-10 h-10 text-white" />}
                      </div>
                      <h3 className="text-2xl font-bold text-white">{ventaja.title}</h3>
                    </div>
                  </div>
                  <div className="md:w-2/3 p-8">
                    <ul className="space-y-4">
                      {ventaja.items.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="mt-1 text-[#1C89BB]">
                            <Check className="w-5 h-5" />
                          </div>
                          <p className="text-lg text-gray-700">{item}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 5. Secciones específicas a traducir: Nuestra Oficina */}
      <motion.section
        ref={ref} // Assigning ref here for useInView trigger
        variants={sectionVariants}
        initial="hidden"
        animate={controls} // using controls driven by inView
        className="py-24 bg-gray-50 relative"
      >
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#1C89BB]/5 clip-path-diagonal"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center mb-16">
            <h2 className="text-4xl font-bold text-[#0F4B66] mb-4 text-center">
              {language === "en" ? "Our Office in Costa Rica" : "Nuestra Oficina en Costa Rica"}
            </h2>
            <div className="w-24 h-1 bg-[#1C89BB] rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants} className="order-2 md:order-1">
              <div className="grid grid-cols-1 gap-6">
                {/* Location data is now language-dependent */}
                {locationData.map((item, index) => (
                  <LocationInfoCard key={index} {...item} index={index} />
                ))}
              </div>
            </motion.div>
            <motion.div variants={itemVariants} className="order-1 md:order-2">
              <div className="relative">
                <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://ankerweb.s3.us-east-1.amazonaws.com/costa_rica.webp?height=1000&width=800" // Placeholder image
                    alt={language === "en" ? "Costa Rica Office" : "Oficina de Costa Rica"}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-[#1C89BB]/20 rounded-full -z-10"></div>
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#7FC9EC]/30 rounded-full -z-10"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Banner de Oficinas */}
      <BannerOficinas language={language} />

      {/* 5. Secciones específicas a traducir: Final CTA */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        className="py-24 relative overflow-hidden"
        id="contacto" // Added ID for contact button link
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F4B66] to-[#1C89BB]">
          <div className="absolute inset-0">
            <svg
              className="absolute top-0 left-0 w-full opacity-10"
              viewBox="0 0 1000 1000"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern id="diagonalLines" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M-10,10 l20,-20 M0,40 l40,-40 M30,50 l20,-20" stroke="white" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#diagonalLines)" />
            </svg>
          </div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div variants={itemVariants} className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6">
              {language === "en" ? "Need logistics services in Costa Rica?" : "¿Necesita servicios logísticos en Costa Rica?"}
            </h2>
            <p className="text-xl text-[#7FC9EC] mb-10">
              {language === "en"
                ? "Our team of experts is ready to help you optimize your operations in Costa Rica and Central America."
                : "Nuestro equipo de expertos está listo para ayudarle a optimizar sus operaciones en Costa Rica y Centroamérica."}
            </p>
            <a
              href="https://wa.me/5067054101"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-[#1C89BB] font-bold py-4 px-10 rounded-full hover:bg-[#7FC9EC] hover:text-white transition duration-300 text-xl shadow-lg relative overflow-hidden group"
            >
              <span className="relative z-10">
                {language === "en" ? "Contact Us Now" : "Contáctenos Ahora"}
              </span>
              <span className="absolute inset-0 bg-white group-hover:bg-[#7FC9EC] transition-colors duration-300"></span>
              <span className="absolute bottom-0 left-0 w-full h-1 bg-[#7FC9EC] group-hover:bg-white transition-colors duration-300"></span>
            </a>
          </motion.div>
        </div>
      </motion.section>

      {/* 2. Configuración de Componentes Compartidos */}
      <Footer language={language} />
      <WhatsAppButton language={language} />
    </div>
  )
}

export default OficinaCostaRica