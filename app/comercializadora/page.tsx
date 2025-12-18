"use client"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Globe, ShoppingCart, TrendingUp, Users, Truck, Package } from "lucide-react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/pagination"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api"
import { motion, Variants } from "framer-motion"
import Header from "../../components/Header"
import Footer from "../../components/Footer"
import WhatsAppButton from "@/components/whatsapp" 
import { useState, useRef, useEffect } from "react"

// Custom animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { when: "beforeChildren", staggerChildren: 0.2 } },
}

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const zoomIn = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { scale: 1, opacity: 1 },
}

const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 100 } },
}

const slideInRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 100 } },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
}

const popUp: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring" as const,
      stiffness: 260,
      damping: 20,
    },
  },
}

const GoogleMapComponent = () => {
  const center = {
    lat: 4.67567,
    lng: -74.10726,
  }
  const mapContainerStyle = {
    width: "100%",
    height: "100%",
  }

  return (
    <LoadScript googleMapsApiKey="AIzaSyAiAZvplpgKUM9OwJSZJffHstgDgjEzvUA">
      <GoogleMap mapContainerStyle={mapContainerStyle} center={center} zoom={15}>
        <Marker position={center} />
      </GoogleMap>
    </LoadScript>
  )
}

const serviceImages = [
  {
    src: "https://images.pexels.com/photos/48148/document-agreement-documents-sign-48148.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    alt: "International Trade",
  },
  {
    src: "https://images.pexels.com/photos/1181534/pexels-photo-1181534.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2?height=400&width=600",
    alt: "Global Logistics",
  },
  {
    src: "https://images.pexels.com/photos/1427541/pexels-photo-1427541.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2?height=400&width=600",
    alt: "Supply Chain",
  },
]

const importExportImages = [
  {
    src: "https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Container ship logistics",
  },
  {
    src: "https://images.pexels.com/photos/1427541/pexels-photo-1427541.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Global shipping operations",
  },
  {
    src: "https://images.pexels.com/photos/17044490/pexels-photo-17044490/free-photo-of-ciudad-carretera-calle-vehiculo.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2?auto=compress&cs=tinysrgb&w=600",
    alt: "International trade documentation",
  },
  {
    src: "https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Supply chain management",
  },
]

const services = [
  {
    icon: Globe,
    title: {
      en: "International Trade",
      es: "Comercio Internacional",
    },
    description: {
      en: "We facilitate the global exchange of goods and services.",
      es: "Facilitamos el intercambio de bienes y servicios a nivel global.",
    },
  },
  {
    icon: ShoppingCart,
    title: {
      en: "Procurement Management",
      es: "Gestión de Compras",
    },
    description: {
      en: "We optimize the product acquisition process for our clients.",
      es: "Optimizamos el proceso de adquisición de productos para nuestros clientes.",
    },
  },
  {
    icon: TrendingUp,
    title: {
      en: "Market Analysis",
      es: "Análisis de Mercado",
    },
    description: {
      en: "We provide valuable insights for informed decision-making.",
      es: "Proporcionamos insights valiosos para tomar decisiones informadas.",
    },
  },
  {
    icon: Users,
    title: {
      en: "Business Networking",
      es: "Networking Empresarial",
    },
    description: {
      en: "We connect businesses with global opportunities.",
      es: "Conectamos empresas con oportunidades de negocio en todo el mundo.",
    },
  },
  {
    icon: Truck,
    title: {
      en: "International Logistics",
      es: "Logística Internacional",
    },
    description: {
      en: "We coordinate the efficient transport of goods globally.",
      es: "Coordinamos el transporte eficiente de mercancías a nivel global.",
    },
  },
  {
    icon: Package,
    title: {
      en: "Inventory Management",
      es: "Gestión de Inventario",
    },
    description: {
      en: "We optimize product control and distribution for our clients.",
      es: "Optimizamos el control y distribución de productos para nuestros clientes.",
    },
  },
]

export default function ComercializadoraAnkInternacional() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const [language, setLanguage] = useState<"en" | "es">("es")

  // Detect browser language on component mount
  useEffect(() => {
    if (typeof navigator !== "undefined") {
      if (navigator.language.toLowerCase().startsWith("en")) {
        setLanguage("en")
      } else {
        setLanguage("es")
      }
    }
  }, [])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    const form = event.currentTarget;
    const formData = new FormData(form);
    const formObject = Object.fromEntries(formData);
    const dataToSend = {
      ...formObject,
      formType: "comercializadora", // Change this value for each form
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
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="bg-white text-[#0F4B66] min-h-screen"
    >
      {/* Hero Section */}
      <Header language={language} setLanguage={setLanguage} />
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ duration: 0.8 }}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/7433822/pexels-photo-7433822.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
            alt="Comercializadora Background"
            layout="fill"
            objectFit="cover"
            className="opacity-90"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 bg-gradient-to-br from-[#0F4B66]/80 via-[#166A91]/80 to-[#1C89BB]/80"
          />
        </div>
        <div className="container mx-auto px-4 z-10">
          <motion.div variants={slideInLeft} transition={{ duration: 0.8, delay: 0.4 }}>
            <div className="text-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="mb-4"
              >
                <Image
                  src="https://ankerweb.s3.us-east-1.amazonaws.com/ANK_comercializadora_logo.webp"
                  alt="ANK Logo"
                  width={450}
                  height={120}
                  className="mx-auto"
                />
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.0 }}
                className="text-4xl sm:text-6xl md:text-8xl font-bold mb-6 text-white"
              >
                {language === "en" ? "TRADING ANK" : "COMERCIALIZADORA ANK"}
              </motion.h1>
              <div className="flex flex-col sm:flex-row justify-center sm:justify-between items-center gap-6 sm:gap-0 max-w-3xl mx-auto">
                <motion.p
                  variants={fadeInUp}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  className="max-w-md text-[#FFFFFF] font-montserrat"
                >
                  {language === "en"
                    ? "Connecting businesses, driving global trade with integrated logistics solutions."
                    : "Conectando negocios, impulsando el comercio global con soluciones logísticas integrales."}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 1.4 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="#contact"
                    className="inline-flex items-center gap-2 border border-white text-white px-6 py-3 hover:bg-[#1C89BB] hover:border-[#1C89BB] transition-colors"
                  >
                    {language === "en" ? "Learn More" : "Conoce más"} <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Service Images Section */}
      <motion.section
        variants={fadeInUp}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="pt-24 sm:pt-32 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto">
          {/* Service Images Grid/Slider */}
          <motion.div variants={zoomIn} transition={{ duration: 0.5 }} className="mb-16 sm:mb-24">
            {/* Mobile Slider */}
            <div className="sm:hidden">
              <Swiper modules={[Pagination]} spaceBetween={20} slidesPerView={1} pagination={{ clickable: true }}>
                {serviceImages.map((image, index) => (
                  <SwiperSlide key={index}>
                    <div className="aspect-[4/3] relative bg-gray-100">
                      <Image src={image.src || "/placeholder.svg"} alt={image.alt} fill className="object-cover" />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            {/* Desktop/Tablet Grid */}
            <div className="hidden sm:grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {serviceImages.map((image, index) => (
                <div key={index} className="aspect-[4/3] relative bg-gray-100">
                  <Image src={image.src || "/placeholder.svg"} alt={image.alt} fill className="object-cover" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Our Company Section */}
          <motion.div variants={fadeInUp} transition={{ duration: 0.6, delay: 0.2 }} className="mb-16 sm:mb-32">
            <div className="text-sm mb-4 text-[#1C89BB]">{language === "en" ? "(OUR COMPANY)" : "(NUESTRA EMPRESA)"}</div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-[#0F4B66]">
              {language === "en" ? "COMMERCIALIZADORA" : "COMERCIALIZADORA"} <span className="font-serif italic font-normal">{language === "en" ? "Colombia" : "Colombia"}</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <p className="text-gray-600 font-montserrat">
                  {language === "en"
                    ? "We are a company that promotes new logistics and foreign trade models within reach of our clients, committed to supporting the growth and positioning of new Colombian companies."
                    : "Somos una compañía que busca promover nuevos modelos logísticos y de comercio exterior al alcance de nuestros clientes, estamos comprometidos con apoyar el crecimiento y posicionamiento de nuevas empresas colombianas."}
                </p>
                <p className="text-gray-600 font-montserrat">
                  {language === "en"
                    ? "Our service focuses on coordinating foreign trade operations from planning, coordination, and execution, achieving savings in operating expenses and increasing service levels."
                    : "Nuestro servicio se centra en la coordinación de operaciones de comercio exterior desde la planificación, coordinación y su ejecución, logrando así ahorros en gastos operativos e incrementando el nivel de servicio."}
                </p>
                <p className="text-gray-600 font-montserrat">
                  {language === "en"
                    ? "We have a commitment as an organization to support the growth of new organizations economically, socially, and environmentally; therefore, we operate under an ethical regulatory framework."
                    : "Tenemos un compromiso como organización, el cual enfoca nuestras acciones en apoyar el crecimiento de nuevas organizaciones, en lo económico, lo social y lo ambiental; por esto nos regimos bajo un marco normativo de ética."}
                </p>
              </div>

              {/* Contact Form */}
              <motion.div
                variants={zoomIn}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="border border-[#1C89BB]/20 p-8 bg-white shadow-lg"
              >
                <h3 className="text-2xl font-bold mb-6 text-[#0F4B66]">
                  {language === "en" ? "Contact Us!" : "¡Contáctanos!"}
                </h3>
                <form className="space-y-4" onSubmit={handleSubmit} ref={formRef}>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-1 text-gray-600 font-montserrat">
                      {language === "en" ? "Name" : "Nombre"}
                    </label>
                    <Input id="name" name="name" className="border-[#1C89BB]/20 focus:border-[#1C89BB]" />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium mb-1 text-gray-600 font-montserrat">
                      {language === "en" ? "Company" : "Empresa"}
                    </label>
                    <Input id="company" name="company" className="border-[#1C89BB]/20 focus:border-[#1C89BB]" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1 text-gray-600 font-montserrat">
                      {language === "en" ? "Email" : "Correo electrónico"}
                    </label>
                    <Input id="email" name="email" className="border-[#1C89BB]/20 focus:border-[#1C89BB]" type="email" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-1 text-gray-600 font-montserrat">
                      {language === "en" ? "Phone" : "Teléfono"}
                    </label>
                    <Input id="phone" name="phone" className="border-[#1C89BB]/20 focus:border-[#1C89BB]" type="tel" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-1 text-gray-600 font-montserrat">
                      {language === "en" ? "Message" : "Mensaje"}
                    </label>
                    <Input id="message" name="message" className="border-[#1C89BB]/20 focus:border-[#1C89BB]" />
                  </div>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#1C89BB] text-white hover:bg-[#0F4B66]"
                  >
                    {isSubmitting ? (language === "en" ? "Sending..." : "Enviando...") : (language === "en" ? "Send" : "Enviar")}
                  </Button>
                  {submitted && (
                    <div className="bg-green-500/80 text-white p-3 rounded-xl text-center">
                      {language === "en"
                        ? "Thank you for contacting us! We will be in touch soon."
                        : "¡Gracias por contactarnos! Nos pondremos en contacto contigo pronto."}
                    </div>
                  )}
                </form>
              </motion.div>
            </div>
          </motion.div>

          {/* Services Section */}
          <motion.div variants={fadeInUp} transition={{ duration: 0.6, delay: 0.2 }} className="mb-16 sm:mb-32">
            <div className="text-sm mb-4 text-[#1C89BB]">{language === "en" ? "(OUR SERVICES)" : "(NUESTROS SERVICIOS)"}</div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-[#0F4B66]">
              {language === "en" ? "INTEGRATED" : "SERVICIOS"} <span className="font-serif italic font-normal">{language === "en" ? "Services" : "Integrales"}</span>
            </h2>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  variants={popUp}
                  whileHover={{ y: -10, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
                  className="border border-[#1C89BB]/20 p-6 hover:border-[#1C89BB] transition-colors bg-white shadow-lg"
                >
                  <service.icon className="w-12 h-12 text-[#1C89BB] mb-4" />
                  <h3 className="text-xl font-bold mb-2 text-[#0F4B66]">{service.title[language]}</h3>
                  <p className="text-gray-600 font-montserrat">{service.description[language]}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Import/Export Section */}
          <motion.div variants={fadeInUp} transition={{ duration: 0.6, delay: 0.1 }} className="mb-16 sm:mb-32">
            <div className="text-sm mb-4 text-[#1C89BB]">{language === "en" ? "(FOREIGN TRADE)" : "(COMERCIO EXTERIOR)"}</div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-[#0F4B66]">
              {language === "en" ? "IMPORT AND" : "IMPORTACIÓN Y"} <span className="font-serif italic font-normal">{language === "en" ? "Export" : "Exportación"}</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <p className="text-gray-600 font-montserrat">
                  {language === "en"
                    ? "We handle the coordination of logistics for the delivery of goods to their final destination, after verifying regulations, permits, and tariff benefits."
                    : "Nos encargamos de coordinar la logística para la entrega de mercancías en destino final, previa verificación de regulaciones, permisos y beneficios arancelarios."}
                </p>
                <p className="text-gray-600 font-montserrat">
                  {language === "en"
                    ? "We offer our services to individuals and companies that do not have the facility to carry out an international purchase or sale process."
                    : "Ofrecemos nuestros servicios a personas naturales y empresas que no cuentan con la facilidad de llevar un proceso de compra o venta internacional."}
                </p>
                <p className="text-gray-600 font-montserrat">
                  {language === "en"
                    ? "We will coordinate the supply chain for the delivery of your goods to their final destination."
                    : "Nos encargaremos de coordinar la cadena de suministro, para la entrega de tus mercancías en destino final."}
                </p>
              </div>
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="grid grid-cols-2 gap-4"
              >
                {importExportImages.map((image, index) => (
                  <motion.div
                    key={index}
                    variants={popUp}
                    className="aspect-square relative bg-gray-100 overflow-hidden"
                  >
                    <Image
                      src={image.src || "/placeholder.svg"}
                      alt={image.alt}
                      fill
                      className="object-cover transition-transform hover:scale-110 duration-700"
                    />
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Contact Information Section */}
          <motion.div variants={fadeInUp} transition={{ duration: 0.6, delay: 0.2 }} className="mb-16 sm:mb-32">
            <div className="text-sm mb-4 text-[#1C89BB]">{language === "en" ? "(CONTACT INFORMATION)" : "(CONTACTO)"}</div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-[#0F4B66]">
              {language === "en" ? "CONTACT" : "INFORMACIÓN DE"} <span className="font-serif italic font-normal">{language === "en" ? "Information" : "Contacto"}</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-12">
              <motion.div
                variants={slideInLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="relative h-[400px] bg-gray-100"
              >
                <GoogleMapComponent />
              </motion.div>
              <motion.div
                variants={slideInRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="border border-[#1C89BB]/20 p-8 bg-white shadow-lg"
              >
                <h3 className="text-2xl font-bold mb-6 text-[#0F4B66]">
                  {language === "en" ? "Get in Touch Now!" : "¡Contáctanos ahora!"}
                </h3>
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="space-y-4"
                >
                  <motion.div variants={fadeInUp} className="flex items-center gap-3">
                    <span className="text-[#1C89BB] font-bold font-montserrat">{language === "en" ? "Phone:" : "Teléfono:"}</span>
                    <a href="tel:6013289085" className="text-gray-600 hover:text-[#1C89BB] font-montserrat">
                      601 - 3289085
                    </a>
                  </motion.div>
                  <motion.div variants={fadeInUp} className="flex items-center gap-3">
                    <span className="text-[#1C89BB] font-bold font-montserrat">{language === "en" ? "Mobile:" : "Celular:"}</span>
                    <a href="tel:3142629584" className="text-gray-600 hover:text-[#1C89BB] font-montserrat">
                      3142629584
                    </a>
                  </motion.div>
                  <motion.div variants={fadeInUp} className="flex items-center gap-3">
                    <span className="text-[#1C89BB] font-bold font-montserrat">{language === "en" ? "Email:" : "Email:"}</span>
                    <a
                      href="mailto:ankinternational@ankerlogistica.com"
                      className="text-gray-600 hover:text-[#1C89BB] font-montserrat"
                    >
                      ankinternational@ankerlogistica.com
                    </a>
                  </motion.div>
                  <motion.div variants={fadeInUp} className="flex items-center gap-3">
                    <span className="text-[#1C89BB] font-bold font-montserrat">{language === "en" ? "Address:" : "Dirección:"}</span>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=4.67567,-74.10726`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1C89BB] hover:text-[#0F4B66] transition-colors px-3 py-1 border border-[#1C89BB] rounded flex items-center gap-2 font-montserrat"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      {language === "en" ? "Get Directions" : "Obtener guía de llegada"}
                    </a>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.2 }}
            className="mb-16 sm:mb-32 bg-gradient-to-r from-[#0F4B66] to-[#1C89BB] p-8 rounded-lg"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <motion.h2
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-2xl md:text-3xl font-bold text-white"
              >
                {language === "en"
                  ? "Ready to expand your business globally?"
                  : "¿Listo para expandir tu negocio globalmente?"}
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 bg-white text-[#1C89BB] px-6 py-3 hover:bg-[#7FC9EC] transition-colors"
                >
                  {language === "en" ? "Request a Consultation" : "Solicitar una consulta"} <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
        {/* Botón flotante de WhatsApp */}
        <WhatsAppButton language={language} />
      </motion.section>
      <Footer language={language} />
    </motion.div>
    
  )
}
