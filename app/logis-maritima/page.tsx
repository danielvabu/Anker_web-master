"use client"
import { motion, Variants } from "framer-motion"
import { Montserrat } from "next/font/google"
import { Calendar, MessageSquare, Ship, Snowflake, Search, Package } from "lucide-react"
import Image from "next/image"
import { User, Building2, Mail, Phone } from "lucide-react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import Reconocimientos from "@/components/reconocimientos"
import WhatsAppButton from "@/components/whatsapp"
import Link from 'next/link'; 
import { useState, useEffect } from "react"

const montserrat = Montserrat({ subsets: ["latin"] })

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

export default function MaritimeLogistics() {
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

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    const form = event.currentTarget;
    const formData = new FormData(form);
    const formObject = Object.fromEntries(formData);
    const dataToSend = {
      ...formObject,
      formType: "logistica-maritima", // Change this value for each form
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
              <source src="https://videos.pexels.com/video-files/2943126/2943126-uhd_2560_1440_24fps.mp4" type="video/mp4" />
            </video>
            {/* Overlay for text legibility */}
            <div className="absolute inset-0 bg-[#0F4B66]/60" />
          </div>
          {/* Content */}
          <div className="text-center z-10">
            <motion.h1
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              className="text-6xl font-bold mb-8 max-w-4xl mx-auto text-white"
            >
              {language === "en" ? "Maritime Logistics" : "Logística Marítima"}
            </motion.h1>
            <motion.h2
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              transition={{ delay: 0.2 }}
              className="text-xl mb-10 text-white"
            >
              {language === "en"
                ? "Specialists in international maritime transportation solutions"
                : "Especialistas en soluciones de transporte marítimo internacional"}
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
                    {language === "en" ? "Maritime Services" : "Servicios Marítimos"}
                  </span>
                  <h2 className="text-4xl font-bold text-white">
                    {language === "en" ? "MARITIME CONSOLIDATION" : "CONSOLIDACIÓN MARÍTIMA"}
                  </h2>
                  <h3 className="text-xl text-blue-100">
                    {language === "en" ? "For import and export" : "De importación y exportación"}
                  </h3>
                  <p className="text-base text-blue-100/90 max-w-xl">
                    {language === "en"
                      ? "Our specialized division and team manage the international shipment of consolidated maritime cargo, including LCL and FCL shipments. We cover over 700 origins and reach more than 500 destinations."
                      : "División y equipo especializado en el transporte internacional de carga marítima consolidada, embarques LCL y FCL. Cubrimos más de 700 orígenes y llegamos a más de 500 destinos."}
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
                    src="https://ankerweb.s3.us-east-1.amazonaws.com/pexels-pixabay-262353.webp"
                    alt="Customizable image"
                    width={576}
                    height={256}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </motion.div>

              {/* Right Column - Contact Form */}
              <motion.div
                variants={itemVariants}
                className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 shadow-xl relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
                <form className="space-y-3 relative z-10" onSubmit={handleSubmit}>
                  <h2 className="text-2xl font-bold text-white mb-3">
                    {language === "en" ? "Contact Us!" : "¡Contáctanos!"}
                  </h2>
                  <input type="hidden" name="formType" value="logistica-maritima" />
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
                    <a
                      href="https://www.ankerlogistica.com/wp-content/uploads/2023/03/POLITICA-DE-TRATAMIENTO-DE-DATOS-PERSONALES-V.1-ANKER.pdf"
                      className="underline hover:text-white transition-colors"
                    >
                      {language === "en" ? "Personal Data Processing Policy" : "Política de tratamiento de datos personales"}
                    </a>
                    .
                  </p>
                  {submitted && (
                    <div className="bg-green-500/80 text-white p-3 rounded-xl text-center">
                      {language === "en"
                        ? "Thank you for contacting us! We will get in touch soon."
                        : "¡Gracias por contactarnos! Nos pondremos en contacto contigo pronto."}
                    </div>
                  )}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isSubmitting || submitted}
                    className={`w-full bg-gradient-to-r from-[#29A6DF] to-[#166A91] text-white font-bold py-2 rounded-xl transition-all duration-200 shadow-lg ${
                      isSubmitting || submitted
                        ? "opacity-70 cursor-not-allowed"
                        : "hover:from-[#7FC9EC] hover:to-[#54B7E5] hover:shadow-[#54B7E5]/25"
                    }`}
                  >
                    {isSubmitting ? (language === "en" ? "Sending..." : "Enviando...") : (language === "en" ? "Send" : "Enviar")}
                  </motion.button>
                </form>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Container Types Section */}
        <motion.section variants={sectionVariants} initial="hidden" animate="visible" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Standard Containers Card */}
              <motion.div variants={itemVariants} className="flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 flex items-center justify-center">
                  <Package className="w-16 h-16 text-teal-400" />
                </div>
                <h3 className="text-2xl font-bold text-[#0A2F40]">
                  {language === "en" ? "Standard Containers" : "Contenedores Estandar"}
                </h3>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="bg-[#1C89BB] text-white px-6 py-2 rounded-md flex items-center space-x-2 hover:bg-[#0F4B66] transition-colors"
                >
                  <Search className="w-5 h-5" />
                  <span>{language === "en" ? "LEARN MORE" : "CONOCER MÁS"}</span>
                </motion.button>
              </motion.div>

              {/* Special Containers Card */}
              <motion.div variants={itemVariants} className="flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 flex items-center justify-center">
                  <Ship className="w-16 h-16 text-teal-400" />
                </div>
                <h3 className="text-2xl font-bold text-[#0A2F40]">
                  {language === "en" ? "Special Containers" : "Contenedores Especiales"}
                </h3>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="bg-[#1C89BB] text-white px-6 py-2 rounded-md flex items-center space-x-2 hover:bg-[#0F4B66] transition-colors"
                >
                  <Search className="w-5 h-5" />
                  <span>{language === "en" ? "LEARN MORE" : "CONOCER MÁS"}</span>
                </motion.button>
              </motion.div>

              {/* Refrigerated Cargo Card */}
              <motion.div
                variants={itemVariants}
                className="relative flex flex-col items-center text-center space-y-4 overflow-hidden rounded-lg"
              >
                <div className="absolute inset-0">
                  <Image
                    src="https://ankerweb.s3.us-east-1.amazonaws.com/pexels-delimoges-3029520.webp"
                    alt={language === "en" ? "Refrigerated Cargo" : "Carga refrigerada"}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[#0A2F40]/60" />
                </div>
                <div className="relative pt-8 flex flex-col items-center space-y-4">
                  <Snowflake className="w-16 h-16 text-white" />
                  <h3 className="text-2xl font-bold text-white">
                    {language === "en" ? "Refrigerated Cargo" : "Carga refrigerada"}
                  </h3>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="bg-[#1C89BB] text-white px-6 py-2 rounded-md flex items-center space-x-2 hover:bg-[#0F4B66] transition-colors mb-8"
                  >
                    <Search className="w-5 h-5" />
                    <span>{language === "en" ? "LEARN MORE" : "CONOCER MÁS"}</span>
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* FCL vs LCL Section */}
        <motion.section variants={sectionVariants} initial="hidden" animate="visible" className="py-16 bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12">
              {/* FCL Column */}
              <motion.div
                variants={itemVariants}
                className="relative p-8 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-800 overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#54B7E5]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative space-y-6">
                  <div className="flex items-center space-x-4">
                    <Ship className="w-12 h-12 text-[#7FC9EC]" />
                    <h2 className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#7FC9EC] to-[#29A6DF]">
                      FCL
                    </h2>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl text-blue-100">
                      {language === "en" ? "FULL CONTAINER LOAD" : "FULL CONTAINER LOAD"}
                    </h3>
                    <h3 className="text-xl text-blue-100">
                      {language === "en" ? "Complete Container" : "CONTENEDOR COMPLETO"}
                    </h3>
                  </div>
                  <div className="space-y-6">
                    <p className="text-xl font-semibold text-gray-100">
                      {language === "en"
                        ? "Do predictable delivery schedules, faster time-to-market and high-quality service make your logistics more efficient?"
                        : "¿Los plazos de entrega predecibles y una mayor velocidad de comercialización y calidad en el servicio te permitirán ser más eficiente en tu logística?"}
                    </p>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#54B7E5]/10 to-transparent rounded-xl" />
                      <p className="relative p-4 text-gray-300">
                        {language === "en"
                          ? "You can trust that we deliver as promised: leveraging cutting-edge technology and our international network, we provide the right container shipping solution with the expertise to get your products where they need to be, on time."
                          : "Puedes confiar en que entregaremos según lo prometido: aprovechando la tecnología de punta y nuestra red internacional, tenemos la solución de envío de contenedores adecuada y la experiencia para que obtengas tus productos en el lugar correcto y a tiempo."}
                      </p>
                    </div>
                    <ul className="space-y-3 text-gray-300">
                      {(
                        language === "en"
                          ? [
                              "Seamless scheduling for pickup and delivery.",
                              "Cargo travels safely without risk of additional handling damage.",
                              "Standardized local port charges.",
                              "No risk of delays or damage from mixed shipments.",
                            ]
                          : [
                              "La recogida y la entrega de la carga se programan fácilmente.",
                              "La carga viaja con total seguridad, sin riesgo de daños por manipulaciones adicionales.",
                              "Gastos portuarios locales estandarizados.",
                              "No hay riesgo de retrasos o daños por el contacto con las cargas de otros expedidores.",
                            ]
                      ).map((item, index) => (
                        <motion.li key={index} className="flex items-start space-x-2 p-2 rounded-lg hover:bg-[#54B7E5]/10 transition-colors" whileHover={{ x: 5 }}>
                          <div className="mt-1.5">
                            <div className="h-1.5 w-1.5 rounded-full bg-[#7FC9EC]" />
                          </div>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>

              {/* LCL Column */}
              <motion.div
                variants={itemVariants}
                className="relative p-8 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-800 overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#36BFB6]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative space-y-6">
                  <div className="flex items-center space-x-4">
                    <Package className="w-12 h-12 text-[#4ECDC4]" />
                    <h2 className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#4ECDC4] to-[#2EA49C]">
                      LCL
                    </h2>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl text-[#8FDFDA]">
                      {language === "en" ? "LESS THAN CONTAINER LOAD" : "LESS THAN CONTAINER LOAD"}
                    </h3>
                    <h3 className="text-xl text-[#8FDFDA]">
                      {language === "en" ? "Loose Cargo LCL" : "CARGA SUELTA LCL"}
                    </h3>
                  </div>
                  <div className="space-y-6">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#36BFB6]/10 to-transparent rounded-xl" />
                      <p className="relative p-4 text-gray-300">
                        {language === "en"
                          ? "LCL (Less than container load) is an intelligent logistics strategy that helps you save money, minimize inventory levels, and improve cash flow."
                          : "LCL (Less than container load) es una estrategia de logística inteligente, que te ayuda a ahorrar dinero, minimizar tus niveles de inventario y mejorar el flujo de caja."}
                      </p>
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-[#8FDFDA]">
                        {language === "en" ? "Our Benefits:" : "Nuestros beneficios:"}
                      </h4>
                      <ul className="space-y-3 text-gray-300">
                        {(
                          language === "en"
                            ? [
                                "Receive instant LCL shipping quotes.",
                                "Access our up-to-date global LCL sailing schedule.",
                                "Book instantly from anywhere.",
                                "Track your shipments and receive automatic updates and alerts.",
                                "Customize your dashboard according to your preferences.",
                                "Review our consolidated itineraries.",
                                "We cover the world's most important regions.",
                              ]
                            : [
                                "Recibe cotizaciones instantáneas de envío LCL.",
                                "Accede a nuestro horario global de navegación LCL actualizado.",
                                "Reserva instantáneamente desde cualquier lugar.",
                                "Rastrea tus envíos y recibe actualizaciones y alertas automáticas.",
                                "Personaliza tu panel de control según tus preferencias personales.",
                                "Revisa los itinerarios de nuestros consolidados.",
                                "Cubrimos las regiones más importantes del mundo.",
                              ]
                        ).map((item, index) => (
                          <motion.li key={index} className="flex items-start space-x-2 p-2 rounded-lg hover:bg-[#36BFB6]/10 transition-colors" whileHover={{ x: 5 }}>
                            <div className="mt-1.5">
                              <div className="h-1.5 w-1.5 rounded-full bg-[#4ECDC4]" />
                            </div>
                            <span>{item}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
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