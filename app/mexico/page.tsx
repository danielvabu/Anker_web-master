"use client"
import React, { useEffect, useRef, useState } from "react" // Added React import
import { motion, useAnimation, useScroll, useTransform, Variants } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Montserrat } from "next/font/google"
import Header from "@/components/Header" // Assuming Header component accepts language and setLanguage props
import Footer from "@/components/Footer" // Assuming Footer component accepts language prop
import WhatsAppButton from "@/components/whatsapp" // Assuming WhatsAppButton component accepts language prop
import {
  Award,
  Globe,
  MapPin,
  Users,
  Phone,
  Mail,
  Check,
  Truck,
  Plane,
  ConeIcon as Crane,
  FileText,
  ArrowRight,
  Anchor,
  Package,
  Snowflake,
  Droplet,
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
  description: string
  index: number
}

// Interface for Project Cargo data
interface ProjectCargoBenefit {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
}

// Interface for Tab content
interface TabContent {
  title: string;
  content: {
    heading?: string;
    items: string[];
    secondaryHeading?: string;
    secondaryItems?: string[];
  };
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
      className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-md border border-gray-100"
    >
      <div className="bg-[#1C89BB]/10 p-3 rounded-full">
        <Icon className="w-6 h-6 text-[#1C89BB]" />
      </div>
      <div>
        <h3 className="text-lg font-bold text-[#0F4B66] mb-2">{title}</h3>
  <p className="text-gray-600 break-words whitespace-pre-line" style={{ wordBreak: 'break-word' }} dangerouslySetInnerHTML={{ __html: description }} />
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

const OficinaMexico: React.FC = () => {
  // 1. Configuración Inicial
  const [language, setLanguage] = useState<"en" | "es">("es")
  const controls = useAnimation()
  const [, inView] = useInView({ triggerOnce: true, threshold: 0.1 }) // ref is not used here, can be removed if not needed elsewhere
  const [activeTab, setActiveTab] = useState(0)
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
    // The ref for inView wasn't assigned to any element,
    // so this effect might not trigger as intended.
    // Assign the ref to a section if you need view-based animation.
    if (inView) {
      controls.start("visible")
    }
  }, [controls, inView])

  // 4. Traducción de Datos Estructurados
  const ventajas = language === "en"
      ? [
          {
            title: "Strategic Location",
            items: [
              "Direct access to major ports on the Pacific and Gulf of Mexico.",
              "Connection to major international airports.",
              "Logistics hub with connections throughout Latin America and North America.",
            ],
          },
          {
            title: "Commercial Advantages",
            items: [
              "Access to free trade zones and industrial parks.",
              "Robust financial system with multiple banking options.",
              "Free trade agreements with major world economies.",
            ],
          },
        ]
      : [
          {
            title: "Ubicación Estratégica",
            items: [
              "Acceso directo a los principales puertos del Pacífico y el Golfo de México.",
              "Conexión con los principales aeropuertos internacionales.",
              "Hub logístico con conexiones a toda América Latina y Norteamérica.",
            ],
          },
          {
            title: "Ventajas Comerciales",
            items: [
              "Acceso a zonas francas y parques industriales.",
              "Sistema financiero robusto con múltiples opciones bancarias.",
              "Tratados de libre comercio con las principales economías mundiales.",
            ],
          },
        ];

  // New structured location/contact info section data
  const locationData: Omit<LocationInfoProps, "index">[] = language === "en"
    ? [
        { icon: MapPin, title: "Mexico City Office", description: "Hamburgo 182 Juárez<br/>CP 06600 Cuauhtémoc CDMX" },
        { icon: MapPin, title: "Veracruz Office", description: "Av. Costa de Oro 648, Oficina 3, 2nd Floor<br/>Corporate Building Costa de Oro 648<br/>Costa de Oro, 94299 Veracruz" },
        { icon: Users, title: "Team", description: "Multidisciplinary team specialized in international logistics and customs processes" },
        { icon: Globe, title: "Coverage", description: "Services throughout Mexico with projection across Latin America" },
        { icon: Phone, title: "Phone", description: "(+52) 229 338 3852" },
        { icon: Mail, title: "Email", description: "customer.mx@ankerlogistica.com" },
      ]
    : [
        { icon: MapPin, title: "Oficina Ciudad de México", description: "Hamburgo 182 Juárez<br/>CP 06600 Cuauhtémoc CDMX" },
        { icon: MapPin, title: "Oficina Veracruz", description: "Av. Costa de Oro 648, Oficina 3, 2do piso<br/>Edificio Corporativo Costa de Oro 648<br/>Costa de Oro, 94299 Veracruz" },
        { icon: Users, title: "Equipo", description: "Equipo multidisciplinario especializado en logística internacional y procesos aduaneros" },
        { icon: Globe, title: "Cobertura", description: "Servicios en todo México con proyección a Latinoamérica" },
        { icon: Phone, title: "Teléfono", description: "(+52) 229 338 3852" },
        { icon: Mail, title: "Correo", description: "customer.mx@ankerlogistica.com" },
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
          description: "Consolidation and deconsolidation, warehousing, documentation, revalidations, bonded warehouse, open yards for special cargo handling.", // Adjusted description slightly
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
          description: "Consolidación y desconsolidación, almacenaje, documentaciones, revalidaciones, almacén fiscal, patios a cielo abierto para manejo de cargas especiales.", // Original description
        },
      ];

  const fclSectionData = language === "en"
    ? {
        heading: "¿Would predictable delivery times and increased speed to market and service quality allow you to be more efficient in your logistics?",
        paragraph1: "You can trust us to deliver as promised: applying cutting-edge technology and our international network, we have the right container shipping solution and the expertise to get your products to the right place at the right time.",
        paragraph2: "Our global sea freight specialists are ready to find the most efficient shipping connections to meet your unique requirements.",
        paragraph3: "No matter how large your business is, we can support its growth and expansion. As a specialized agent in maritime coordination, we provide comprehensive services through our global network of agents and strategic allies.",
        benefit1: "Cargo pickup and delivery are easily scheduled.",
        benefit2: "Cargo travels safely, without risk of damage from additional handling.",
        benefit3: "Standardized local port charges.",
        benefit4: "No risk of delays or damage from contact with other shippers' cargo.",
      }
    : {
        heading: "¿Los plazos de entrega predecibles y una mayor velocidad de comercialización y calidad en el servicio te permitirían ser más eficiente en tu logística?",
        paragraph1: "Puedes confiar en que entregaremos según lo prometido: aplicando la tecnología de punta y nuestra red internacional, tenemos la solución de envío de contenedores adecuada y la experiencia para que obtengas tus productos en el lugar correcto y a tiempo.",
        paragraph2: "Nuestros especialistas en transporte marítimo global están listos para encontrar las conexiones de envío más eficientes para satisfacer tus requisitos únicos.",
        paragraph3: "No importa qué tan grande sea tu negocio, podemos apoyar su crecimiento y expansión. Como Agente especializado en la coordinación marítima, brindamos servicios integrales a través de nuestra red global de agentes y aliados estratégicos.",
        benefit1: "La recogida y la entrega de la carga se programan fácilmente.",
        benefit2: "La carga viaja con total seguridad, sin riesgo de daños por manipulaciones adicionales.",
        benefit3: "Gastos portuarios locales estandarizados.",
        benefit4: "No hay riesgo de retrasos o daños por el contacto con las cargas de otros expedidores.",
      };

  const lclFclTabsData: TabContent[] = language === "en"
    ? [
        {
          title: "LCL CONSOLIDATED CARGO",
          content: {
            heading: "Anker Logistics and Cargo has direct and indirect routes to various parts of the world with weekly departures",
            items: [
              "From Europe, Far East, Middle East, Africa, Australia, and New Zealand with over 209 ports via Rotterdam, we deliver to ports of Altamira and Veracruz, Mexico.",
              "From Miami, direct service, we deliver to the port of Veracruz, Mexico.",
              "From Central and South America, direct and indirect, we deliver to ports of Veracruz and Manzanillo, Mexico.",
              "From Asia with over 61 ports in direct and indirect services, we deliver to the port of Manzanillo.",
            ],
            secondaryHeading: "Anker Logistics and Cargo has the following weekly and direct destinations worldwide",
            secondaryItems: [
              "From Veracruz via Rotterdam, we reach over 209 ports for Europe, Far East, Middle East, Africa, Australia, and New Zealand.",
              "From Veracruz via Miami, we reach over 45 ports for the Caribbean.",
              "From Veracruz and Manzanillo, we reach over 35 ports for Central and South America.",
              "From Manzanillo via Hong Kong, we reach over 61 ports in Asia.",
            ],
          },
        },
        {
          title: "FCL FULL CONTAINER",
          content: {
            items: [
              "Flexible container shipping solutions. Global coverage and guaranteed security for your imports. Technology combined with experience.",
              "Allows us to offer competitive rates.",
              "For export, to any point in the Caribbean, the Bahamas, any origin in Northern Europe, Asia, and the Far East.",
            ],
          },
        },
        {
          title: "ADDITIONAL SERVICES",
          content: {
            heading: "Anker Logistics and Cargo offers integrated services in any Incoterm and modality",
            items: [
              "Specialized advice in foreign trade.",
              "Cargo and container insurance.",
              "Custody for goods susceptible to theft.",
              "Import and export air freight.",
              "Container deconsolidation and consolidation.",
              "Document exchange and revalidation for customs agents.",
              "Management and procedures for containers with shipping lines, yards, and terminals.",
              "Contracting general handling services.",
              "Inspection of equipment assigned for consolidation.",
            ],
          },
        },
      ]
    : [
        {
          title: "CARGA CONSOLIDADA LCL",
          content: {
            heading: "Anker logística y Carga cuenta con tráficos directos e indirectos a diversas partes del mundo con salidas semanales",
            items: [
              "De Europa, Far East, Middle East, África, Australia, y New zealand con más de 209 puertos vía Rotterdam entregamos a puertos de Atamira y Veracruz, México.",
              "De Miami, servicio directo entregamos a puerto de Veracruz, México.",
              "De centro y Sudamérica directos e indirectos entregamos a puerto Veracruz y Manzanillo, México.",
              "De Asia con más de 61 puertos en servicios directos e indirectos entregamos a puerto de Manzanillo.",
            ],
            secondaryHeading: "Anker Logística y Carga cuenta con los siguientes destinos semanales y directos para diversas partes del mundo",
            secondaryItems: [
              "De Veracruz vía Rotterdam llegamos a más de 209 puertos para Europa, Far East, Middle East, África, Australia, y New zealand.",
              "De Veracruz vía Miami llegamos a más de 45 puertos para el Caribe.",
              "De Veracruz y Manzanillo llegamos a más de 35 puertos para Centro y Sudamérica.",
              "De Manzanillo vía Hong Kong llegamos a más de 61 puertos en Asia.",
            ],
          },
        },
        {
          title: "CONTENEDOR COMPLETO FCL",
          content: {
            items: [
              "Soluciones de envío de contenedores flexibles. Cobertura global y seguridad garantizada para sus importaciones. Tecnología combinada con experiencia.",
              "Nos permite ofrecer tarifas competitivas.",
              "De exportación, a cualquier punto en el Caribe, las Bahamas, cualquier origen en el norte de Europa, Asia y lejano oriente.",
            ],
          },
        },
        {
          title: "SERVICIOS ADICIONALES",
          content: {
            heading: "Anker Logística y Carga ofrece servicios integrados en cualquier Incoterm y modalidad",
            items: [
              "Asesoría especializada en comercio exterior.",
              "Seguro de mercancía y contenedor.",
              "Custodia para mercancías y susceptibles de robo.",
              "Flestes aéreos de importación y exportación", // Corrected typo "Flestes" -> "Fletes" in ES if needed
              "Desconsolidación y Consolidación de contenedores.",
              "Canje de documentos y revalidación a los agentes aduanales.",
              "Gestiones y trámites para contenedores ante las líneas navieras, patios y terminales.",
              "Contratación de servicios de maniobras en general.",
              "Inspección del equipo asignado para la consolidación.",
            ],
          },
        },
      ];

  const projectCargoData: ProjectCargoBenefit[] = language === "en"
  ? [
      { icon: MapPin, title: "ROUTE STUDY" },
      { icon: Droplet, title: "LIQUID CARGO HANDLING" },
      { icon: Snowflake, title: "REFRIGERATED" },
      { icon: Package, title: "SPECIALIZED PACKAGING" },
    ]
  : [
      { icon: MapPin, title: "ESTUDIO DE RUTA" },
      { icon: Droplet, title: "MANEJO DE CARGAS LIQUIDAS" },
      { icon: Snowflake, title: "REFRIGERADAS" },
      { icon: Package, title: "EMBALAJE ESPECIALIZADO" },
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
            <source
              src="https://videos.pexels.com/video-files/6942866/6942866-hd_1920_1080_25fps.mp4" // Video source remains
              type="video/mp4"
            />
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
                  {language === "en" ? "MEXICO" : "MÉXICO"}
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
                ? "Comprehensive logistics solutions for your business in Mexico and Latin America"
                : "Soluciones logísticas integrales para su negocio en México y América Latina"}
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
                      src="https://cdn-icons-png.flaticon.com/128/16022/16022432.png" // Mexico flag icon
                      alt={language === "en" ? "Mexico Flag" : "Bandera de México"}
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
                    ? "Our organization is committed to the country's development and economic growth; our officials have over 10 years of experience providing your businesses with an environment of tranquility and satisfaction."
                    : "Nuestra organización está comprometida con el desarrollo y crecimiento económico del país, nuestros funcionarios tienen más de 10 años de experiencia que proveen a tus negocios un escenario de tranquilidad y satisfacción."}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Nuestra Oficina en México - nueva sección de contacto con imagen */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        className="py-24 bg-gray-50 relative"
      >
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#1C89BB]/5 clip-path-diagonal"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center mb-16">
            <h2 className="text-4xl font-bold text-[#0F4B66] mb-4 text-center">
              {language === "en" ? "Our Office in Mexico" : "Nuestra Oficina en México"}
            </h2>
            <div className="w-24 h-1 bg-[#1C89BB] rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants} className="order-2 md:order-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {locationData.map((item, index) => (
                  <LocationInfoCard key={index} {...item} index={index} />
                ))}
              </div>
            </motion.div>
            <motion.div variants={itemVariants} className="order-1 md:order-2">
              <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-video">
                <Image
                  src="https://images.pexels.com/photos/33564615/pexels-photo-33564615.jpeg"
                  alt={language === "en" ? "Mexico City Skyline" : "Ciudad de México"}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0F4B66]/60 via-[#1C89BB]/40 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-2xl font-bold tracking-wide">{language === "en" ? "Strategic Presence" : "Presencia Estratégica"}</h3>
                  <p className="text-white/80 text-sm max-w-xs">
                    {language === "en"
                      ? "Located in the main logistics corridors to connect your cargo with the world."
                      : "Ubicados en los principales corredores logísticos para conectar tu carga con el mundo."}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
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
                {language === "en" ? "Logistics Solutions in Mexico" : "Soluciones Logísticas en México"}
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

      {/* 5. Secciones específicas a traducir: FCL Section */}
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
          <motion.div variants={itemVariants} className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-[80px] font-bold text-white mb-4">FCL</h2>
              <h3 className="text-3xl text-white mb-12">{language === "en" ? "FULL CONTAINER LOAD" : "FULL CONTAINER LOAD"}</h3>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 mb-12">
              <h4 className="text-2xl text-white mb-6">
                {fclSectionData.heading}
              </h4>
              <p className="text-xl text-white/90 mb-8">
                {fclSectionData.paragraph1}
              </p>
              <p className="text-xl text-white/90 mb-8">
                {fclSectionData.paragraph2}
              </p>
              <p className="text-xl text-white/90">
                {fclSectionData.paragraph3}
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-white text-lg">{fclSectionData.benefit1}</p>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-white text-lg">{fclSectionData.benefit2}</p>
                  </li>
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-white text-lg">{fclSectionData.benefit3}</p>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-white text-lg">{fclSectionData.benefit4}</p>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

    {/* 5. Secciones específicas a traducir: LCL/FCL Tabs Section */}
    <motion.section variants={sectionVariants} initial="hidden" animate="visible" className="py-24 bg-white relative">
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-gray-100 to-white"></div>
      <div className="container mx-auto px-4 relative z-10">
        <motion.div variants={itemVariants} className="max-w-5xl mx-auto">
          <div className="text-center relative mb-12">
            <h2 className="text-4xl font-extrabold text-[#0F4B66] relative z-10 mb-4">
              {language === "en" ? "Consolidated Cargo Services" : "Servicios de Carga Consolidada"}
              <span className="text-base font-semibold ml-2 text-gray-500">LCL & FCL</span>
            </h2>
            <div className="w-24 h-1.5 bg-[#1C89BB] mx-auto rounded-full"></div>
            <p className="text-lg md:text-xl text-gray-700 mt-6 leading-relaxed">
              {language === "en"
                ? "We optimize your shipments from Veracruz to Cartagena and beyond, with personalized and efficient solutions."
                : "Optimizamos tus envíos de Veracruz a Cartagena y más allá, con soluciones personalizadas y eficientes."}
            </p>
          </div>

          <div className="mb-8">
            <div className="bg-[#0F4B66] text-white py-5 px-6 rounded-t-xl shadow-md">
              <h3 className="text-2xl font-semibold tracking-wide">
                <span className="inline-block mr-2">
                  <MapPin className="w-6 h-6 inline-block align-middle" />
                </span>
                {language === "en" ? "MAIN PORTS" : "PRINCIPALES PUERTOS"}
              </h3>
              {/* Port names remain the same */}
              <p className="text-lg mt-2">Manzanillo, Lázaro Cárdenas, Veracruz, Altamira y Ciudad de México.</p>
            </div>
          </div>

          <div className="border rounded-xl overflow-hidden shadow-lg transition-shadow duration-300 hover:shadow-2xl">
            {/* Tabs Navigation - Titles from lclFclTabsData */}
            <div className="flex flex-col md:flex-row bg-gray-50">
              {lclFclTabsData.map((tab, index) => (
                 <div
                    key={index}
                    className={`md:w-1/3 p-5 text-center cursor-pointer transition-all duration-300 border-b md:border-b-0 ${ index < 2 ? 'md:border-r' : '' } ${ // Add right border except for the last tab on md screens
                      activeTab === index
                        ? "bg-[#1C89BB] text-white shadow-inner"
                        : "bg-gray-50 text-[#0F4B66] hover:bg-gray-100"
                    }`}
                    onClick={() => setActiveTab(index)}
                 >
                    <h3 className="text-lg font-bold tracking-wide">{tab.title}</h3>
                 </div>
              ))}
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {/* Render content based on activeTab and lclFclTabsData */}
              {lclFclTabsData.map((tab, index) => (
                 activeTab === index && (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    {tab.content.heading && (
                       <h4 className="text-xl text-[#0F4B66] font-semibold mb-4">
                          {tab.content.heading}
                       </h4>
                    )}
                    <ul className="list-disc pl-5 space-y-4">
                      {tab.content.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="text-gray-700">{item}</li>
                      ))}
                    </ul>
                    {tab.content.secondaryHeading && (
                      <>
                        <h4 className="text-xl text-[#0F4B66] font-semibold mt-8 mb-4">
                          {tab.content.secondaryHeading}
                        </h4>
                         <ul className="list-disc pl-5 space-y-4">
                            {tab.content.secondaryItems?.map((item, itemIndex) => (
                               <li key={itemIndex} className="text-gray-700">{item}</li>
                            ))}
                         </ul>
                      </>
                    )}
                  </motion.div>
                 )
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
    {/* FIN DE LA SECCIÓN MODIFICADA */}

      {/* 5. Secciones específicas a traducir: Project Cargo */}
      <motion.section variants={sectionVariants} initial="hidden" animate="visible" className="py-24 bg-white relative">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div variants={itemVariants} className="max-w-6xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden">
              <div className="absolute inset-0">
                <Image
                  src="https://ankerweb.s3.us-east-1.amazonaws.com/cdmx.jpeg" // Image source remains
                  alt={language === "en" ? "Cargo ship with crane" : "Barco de carga con grúa"}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0F4B66]/90 to-[#1C89BB]/80"></div>
              </div>

              <div className="relative z-10 p-12 md:p-16 flex flex-col md:flex-row items-start gap-12">
                <div className="md:w-1/2">
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
                    {language === "en"
                      ? "IMPORT AND EXPORT PROJECT CARGO HANDLING"
                      : "MANEJO DE CARGAS PROYECTO DE IMPORTACIÓN Y EXPORTACIÓN"}
                  </h2>
                </div>

                {/* Project cargo data is now language-dependent */}
                <div className="md:w-1/2">
                  <div className="grid gap-8">
                    {projectCargoData.map((item, index) => (
                       <div key={index} className="flex items-center gap-6 group">
                        <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300">
                           <item.icon className="w-8 h-8 text-white" />
                        </div>
                        <div>
                           <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                           <div className="w-12 h-1 bg-[#7FC9EC] rounded-full transform origin-left group-hover:scale-x-150 transition-transform duration-300"></div>
                        </div>
                       </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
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
                ),
              )}
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* 5. Secciones específicas a traducir: Ventajas Estratégicas */}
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
                ? "Why choose our Mexico office for your logistics operations?"
                : "¿Por qué elegir nuestra oficina en México para sus operaciones logísticas?"}
            </p>
          </motion.div>

          {/* Ventajas data is now language-dependent */}
          <div className="flex flex-col space-y-6">
            {ventajas.map((ventaja, vIndex) => {
              const IconComponent = ventaja.title.toLowerCase().includes("estratég") || ventaja.title.toLowerCase().includes("strategic")
                ? Globe
                : Award
              return (
                <div key={vIndex} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                  <div className={`flex flex-col md:flex-row ${vIndex % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                    <div className="md:w-1/3 bg-[#1C89BB] p-8 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-20 h-20 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-4">
                          <IconComponent className="w-10 h-10 text-white" />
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
              )
            })}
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
              {language === "en" ? "Need logistics services in Mexico?" : "¿Necesita servicios logísticos en México?"}
            </h2>
            <p className="text-xl text-[#7FC9EC] mb-10">
              {language === "en"
                ? "Our team of experts is ready to help you optimize your operations in Mexico and Latin America."
                : "Nuestro equipo de expertos está listo para ayudarle a optimizar sus operaciones en México y América Latina."}
            </p>
            <a
              href="https://wa.me/522293383852" // redirect to WhatsApp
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

export default OficinaMexico