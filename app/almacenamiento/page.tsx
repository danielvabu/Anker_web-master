"use client"
import { motion, useInView, Variants } from "framer-motion"
import type React from "react"
import { useState, useEffect, useRef } from "react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { Montserrat } from "next/font/google"
import WhatsAppButton from "@/components/whatsapp" 
import {
  Package,
  Truck,
  Box,
  ClipboardList,
  Plane,
  Car,
  ShoppingCart,
  Cpu,
  Factory,
  Pill,
  Stethoscope,
  MessageSquare,
} from "lucide-react"
import Image from "next/image"
import { User, Building2, Mail, Phone } from "lucide-react"

const montserrat = Montserrat({ subsets: ["latin"] })

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
}

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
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

function AnimatedSection({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={staggerContainer}
      className={className}
    >
      {children}
    </motion.section>
  )
}

export default function Almacenamiento() {
  // Language state (default "es"); updates based on browser preference
  const [language, setLanguage] = useState<"en" | "es">("es")
  useEffect(() => {
    const userLang = navigator.language
    if(userLang.startsWith("en")){
      setLanguage("en")
    }
  }, [])

  const [, setIsSubmitting] = useState(false)
  const [, setSubmitted] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    const form = event.currentTarget;
    const formData = new FormData(form);
    const formObject = Object.fromEntries(formData);
    const dataToSend = {
      ...formObject,
      formType: "almacenamiento", // Change this value for each form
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
    <div className={`relative w-full ${montserrat.className}`}>
      <Header language={language} setLanguage={setLanguage} />
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F4B66] via-[#166A91] to-[#1C89BB]">
        <div className="absolute inset-0">
          <video
            src="https://videos.pexels.com/video-files/4291725/4291725-uhd_2560_1440_25fps.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="container mx-auto px-4 z-10 text-center">
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
            }}
            className="text-5xl md:text-7xl font-bold mb-6 text-white"
          >
            {language === "en" ? "Smart Storage Solutions" : "Soluciones de Almacenamiento Inteligente"}
          </motion.h1>
          <motion.p
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
            }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl mb-10 text-[#7FC9EC]"
          >
            {language === "en" ? "Optimize your space. Maximize your efficiency." : "Optimiza tu espacio. Maximiza tu eficiencia."}
          </motion.p>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
            }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <a
              href="#servicios"
              className="bg-white text-[#1C89BB] font-bold py-3 px-8 rounded-full hover:bg-[#7FC9EC] hover:text-white transition duration-300"
            >
              {language === "en" ? "Explore Services" : "Explorar Servicios"}
            </a>
            <a
              href="https://wa.me/3011264653?text=Hola%20me%20gustar%C3%ADa%20saber%20m%C3%A1s%20informaci%C3%B3n" // Changed href to WhatsApp link
              target="_blank" // Open in new tab
              rel="noopener noreferrer" // Security measure
              className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-[#1C89BB] transition duration-300"
            >
              {language === "en" ? "Contact" : "Contactar"}
            </a>
          </motion.div>
        </div>
      </section>

      {/* Main Features */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <motion.h2 variants={fadeInUp} className="text-4xl font-bold text-center mb-16 text-[#0F4B66]">
            {language === "en" ? "Main Features" : "Características Principales"}
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              variants={scaleIn}
              className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="relative h-64">
                <Image
                  src="https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  alt={language === "en" ? "Warehouse in Free Zones" : "ALMACENAMIENTO EN ZONAS FRANCAS"}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F4B66]/90 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="text-2xl font-bold mb-2 text-white">
                    {language === "en" ? "Warehouse in Free Zones" : "ALMACENAMIENTO EN ZONAS FRANCAS"}
                  </h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600">
                  {language === "en"
                    ? "Goods entered in these zones are considered outside the national customs territory for import and export tax purposes."
                    : "Las mercancías ingresadas a estas zonas se consideran fuera del territorio aduanero nacional, para efectos de los impuestos a las importaciones y exportaciones."}
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={scaleIn}
              className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="relative h-64">
                <Image
                  src="https://images.pexels.com/photos/4246109/pexels-photo-4246109.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  alt={language === "en" ? "Goods Insurance" : "SEGUROS DE MERCANCÍAS"}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F4B66]/90 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="text-2xl font-bold mb-2 text-white">
                    {language === "en" ? "Goods Insurance" : "SEGUROS DE MERCANCÍAS"}
                  </h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600">
                  {language === "en"
                    ? "Protect your goods against various risks during transit."
                    : "Cubre las mercancías contra los diversos riesgos que puedan afectarlas durante su traslado."}
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            variants={fadeInUp}
            className="mt-12 bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300"
          >
            <h3 className="text-2xl font-bold mb-6 text-[#0F4B66]">
              {language === "en" ? "Distribution Services" : "SERVICIOS DE DISTRIBUCIÓN"}
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: language === "en" ? "Goods Storage" : "Almacenamiento de Mercancía",
                  description: language === "en"
                    ? "Safe storage for your nationalized goods."
                    : "Almacenamiento seguro de su mercancía ya nacionalizada.",
                  icon: Box,
                },
                {
                  title: language === "en" ? "Inventory Management" : "Administración de Inventarios",
                  description: language === "en"
                    ? "Efficient management and detailed control of your inventory."
                    : "Gestión eficiente y control detallado de sus existencias.",
                  icon: ClipboardList,
                },
                {
                  title: language === "en" ? "Goods Dispatch" : "Despacho de Mercancía",
                  description: language === "en"
                    ? "Fast and efficient dispatch processes for your goods."
                    : "Proceso ágil y eficiente para el despacho de su mercancía.",
                  icon: Truck,
                },
                {
                  title: language === "en" ? "Sorting and Preservation" : "Clasificación y Conservación",
                  description: language === "en"
                    ? "Expert sorting and adequate preservation of your goods."
                    : "Clasificación experta y conservación adecuada de su mercancía.",
                  icon: Package,
                },
              ].map((service, index) => (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
                >
                  <div className="p-6">
                    <service.icon className="w-12 h-12 mb-4 text-[#1C89BB]" />
                    <h3 className="text-xl font-semibold mb-2 text-[#0F4B66]">{service.title}</h3>
                    <p className="text-gray-600">{service.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="py-20 bg-gradient-to-r from-[#0F4B66] to-[#1C89BB]">
        <div className="container mx-auto px-4 text-center">
          <motion.h2 variants={fadeInUp} className="text-4xl font-bold mb-6 text-white">
            {language === "en" ? "Ready to optimize your storage?" : "¿Listo para optimizar tu almacenamiento?"}
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-xl mb-8 text-[#7FC9EC]">
            {language === "en"
              ? "Contact us today and discover how we can help you maximize your space and efficiency."
              : "Contáctanos hoy y descubre cómo podemos ayudarte a maximizar tu espacio y eficiencia."}
          </motion.p>
          <motion.a
            variants={scaleIn}
            href="/cotizacion"
            className="inline-block bg-white text-[#1C89BB] font-bold py-3 px-8 rounded-full hover:bg-[#7FC9EC] hover:text-white transition duration-300"
          >
            {language === "en" ? "Request a Quote" : "Solicitar Cotización"}
          </motion.a>
        </div>
      </AnimatedSection>

      {/* Industrial Solutions */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-50 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeInUp} className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-[#0F4B66] leading-tight">
                {language === "en"
                  ? "We address your industry's specific distribution and storage service needs with care, efficiency, and cost-effectiveness."
                  : "MANEJAMOS LAS NECESIDADES DE SERVICIOS DE DISTRIBUCIÓN Y ALMACENAMIENTO ESPECÍFICOS DE SU INDUSTRIA CON CUIDADO Y EFICIENCIA DE UNA MANERA RENTABLE."}
                <span className="block mt-2 text-[#1C89BB]">
                  {language === "en" ? "" : ""}
                </span>
              </h2>

              <div className="bg-white rounded-2xl p-8 shadow-xl mb-8">
                <p className="text-gray-600 leading-relaxed mb-6">
                  {language === "en"
                    ? "We are your strategic partner – agile, flexible, and efficient in responding to market demands."
                    : "Somos su aliado estratégico y entendemos que responder con rapidez, flexibilidad y eficacia a las condiciones cambiantes del mercado es clave para el éxito futuro."}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {language === "en"
                    ? "We provide supply chain and distribution solutions tailored to your industry."
                    : "Brindamos soluciones de cadena de suministro y servicios de distribución para las industrias:"}
                </p>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  {[
                    { name: "Aeroespacial", icon: Plane },
                    { name: "Automotriz", icon: Car },
                    { name: "Consumo", icon: ShoppingCart },
                    { name: "Alta Tecnología", icon: Cpu },
                    { name: "Industrial", icon: Factory },
                    { name: "Farmacéutica", icon: Pill },
                    { name: "Atención Médica", icon: Stethoscope },
                  ].map((industry, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-2 text-[#1C89BB]"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <industry.icon className="w-5 h-5" />
                      <span>{industry.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="bg-[#0F4B66] rounded-2xl p-8 text-white">
                <h3 className="text-xl font-bold mb-6">
                  {language === "en" ? "Our Benefits:" : "Nuestros Beneficios:"}
                </h3>
                <div className="space-y-4">
                  {[
                    language === "en"
                      ? "Warehouse for nationalized goods"
                      : "Depósito para carga nacionalizada",
                    language === "en"
                      ? "Labeling and repackaging"
                      : "Etiquetado y re empaque",
                    language === "en"
                      ? "Re-exportation and product transformation procedures"
                      : "Re-exportaciones y trámites de transformación de productos",
                  ].map((benefit, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-3"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-[#1C89BB] flex items-center justify-center">
                        <div className="h-2 w-2 rounded-full bg-white" />
                      </div>
                      <span className="text-lg">{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div variants={scaleIn} className="order-1 lg:order-2 relative">
              <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.pexels.com/photos/5156696/pexels-photo-5156696.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  alt={language === "en" ? "Professional logistics services" : "Servicios logísticos profesionales"}
                  fill
                  objectFit="cover"
                  className="transform hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F4B66]/50 to-transparent" />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#1C89BB]/10 rounded-full blur-3xl" />
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-[#0F4B66]/10 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Gallery */}
      <AnimatedSection className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <motion.h2 variants={fadeInUp} className="text-4xl font-bold text-center mb-16 text-[#0F4B66]">
            {language === "en" ? "Our Facilities" : "Nuestras Instalaciones"}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { src: "/placeholder.svg?height=300&width=400", alt: language === "en" ? "Modern Warehouse" : "Almacén moderno" },
              { src: "/placeholder.svg?height=300&width=400", alt: language === "en" ? "Shelving System" : "Sistema de estanterías" },
              { src: "/placeholder.svg?height=300&width=400", alt: language === "en" ? "Loading Zone" : "Zona de carga" },
              { src: "/placeholder.svg?height=300&width=400", alt: language === "en" ? "Inventory Control" : "Control de inventario" },
              { src: "/placeholder.svg?height=300&width=400", alt: language === "en" ? "24/7 Security" : "Seguridad 24/7" },
              { src: "/placeholder.svg?height=300&width=400", alt: language === "en" ? "Specialized Storage" : "Almacenamiento especializado" },
            ].map((img, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                className="rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <Image
                  src={img.src || "/placeholder.svg"}
                  alt={img.alt}
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Contact Section */}
      <AnimatedSection className="py-20 bg-[#0F4B66]">
        <div className="container mx-auto px-4">
          <motion.h2 variants={fadeInUp} className="text-4xl font-bold text-center mb-16 text-white">
            {language === "en" ? "Contact Us" : "Contáctanos"}
          </motion.h2>
          <motion.div variants={scaleIn} className="max-w-3xl mx-auto bg-white rounded-lg shadow-xl overflow-hidden">
            <div className="p-8">
              <form className="space-y-3 relative z-10" onSubmit={handleSubmit} ref={formRef}>
                <h2 className="text-2xl font-bold text-white mb-3">
                  {language === "en" ? "Contact Us!" : "¡Contáctanos!"}
                </h2>
                {[
                  { id: "name", label: language === "en" ? "Full Name" : "Nombres y apellidos", type: "text", icon: "User" },
                  { id: "company", label: language === "en" ? "Company Name" : "Nombres de la empresa", type: "text", icon: "Building2" },
                  { id: "email", label: language === "en" ? "Email" : "Correo electrónico", type: "email", icon: "Mail" },
                  { id: "phone", label: language === "en" ? "Phone" : "Teléfono", type: "tel", icon: "Phone" },
                ].map((field) => (
                  <div key={field.id} className="relative group">
                    <label htmlFor={field.id} className="block text-sm font-medium text-gray-700">
                      {field.label}
                    </label>
                    <div className="relative">
                      <input
                        type={field.type}
                        id={field.id}
                        name={field.id}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1C89BB] focus:ring-[#1C89BB]"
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
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                    {language === "en" ? "Message" : "Mensaje"}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#1C89BB] focus:ring-[#1C89BB]"
                  ></textarea>
                  <div className="absolute top-2 left-0 pl-2 pointer-events-none">
                    <MessageSquare className="w-4 h-4 text-white/50" />
                  </div>
                </div>
                <div>
                  <button
                    type="submit"
                    className="w-full bg-[#1C89BB] text-white font-bold py-3 px-4 rounded-md hover:bg-[#0F4B66] transition duration-300"
                  >
                    {language === "en" ? "Send Message" : "Enviar Mensaje"}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </AnimatedSection>
      <Footer language={language} />
      {/* Botón flotante de WhatsApp */}
      <WhatsAppButton language={language} />
    </div>
  )
}