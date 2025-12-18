"use client"

import dynamic from "next/dynamic"
import { useEffect, useState, useRef } from "react"
import { Montserrat } from "next/font/google"
import {
  Building,
  Users,
  Ship,
  Plane,
  Truck,
  FileText,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  User,
  Building2,
  MessageSquare,
} from "lucide-react"
import Image from "next/image"
import { motion, useScroll, useTransform, Variants } from "framer-motion"
import BannerOficinas from "./components/banner-oficinas"
import WhatsAppButton from "./components/whatsapp"
import Link from "next/link"
import ReCAPTCHA from 'react-google-recaptcha';
import CountrySelector from './components/CountrySelector';
import { translations, officeImages, officeLinks, Lang, Service } from './lib/landing-data';

// Carga dinámica de módulos pesados y no críticos
const DynamicCanvas = dynamic(
  () => import("@react-three/fiber").then((mod) => mod.Canvas),
  { ssr: false }
)
const DynamicScene = dynamic(
  () => import("./components/AnimatedBox").then(mod => mod.Scene),
  { ssr: false }
)
const DynamicHeader = dynamic(() => import("./components/Header"), { ssr: false })
const DynamicLogoScroll = dynamic(() => import("./components/LogoScroll"), { ssr: false })
const DynamicFooter = dynamic(() => import("./components/Footer"), { ssr: false })
const DynamicCargoTypes = dynamic(() => import("./components/CargoTypes"), { ssr: false })
const DynamicBlogSection = dynamic(() => import("./components/BlogSection"), { ssr: false })
 const DynamicPromotionalBanner =dynamic(() => import("./components/PromotionalBannerWrapper"), { ssr: false })

const montserrat = Montserrat({ subsets: ["latin"] })

// Animaciones reusables
const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
}

export default function Component() {
  const [language, setLocalLanguage] = useState<Lang>("es")
  const t = translations[language]

  // Add form state
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [country, setCountry] = useState<string>("");
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  // Helper that matches the required signature in Header: (lang: string) => void
  function handleSetLanguage(value: React.SetStateAction<"en" | "es">) {
    setLocalLanguage(value)
  }

  // Add handleSubmit function
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const currentFormElement = event.currentTarget; // Captura el elemento del formulario inmediatamente

    console.log('handleSubmit triggered');
    console.log('event.currentTarget (captured as currentFormElement):', currentFormElement);
    console.log('typeof currentFormElement:', typeof currentFormElement);
    console.log('currentFormElement instanceof HTMLFormElement:', currentFormElement instanceof HTMLFormElement);
    if (currentFormElement instanceof HTMLElement) {
      console.log('currentFormElement.tagName:', currentFormElement.tagName);
    }

    setIsSubmitting(true);
    setSubmitted(false);

    let token;
    const actionName = "submit_lead_form";

    if (recaptchaRef.current) {
      try {
        token = await recaptchaRef.current.executeAsync();
        recaptchaRef.current.reset(); 
      } catch (error) {
        console.error("Error executing reCAPTCHA:", error);
        setIsSubmitting(false);
        alert(language === 'es' ? "Error al verificar CAPTCHA. Intenta de nuevo." : "Error verifying CAPTCHA. Please try again.");
        return;
      }
    }

    if (!token) {
      console.error("Failed to get reCAPTCHA token");
      setIsSubmitting(false);
      alert(language === 'es' ? "No se pudo obtener el token de CAPTCHA. Intenta de nuevo." : "Could not get CAPTCHA token. Please try again.");
      return;
    }

    // Verifica explícitamente antes de usar
    if (!(currentFormElement instanceof HTMLFormElement)) {
      console.error("Critical Error: currentFormElement is not an HTMLFormElement.", currentFormElement);
      setIsSubmitting(false);
      alert(language === 'es' ? "Error interno del formulario. Por favor, inténtalo de nuevo." : "Internal form error. Please try again.");
      return;
    }

    const formData = new FormData(currentFormElement);
    const formObject = Object.fromEntries(formData.entries()); // Correcto: usa .entries()
    const dataToSend = {
      ...formObject,
      country,
      captchaToken: token,
      action: actionName, 
      formType: "landing-hero-quote",
      created_at: new Date().toISOString()
    };

    console.log("Form data before sending (v3 with react-google-recaptcha):", JSON.stringify(dataToSend, null, 2));

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataToSend),
      });
      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitted(true);
        currentFormElement.reset(); // Usa la referencia capturada para resetear
        setCountry("");
        // console.log("Form submitted successfully, score:", result.score); 
      } else {
        console.error("Form submission error or CAPTCHA failed:", result.error, result.details);
        alert(language === 'es' ? `Error: ${result.error || "No se pudo enviar el formulario."}` : `Error: ${result.error || "Could not submit form."}`);
        setSubmitted(false);
      }
    } catch (error) {
      console.error("Network error submitting form:", error);
      alert(language === 'es' ? "Error de red. Intenta de nuevo." : "Network error. Please try again.");
      setSubmitted(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Clave del sitio para reCAPTCHA v3
  const RECAPTCHA_SITE_KEY_V3 = "6LeKowMlAAAAAO_viGgNg6ycgGTLNvvWTfake_88";

  useEffect(() => {
    const userLang = navigator.language
    if (userLang.startsWith("en")) {
      setLocalLanguage("en")
    } else {
      setLocalLanguage("es")
    }
  }, [])


  const [currentScreen, setCurrentScreen] = useState(1)
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8])

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const windowHeight = window.innerHeight
      // Adjust scroll trigger points if needed due to hero height change
      if (scrollPosition > windowHeight * 1.5) {
        setCurrentScreen(3)
      } else if (scrollPosition > windowHeight * 0.7) { // Adjusted trigger point
        setCurrentScreen(2)
      } else {
        setCurrentScreen(1)
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Asegurar que la página se ajuste al 100% del viewport
  useEffect(() => {
    const setDocumentHeight = () => {
      document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`)
    }

    setDocumentHeight()
    window.addEventListener("resize", setDocumentHeight)
    return () => window.removeEventListener("resize", setDocumentHeight)
  }, [])

  return (
    <div className={`relative w-full min-h-screen overflow-x-hidden ${montserrat.className}`}>

      {/* Banner Promocional */}
      <DynamicPromotionalBanner language={language} />

      {/* Pasar el idioma al Header si se desea integrarlo */}
      <DynamicHeader language={language} setLanguage={handleSetLanguage} />

      <div className="relative w-full">
        {/* First Screen */}
        <motion.div
          style={{ opacity, scale }}
          className="min-h-screen bg-[#1C89BB] text-white relative flex items-center justify-center py-20 md:py-24"
        >
          {/* Fondo con imagen - optimizado para prevenir CLS */}
          <div className="absolute inset-0 z-0 bg-center bg-cover opacity-80 bg-[#1C89BB]" aria-hidden="true">
            <Image 
              src="https://ankerweb.s3.us-east-1.amazonaws.com/barco_hero.webp?auto=compress&cs=tinysrgb&w=1200&h=800&dpr=1"
              alt="" 
              fill
              priority
              sizes="100vw"
              quality={85}
              style={{
                objectFit: 'cover',
                objectPosition: 'center',
              }}
              placeholder="blur"
              blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' fill='%231C89BB'/%3E%3C/svg%3E"
            />
          </div>
          {/* Capa de degradado */}
          <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />

          {/* Use a container to manage layout */}
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 lg:gap-12 items-center z-10">

            {/* Left Column: Text and Buttons */}
            <div className="text-center md:text-left md:pl-28 lg:pl-32"> {/* <-- Añade padding izquierdo en pantallas medianas y grandes */}
            <motion.h1
              variants={itemVariants}
              className="mt-9 md:mt-0 text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 max-w-xl"
            >
              {t.heroTitle}
            </motion.h1>
              <motion.h2
                variants={itemVariants}
                transition={{ delay: 0.2 }}
                className="text-lg md:text-xl mb-6 md:mb-8" // Adjusted margin
              >
                {t.heroSubtitle}
              </motion.h2>
              {/* Original Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mb-8 md:mb-0">
                <motion.a
                  href="/cotizacion"
                  variants={itemVariants}
                  transition={{ delay: 0.4 }}
                  className="inline-block bg-white text-[#1C89BB] font-bold py-2 md:py-3 px-4 md:px-6 rounded-md hover:bg-[#e6f7ff] transition duration-300 w-full sm:w-auto" // Responsive width
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {t.buttonCotiza}
                </motion.a>
                <motion.a
                  href="/itinerarios"
                  variants={itemVariants}
                  transition={{ delay: 0.5 }}
                  className="inline-block bg-white text-[#1C89BB] font-bold py-2 md:py-3 px-4 md:px-6 rounded-md hover:bg-[#e6f7ff] transition duration-300 w-full sm:w-auto" // Responsive width
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {t.buttonItineraries}
                </motion.a>
              </div>
            </div>

            {/* Right Column: Form */}
            <motion.div
              variants={itemVariants}
              transition={{ delay: 0.6 }}           // Stagger animation
              className="mt-8 md:mt-6              // Añadido margen superior
                         bg-white/10 
                         backdrop-blur-lg 
                         p-5 md:p-6 
                         rounded-2xl 
                         border border-white/20 
                         shadow-xl 
                         relative overflow-hidden 
                         w-full max-w-md 
                         mx-auto md:mx-0"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
              <form className="space-y-3 relative z-10" onSubmit={handleSubmit}>
                <ReCAPTCHA
                  ref={recaptchaRef}
                  size="invisible" // Clave para reCAPTCHA v3 con esta biblioteca
                  sitekey={RECAPTCHA_SITE_KEY_V3}
                  hl={language} // Opcional: para el idioma de cualquier mensaje de error de reCAPTCHA
                  // No necesitas onChange para v3 si usas executeAsync
                />
                <h2
                  className="mt-0 md:mt-8 text-xl md:text-2xl font-bold text-white mb-3 text-center"
                >
                  {t.formTitle}
                </h2>
                <input type="hidden" name="formType" value="landing-hero-quote" />
                {[
                  { id: "name",    label: t.formNameLabel,    type: "text",  icon: User      },
                  { id: "company", label: t.formCompanyLabel, type: "text",  icon: Building2 },
                  { id: "email",   label: t.formEmailLabel,   type: "email", icon: Mail      },
                  { id: "phone",   label: t.formPhoneLabel,   type: "tel",   icon: Phone     },
                ].map((field) => (
                  <div key={field.id} className="relative group">
                    <label htmlFor={field.id} className="block text-blue-100 mb-1 font-medium text-xs">
                      {field.label}
                    </label>
                    <div className="relative">
                      <input
                        type={field.type}
                        id={field.id}
                        name={field.id}
                        required
                        className="w-full p-2 pl-8 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:ring-1 focus:ring-white focus:border-transparent transition-all group-hover:bg-white/20 text-sm"
                      />
                      <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none">
                        <field.icon className="w-4 h-4 text-white/50" />
                      </div>
                    </div>
                  </div>
                ))}
                <div className="relative group">
                  <label htmlFor="country" className="block text-blue-100 mb-1 font-medium text-xs">
                    {t.formCountryLabel}
                  </label>
                  <CountrySelector
                    value={country}
                    onChange={setCountry}
                    language={language}
                  />
                </div>
                <div className="relative group">
                  <label htmlFor="message" className="block text-blue-100 mb-1 font-medium text-xs">
                    {t.formMessageLabel}
                  </label>
                  <div className="relative">
                    <textarea
                      id="message"
                      name="message"
                      rows={2}
                      required
                      className="w-full p-2 pl-8 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:ring-1 focus:ring-white focus:border-transparent transition-all group-hover:bg-white/20 text-sm"
                    />
                    <div className="absolute top-2 left-0 pl-2 pointer-events-none">
                      <MessageSquare className="w-4 h-4 text-white/50" />
                    </div>
                  </div>
                </div>
                <p className="text-xs text-blue-100/80">
                  {t.formPolicyText}{" "}
                  <a
                    href="/acreditaciones"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-white transition-colors"
                  >
                    {t.formPolicyLinkText}
                  </a>
                  .
                </p>
                <p className="text-xs text-white/70 mt-1">
                  {t.formPrivacyText1}
                  <a href="/privacidad" className="underline hover:text-white">{t.formPrivacyLink}</a>.
                </p>
                {submitted && (
                  <div className="bg-green-500/80 text-white p-2 rounded-lg text-center text-sm mt-2">
                    {t.formSuccessMessage}
                  </div>
                )}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting || submitted}
                  className={`w-full bg-white text-[#1C89BB] font-bold py-2 rounded-lg transition-all duration-200 shadow-lg ${
                    isSubmitting || submitted
                      ? "opacity-70 cursor-not-allowed"
                      : "hover:bg-gray-200"
                  }`}
                >
                  {isSubmitting ? t.formSubmittingButton : t.formSubmitButton}
                </motion.button>
              </form>
            </motion.div>

          </div>
          {/* Keep the Canvas outside the grid, ensure it's behind content */}
        </motion.div>

        {/* Third Screen moved up (previously below second screen) */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          id="third-screen"
          className="w-full bg-[#1C89BB] text-white py-12 md:py-16"
        >
          <div className="max-w-6xl mx-auto px-4 md:px-8">
            <motion.h1
              variants={itemVariants}
              className="text-center text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4"
            >
              {t.thirdTitle}
            </motion.h1>
            <motion.h2
              variants={itemVariants}
              transition={{ delay: 0.2 }}
              className="text-center text-2xl md:text-3xl font-bold mb-8 md:mb-16 text-gray-100"
            >
              {t.thirdSubtitle}
            </motion.h2>
            <motion.div
              variants={itemVariants}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-20"
            >
              {["PANAMÁ", "MÉXICO", "COSTA RICA", "GUATEMALA"].map((country, index) => (
                <Link href={officeLinks[country]} key={country}>
                  <motion.div
                    variants={itemVariants}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    className="relative h-48 md:h-64 rounded-lg overflow-hidden group cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Image
                      src={officeImages[country] || ""}
                      alt={t.offices[country]}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                      style={{ objectFit: "cover" }}
                      priority={index < 2}
                      quality={80}
                      loading={index < 2 ? "eager" : "lazy"}
                      placeholder="blur"
                      blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' fill='%231C89BB'/%3E%3C/svg%3E"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center transition-opacity duration-300 group-hover:bg-opacity-50">
                      <h3 className="text-2xl md:text-3xl font-bold">{t.offices[country]}</h3>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </motion.div>
            <motion.h2
              variants={itemVariants}
              className="text-center text-3xl md:text-4xl font-bold mb-8 md:mb-16"
            >
              {language === "en" ? "OUR SERVICES" : "NUESTROS SERVICIOS"}
            </motion.h2>
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
            >
              {t.services.map((service: Service, index: number) => (
                <motion.div
                  key={service.title}
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className="bg-white p-4 md:p-6 rounded-lg text-center text-[#1C89BB] shadow-md hover:shadow-lg transition-shadow"
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className="flex justify-center mb-3 md:mb-4">
                    <service.icon size={36} className="md:w-12 md:h-12 text-[#1C89BB]" />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold mb-1 md:mb-2">{service.title}</h3>
                  <p className="text-xs md:text-sm text-gray-600">{service.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Second Screen (unchanged content, now appears after third screen) */}
        <motion.div
          variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            id="second-screen"
            className="min-h-[70vh] w-full bg-white text-[#1C89BB] flex items-center justify-center py-12 md:py-16"
        >
          <div className="max-w-4xl mx-auto text-center px-4 md:px-8 space-y-6 md:space-y-8">
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold mb-4 md:mb-8">
              {t.secondTitle}
            </motion.h2>
            <motion.h3 variants={itemVariants} transition={{ delay: 0.2 }} className="text-xl md:text-2xl mb-4 md:mb-8">
              {t.secondSubTitle}
            </motion.h3>
            <motion.p variants={itemVariants} transition={{ delay: 0.4 }} className="text-base md:text-lg mb-6 md:mb-8 text-gray-600">
              {t.secondDescription}
            </motion.p>
            <motion.div variants={itemVariants} transition={{ delay: 0.6 }} className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-4">
              <motion.a
                href="/nuestra_empresa"
                className="bg-[#1C89BB] text-white font-bold py-3 px-6 rounded-md hover:bg-[#0095c7] transition duration-300 flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Building className="mr-2" size={20} />
                {t.buttonCompany}
              </motion.a>
              <motion.a
                href="/directorio"
                className="bg-[#1C89BB] text-white font-bold py-3 px-6 rounded-md hover:bg-[#0095c7] transition duration-300 flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Users className="mr-2" size={20} />
                {t.buttonDirectory}
              </motion.a>
            </motion.div>
          </div>
        </motion.div>

  {/* Cargo Types Section */}
  <DynamicCargoTypes language={language} />

  {/* Partners (Logo Scroll) moved down just above Blog */}
  <DynamicLogoScroll language={language} />

  {/* Blog Section (now below partners) */}
  <DynamicBlogSection language={language} />

        {/* Banner de Oficinas */}
        <BannerOficinas language={language} />

        {/* Footer */}
        <DynamicFooter language={language} />

      </div>

        {/* Botón flotante de WhatsApp */}
        <WhatsAppButton language={language} />

    </div>
  )
}