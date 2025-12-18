"use client"
import { motion, Variants } from "framer-motion"
import { Montserrat } from "next/font/google"
import { Calendar, MessageSquare, Plane, Check } from "lucide-react"
import Image from "next/image"
import { User, Building2, Mail, Phone } from "lucide-react"
import { useInView } from "react-intersection-observer"
import Header from "../../components/Header"
import Footer from "../../components/Footer"
import Reconocimientos from "../../components/reconocimientos";
import WhatsAppButton from "@/components/whatsapp" 
import { useState, useEffect, useRef } from "react"
import Link from 'next/link';


const montserrat = Montserrat({ subsets: ["latin"] })
const animateTilt = {};

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
}

interface IconProps {
  name: string
}

function LucideIcon({ name }: IconProps) {
  switch (name) {
    case "User":
      return <User className="w-4 h-4" />
    case "Building2":
      return <Building2 className="w-4 h-4" />
    case "Mail":
      return <Mail className="w-4 h-4" />
    case "Phone":
      return <Phone className="w-4 h-4" />
    default:
      return null
  }
}

export default function AirLogistics() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 })
  // Language state based on browser preference
  const [language, setLanguage] = useState<"en" | "es">("es")
  useEffect(() => {
    const userLang = navigator.language
    if (userLang.startsWith("en")) {
      setLanguage("en")
    }
  }, [])

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    const form = event.currentTarget;
    const formData = new FormData(form);
    const formObject = Object.fromEntries(formData);
    const dataToSend = {
      ...formObject,
      formType: "logistica-aerea",
    };
    console.log("Form data before sending:", JSON.stringify(dataToSend, null, 2));
  
    try {
      // 1. Send to webhook as before
      await fetch('https://webhook.site/330defaf-bb8f-429d-bb9c-b2e139a40956', {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(dataToSend)
      });
      
      // 2. Send to Supabase through API route instead of server action
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(dataToSend)
      });
      
      const result = await response.json();
      
      if (!result.success) {
        console.error("Error saving to Supabase:", result.error);
      } else {
        console.log("Successfully saved to Supabase:", result.data);
      }
      
      setSubmitted(true);
    } catch (error) {
      console.error("Error sending form:", error);
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        console.log("Form reset");
        setSubmitted(false);
        form.reset();
      }, 5000);
    }
  };
  return (
    <>
      <Header language={language} setLanguage={setLanguage} />
      <div className={`relative w-full ${montserrat.className}`}>
        {/* Hero Section */}
        <section className="h-[80vh] relative flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 w-full h-full">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
            <source src="https://videos.pexels.com/video-files/855130/855130-hd_1920_1080_30fps.mp4" type="video/mp4" />
          </video>
          {/* Overlay para mejorar legibilidad del texto */}
          <div className="absolute inset-0 bg-[#0F4B66]/60" />
        </div>

        {/* Contenido */}
        <div className="text-center z-10">
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="text-6xl font-bold mb-8 max-w-4xl mx-auto text-white"
          >
            {language === "en" ? "Air Logistics" : "Logística Aérea"}
          </motion.h1>
          <motion.h2
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            transition={{ delay: 0.2 }}
            className="text-xl mb-10 text-white"
          >
            {language === "en"
              ? "Specialists in international air transport solutions"
              : "Especialistas en soluciones de transporte aéreo internacional"}
          </motion.h2>
          <motion.a
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            transition={{ delay: 0.4 }}
            className="bg-white text-[#1C89BB] font-bold py-3 px-6 rounded-md hover:bg-blue-100 transition duration-300 cursor-pointer inline-block"
            href="/cotizacion"
          >
            {language === "en" ? "Quote Your Cargo" : "Cotiza tu carga"}
          </motion.a>
        </div>
      </section>

      {/* Maritime Consolidation Section */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        className="relative min-h-[50vh] bg-gradient-to-br from-[#0F4B66] via-[#166A91] to-[#1C89BB] py-8 overflow-hidden"
      >
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/2 w-[100%] h-[100%] rounded-full bg-[#54B7E5]/20 blur-3xl" />
          <div className="absolute -bottom-1/2 -left-1/2 w-[100%] h-[100%] rounded-full bg-[#7FC9EC]/20 blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Left Column */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-[#54B7E5]/20 text-blue-100 text-sm font-medium">
                {language === "en" ? "Air Services" : "Servicios Aéreos"}
                </span>
                <h2 className="text-4xl font-bold text-white">{language === "en" ? "AIR CONSOLIDATION" : "CONSOLIDACIÓN AÉREA"}</h2>
                <h3 className="text-xl text-blue-100">{language === "en" ? "For import and export" : "De importación y exportación"}</h3>
                <p className="text-base text-blue-100/90 max-w-xl">
                {language === "en"
                  ? "Division and team specialized in the international transport of air freight in import and export; for your air cargo that requires fast and timely handling. We have all the accreditations (IATA) and exclusive networks of Agents in the world."
                  : "División y equipo especializado en el transporte internacional de fletes aéreos en importación y exportación; para tus cargas aéreas que requieran un manejo rápido y oportuno. Contamos con todas las acreditaciones (IATA) y redes exclusivas de Agentes en el mundo."}
                </p>
              </div>

              <div className="space-y-2">
                  <div className="block">
                    <Link href="/itinerarios">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        className="w-full bg-white/10 backdrop-blur-sm text-white py-3 px-4 rounded-xl flex items-center justify-center space-x-2 hover:bg-white/20 transition-all duration-300 border border-white/10"
                      >
                        <Calendar className="w-5 h-5" />
                        <span className="font-bold">
                          {language === "en" ? "Itineraries" : "ITINERARIOS"}
                        </span>
                      </motion.button>
                    </Link>
                  </div>
                  <div className="block">
                    <Link href="https://wa.me/573011264653">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        className="w-full bg-[#36BFB6] text-white py-3 px-4 rounded-xl flex items-center justify-center space-x-2 hover:bg-[#4ECDC4] transition-all duration-300 shadow-lg shadow-[#36BFB6]/25"
                      >
                        <MessageSquare className="w-5 h-5" />
                        <span className="font-bold">
                          {language === "en" ? "Contact Us Now!" : "¡ESCRÍBENOS AHORA!"}
                        </span>
                      </motion.button>
                    </Link>
                  </div>
                </div>

              <div className="mt-8 w-full h-64 rounded-xl overflow-hidden">
                <Image
                  src="https://phl.imgix.net/storage/uploads/wp-uploads/2018/05/shutterstock_380464993-1.jpg?w=700&q=90&auto=format&fit=crop&crop=edges,focalpoint&fm=png"
                  alt={language === "en" ? "Customizable image" : "Imagen personalizable"}
                  width={576}
                  height={256}
                  className="w-full h-full object-cover object-bottom"
                />
              </div>
            </motion.div>

            {/* Right Column - Contact Form */}
            <motion.div
              variants={itemVariants}
              className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 shadow-xl relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />

              <form className="space-y-3 relative z-10" onSubmit={handleSubmit} ref={formRef}>
                <h2 className="text-2xl font-bold text-white mb-3">{language === "en" ? "Contact Us!" : "¡Contáctanos!"}</h2>

                {[
                  { id: "name", label: language === "en" ? "Full Name" : "Nombres y apellidos", type: "text", icon: "User" },
                  { id: "company", label: language === "en" ? "Company Name" : "Nombres de la empresa", type: "text", icon: "Building2" },
                  { id: "email", label: language === "en" ? "Email" : "Correo electrónico", type: "email", icon: "Mail" },
                  { id: "phone", label: language === "en" ? "Phone" : "Teléfono", type: "tel", icon: "Phone" },
                ].map((field) => (
                  <div key={field.id} className="relative group">
                    <label htmlFor={field.id} className="block text-blue-100 mb-1 font-medium text-sm">
                      {field.label}
                    </label>
                    <div className="relative">
                      <input
                        type={field.type}
                        id={field.id}
                        name={field.id}
                        className="w-full p-2 pl-8 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:ring-2 focus:ring-[#7FC9EC] focus:border-transparent transition-all group-hover:bg-white/20"
                      />
                      <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none">
                        <span className="text-white/50">
                          <LucideIcon name={field.icon} />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="relative group">
                  <label htmlFor="message" className="block text-blue-100 mb-1 font-medium text-sm">
                    {language === "en" ? "Tell us more about your needs" : "Cuéntanos más sobre tu necesidad"}
                  </label>
                  <div className="relative">
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      className="w-full p-2 pl-8 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:ring-2 focus:ring-[#7FC9EC] focus:border-transparent transition-all group-hover:bg-white/20"
                    />
                    <div className="absolute top-2 left-0 pl-2 pointer-events-none">
                      <MessageSquare className="w-4 h-4 text-white/50" />
                    </div>
                  </div>
                </div>

                <p className="text-xs text-blue-100/80">
                  {language === "en"
                    ? "By submitting this form you authorize the processing of your data in accordance with the"
                    : "Al contestar este formulario autorizas el tratamiento de tus datos de acuerdo con la"}{" "}
                  <a href="https://www.ankerlogistica.com/wp-content/uploads/2023/03/POLITICA-DE-TRATAMIENTO-DE-DATOS-PERSONALES-V.1-ANKER.pdf" className="underline hover:text-white transition-colors">
                    {language === "en" ? "Personal Data Processing Policy" : "Política de tratamiento de datos personales"}
                  </a>
                  .
                </p>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting || submitted}
                  className="w-full bg-gradient-to-r from-[#54B7E5] to-[#29A6DF] text-white font-bold py-2 rounded-xl hover:from-[#7FC9EC] hover:to-[#54B7E5] transition-all duration-200 shadow-lg hover:shadow-[#54B7E5]/25"
                >
                  {isSubmitting 
                    ? (language === "en" ? "Sending..." : "Enviando...") 
                    : (language === "en" ? "Send" : "Enviar")}
                </motion.button>
                
                {submitted && (
                  <div className="bg-green-500/80 text-white p-3 rounded-xl text-center">
                    {language === "en"
                      ? "Thank you for contacting us! We will get in touch soon."
                      : "¡Gracias por contactarnos! Nos pondremos en contacto contigo pronto."}
                  </div>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </motion.section>


        {/* Air Transport Services Section - Lazy Render */}
        <motion.section
        ref={ref}
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        className="relative py-16 bg-white overflow-hidden"
      >
        {inView && (
          <>
            {/* Animated paths */}
            <svg
              viewBox="0 0 1000 500"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <motion.path
                  id="path1"
                  d="M0,100 Q250,0 500,100 T1000,100 V500 H0 Z"
                  fill="none"
                  stroke="#e6f7ff"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
                <motion.path
                  id="path2"
                  d="M1000,200 Q750,100 500,200 T0,200 V500 H1000 Z"
                  fill="none"
                  stroke="#bae7ff"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
                />
              </defs>
              <use href="#path1" fill="#e6f7ff" fillOpacity="0.1" />
              <use href="#path2" fill="#bae7ff" fillOpacity="0.1" />
            </svg>

            <div className="container mx-auto px-4 relative z-10">
              <motion.div
                variants={itemVariants}
                className="text-center mb-12"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
              >
                <h2 className="text-4xl font-bold text-[#1C89BB] mb-2">{language === "en" ? "OUR PORTFOLIO OF" : "NUESTRO PORTAFOLIO DE"}</h2>
                <h2 className="text-4xl font-bold text-[#0F4B66]">{language === "en" ? "AIR TRANSPORT" : "TRANSPORTE AÉREO"}</h2>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-8 mb-16">
                {/* Air Cargo Transport Card */}
                <motion.div
                  className="relative bg-white rounded-xl overflow-hidden group shadow-lg hover:shadow-2xl transition-all duration-300"
                  initial={{ opacity: 0, x: -100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 1.5 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="h-48 relative overflow-hidden">
                    <Image
                      src="https://cdn.pixabay.com/photo/2012/02/28/00/39/freight-17666_1280.jpg"
                      alt={language === "en" ? "Air Cargo Transport" : "Transporte Carga Aérea"}
                      layout="fill"
                      objectFit="cover"
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0F4B66]/80" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-[#1C89BB] mb-2">
                    {language === "en" ? "AIR CARGO TRANSPORT" : "TRANSPORTE CARGA AÉREA"}
                    </h3>
                    <p className="text-[#29A6DF]">
                    {language === "en"
                      ? "Consolidated from and to the main airports of the world."
                      : "Consolidados desde y hacia los principales aeropuertos del mundo."}
                    </p>
                  </div>
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-[#54B7E5]"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>

                {/* Guarantee Card */}
                <motion.div
                  className="relative bg-white rounded-xl overflow-hidden group shadow-lg hover:shadow-2xl transition-all duration-300"
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 1.7 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="h-48 relative overflow-hidden">
                    <Image
                        src="https://img.freepik.com/free-photo/hand-holding-airplane-toy_23-2150769954.jpg?t=st=1755998023~exp=1756001623~hmac=4da6e53b36837a99342ca24def30af5cea95df6663ac3b6ffd6201b3f9837326&w=1480"
                        alt={language === "en" ? "Air Cargo Guarantee" : "Garantía Carga Aérea"}
                        layout="fill"
                        objectFit="cover"
                        objectPosition="center 20%"
                        className="transition-transform duration-300 group-hover:scale-110"
                      />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0F4B66]/80" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-[#1C89BB] mb-2">
                    {language === "en" ? "WE GUARANTEE" : "GARANTIZAMOS"}
                    </h3>
                    <p className="text-[#29A6DF]">
                    {language === "en"
                      ? "Adaptability with our allies in all origins and destinations of our cargo and speed in all procedures of our AIR shipments."
                      : "Adaptabilidad con nuestros aliados en todos los orígenes y destinos de nuestras cargas y rapidez en todos los trámites de nuestros despachos AIR."}
                    </p>
                  </div>
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-[#54B7E5]"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              </div>

              <motion.div
                className="grid md:grid-cols-2 gap-8 items-center bg-blue-50 rounded-xl p-8 shadow-lg"
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 2 }}
              >
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-[#1C89BB] mb-6">{language === "en" ? "AIR MODE" : "MODALIDAD AIR"}</h3>
                  <ul className="space-y-4">
                    {(
                      language === "en"
                        ? [
                            "Personnel with experience in handling this operation.",
                            "More than 300 routes around the world with global coverage of our clients' requirements.",
                            "24/7 availability for the coordination of all shipments from our business partners.",
                            "We work only with airlines recognized in the market and always with the most direct and safe routes.",
                          ]
                        : [
                            "Personal con la experiencia en el manejo de esta operación.",
                            "Más de 300 rutas al rededor del mundo con cubrimiento global de los requerimientos de nuestros clientes.",
                            "Disponibilidad 24/7 para la coordinación de todos los despachos de nuestros aliados de negocio.",
                            "Trabajamos solo con aerolíneas reconocidas en el mercado y siempre con las rutas más directas y seguras.",
                          ]
                    ).map((item, index) => (
                      <motion.li
                        key={index}
                        className="flex items-start space-x-3"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 2.2 + index * 0.1 }}
                      >
                        <div className="mt-1.5">
                          <div className="h-4 w-4 rounded-full bg-[#54B7E5] flex items-center justify-center">
                            <Check className="h-3 w-3 text-white" />
                          </div>
                        </div>
                        <span className="text-[#1C89BB]">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <motion.div
                  className="flex flex-col items-center text-center space-y-6"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2.5, duration: 0.5 }}
                >
                  <Image
                    src="https://ankerweb.s3.us-east-1.amazonaws.com/IATA-2.webp"
                    alt="IATA Certification"
                    width={200}
                    height={100}
                    className="object-contain"
                  />
                  <p className="text-[#1C89BB]">
                  {language === "en"
                    ? "As agents with IATA certification and through an exclusive network of international agents specialized in each type of cargo, we are able and trained to offer air cargo transport services from any origin and to any destination."
                    : "Como agentes con certificación IATA y mediante una exclusiva red de agentes internacionales especializados en cada tipo de carga, estamos en condiciones y capacitados para ofrecer los servicios de transporte aéreo de carga desde cualquier origen y hacia cualquier destino."}
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </>
        )}
      </motion.section>

      {/* Air Logistics Section */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        className="py-8 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
      >
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={itemVariants}
              className="relative p-8 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-850 border border-gray-800 overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#54B7E5]/5 to-transparent opacity-0 group-hover:opacity-75 transition-opacity duration-500" />
              <div className="relative space-y-8">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <Plane className="w-12 h-12 text-[#7FC9EC]" />
                    <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#7FC9EC] to-[#29A6DF]">
                    {language === "en" ? "Air transport" : "Transporte Aéreo"}
                    </h2>
                  </div>
                  <p className="text-gray-300 text-lg relative">
                    <span className="absolute -left-4 top-0 w-1 h-full bg-[#54B7E5]/20 rounded-full" />
                    {language === "en"
                      ? "In today's competitive environment, logistics requires a flexible and responsive approach. At Anker Logística y Carga, we understand the importance of having reliable air transport to achieve your business goals. Therefore, we offer a wide range of services that adapt to your needs, providing effective and efficient solutions for your business."
                      : "En el actual entorno competitivo, la logística requiere un enfoque flexible y receptivo. En Anker Logística y Carga, comprendemos la importancia de contar con un transporte aéreo confiable para alcanzar tus objetivos comerciales. Por ello, ofrecemos una amplia gama de servicios que se adaptan a tus necesidades, brindando soluciones efectivas y eficientes para tu negocio."}
                  </p>
                  <div className="relative p-4 bg-[#54B7E5]/5 rounded-xl">
                    <p className="text-gray-300 text-lg">
                    {language === "en"
                      ? "Improve your performance with our fully integrated systems and processes, data-driven knowledge and innovative technological solutions. We have designed our services to address all the challenges your company faces and thus, provide you with a competitive advantage."
                      : "Mejora tu rendimiento con nuestros sistemas y procesos totalmente integrados, conocimientos basados en datos y soluciones tecnológicas innovadoras. Hemos diseñado nuestros servicios para abordar todos los desafíos que enfrenta tu empresa y así, brindarte una ventaja competitiva."}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-white flex items-center space-x-3">
                    <div className="h-px flex-1 bg-gradient-to-r from-[#54B7E5] to-transparent" />
                    <span>{language === "en" ? "Our benefits:" : "Nuestros beneficios:"}</span>
                    <div className="h-px flex-1 bg-gradient-to-l from-[#54B7E5] to-transparent" />
                  </h3>
                  <ul className="space-y-3">
                    {(
                      language === "en"
                        ? [
                            "Specialized team to provide advice and efficient solutions for your business.",
                            "Get access to our global network of Agents and take advantage of our close relationships with major airlines.",
                            "Assign your urgent shipments the priority they need with our specialized charter options.",
                          ]
                        : [
                            "Equipo especializado para brindarte asesoría y soluciones eficientes para tu negocio.",
                            "Obtén acceso a nuestra red global de Agentes y aprovecha nuestras estrechas relaciones con las principales aerolíneas.",
                            "Asigna a tus envíos urgentes la prioridad que necesitan con nuestras opciones de chárter especializados.",
                          ]
                    ).map((benefit, index) => (
                      <motion.li
                        key={index}
                        className="flex items-start space-x-2 p-2 rounded-lg hover:bg-[#54B7E5]/10 transition-colors"
                        whileHover={{ x: 5 }}
                      >
                        <div className="mt-1.5">
                          <div className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-[#7FC9EC] to-[#29A6DF]" />
                        </div>
                        <span className="text-gray-300">{benefit}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-white flex items-center space-x-3">
                    <div className="h-px flex-1 bg-gradient-to-r from-[#36BFB6] to-transparent" />
                    <span>{language === "en" ? "Our portfolio includes:" : "Nuestro portafolio incluye:"}</span>
                    <div className="h-px flex-1 bg-gradient-to-l from-[#36BFB6] to-transparent" />
                  </h3>
                  <ul className="grid grid-cols-2 gap-4">
                    {(
                      language === "en"
                        ? [
                            "Charter service",
                            "Short transit solutions",
                            "Merchandise insurance",
                            "Customs in origin and connections",
                          ]
                        : [
                            "Servicio de Chárter",
                            "Soluciones de tránsitos cortos",
                            "Seguros de mercancías",
                            "Aduana en origen y conexiones",
                          ]
                    ).map((service, index) => (
                      <motion.li
                        key={index}
                        className="flex items-center space-x-2 p-3 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="h-2 w-2 rounded-full bg-[#36BFB6]" />
                        <span className="text-gray-300">{service}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="relative h-[600px] rounded-2xl overflow-hidden group">
              <div
                className="absolute -inset-0.5 bg-gradient-to-r from-[#54B7E5] to-[#36BFB6] rounded-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500"
                style={animateTilt}
              ></div>
              <div className="relative h-full rounded-2xl overflow-hidden">
                <Image
                  src="https://images.pexels.com/photos/19964870/pexels-photo-19964870/free-photo-of-volador-avion-cielo-azul-transporte.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  alt={language === "en" ? "Air Cargo Transport" : "Transporte Carga Aérea"}
                  fill
                  className="object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105 object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900/50 via-transparent to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-gray-900/90 to-transparent">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex items-center space-x-3"
                >
                  <Plane className="w-6 h-6 text-[#7FC9EC]" />
                  <span className="text-lg font-semibold text-white">{language === "en" ? "Global Air Transport Solutions" : "Soluciones Globales de Transporte Aéreo"}</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>
      <Reconocimientos language={language} setLanguage={setLanguage} />
      </div>
      <Footer language={language} />
      {/* Botón flotante de WhatsApp */}
      <WhatsAppButton language={language} />
    </>
  )
}