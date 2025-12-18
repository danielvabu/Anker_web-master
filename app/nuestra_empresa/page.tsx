"use client"
import { motion, useAnimation, Variants } from "framer-motion"
import type React from "react"
import { useEffect, useRef, useState } from "react"
import { useInView } from "react-intersection-observer"
import { Montserrat } from "next/font/google"
import { Users, Award, Globe, Shield, Scale, Clock } from "lucide-react"
import Image from "next/image"
import WhatsAppButton from "@/components/whatsapp" 
import Header from "@/components/Header"
import Footer from "@/components/Footer"

const montserrat = Montserrat({ subsets: ["latin"] })

interface TimelineItemProps {
  year: number
  title: string
  description: string
  index: number
}

interface TeamMemberProps {
  name: string
  position: string
  image: string
}

interface ValueCardProps {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  index: number
}

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

const TimelineItem = ({ year, title, description, index }: TimelineItemProps) => {
  const itemRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const currentItem = itemRef.current
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true)
            if (currentItem) observer.unobserve(currentItem)
          }
        })
      },
      {
        threshold: 0.1,
      }
    )

    if (currentItem) {
      observer.observe(currentItem)
    }

    return () => {
      if (currentItem) {
        observer.unobserve(currentItem)
      }
    }
  }, [])

  return (
    <motion.div
      ref={itemRef}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      className="flex flex-col md:flex-row items-start gap-4 mb-12 relative"
    >
      {index !== 3 && (
        <motion.div
          initial={{ height: 0 }}
          animate={inView ? { height: "100%" } : { height: 0 }}
          transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
          className="absolute left-[2.5rem] top-16 w-0.5 bg-[#1C89BB]/20 hidden md:block"
        />
      )}

      <div className="flex-none relative z-10">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : { scale: 0 }}
          transition={{ duration: 0.3, delay: index * 0.2 }}
          className="bg-[#1C89BB] text-white text-2xl font-bold px-6 py-2 rounded-lg shadow-lg"
        >
          {year}
        </motion.div>
      </div>
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        animate={inView ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
        transition={{ duration: 0.5, delay: index * 0.2 + 0.2 }}
        className="flex-grow bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
      >
        <h3 className="text-xl font-bold text-[#0F4B66] mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </motion.div>
    </motion.div>
  )
}

const ValueCard = ({ icon: Icon, title, description, index }: ValueCardProps) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
    >
      <Icon className="w-12 h-12 text-[#1C89BB] mb-4" />
      <h3 className="text-xl font-bold text-[#0F4B66] mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  )
}

const TeamMemberCard = ({ member, index }: { member: TeamMemberProps; index: number }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
    >
      <div className="relative h-[300px]">
        <Image
          src={member.image || "/placeholder.svg"}
          alt={member.name}
          fill
          style={{ objectFit: "cover", objectPosition: "top" }}
        />
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.3, delay: index * 0.2 + 0.3 }}
        className="p-6"
      >
        <h3 className="text-xl font-bold text-[#0F4B66] mb-1">{member.name}</h3>
        <p className="text-[#1C89BB]">{member.position}</p>
      </motion.div>
    </motion.div>
  )
}

export default function NuestraCompania() {
  const controls = useAnimation()
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })
  const [language, setLanguage] = useState<"en" | "es">("es")

  useEffect(() => {
    if (inView) {
      controls.start("visible")
    }
  }, [controls, inView])

  useEffect(() => {
    const userLang = navigator.language
    if (userLang.startsWith("en")) {
      setLanguage("en")
    }
  }, [])

  const t = {
    heroTitle: language === "en" ? "Our Company" : "Nuestra Compañía",
    heroSubtitle:
      language === "en"
        ? "More than 18 years of experience in international logistics"
        : "Más de 18 años de experiencia en logística internacional",
    globalPresence: language === "en" ? "Global Presence" : "Presencia Global",
    employees: language === "en" ? "+100 Employees" : "+100 Empleados",
    isoCertification: language === "en" ? "ISO 9001 Certification" : "Certificación ISO 9001",
    ourHistory: language === "en" ? "Our History" : "Nuestra Historia",
    historyCommitment:
      language === "en"
        ? "Today, we remain committed to excellence in every aspect of our services."
        : "Hoy, seguimos comprometidos con la excelencia en cada aspecto de nuestros servicios.",
    ourValues: language === "en" ? "Our Values" : "Nuestros Valores",
    valuesDescription:
      language === "en"
        ? "The values that define us and guide our actions in every project and service we offer."
        : "Los valores que nos definen y guían nuestras acciones en cada proyecto y servicio que ofrecemos.",
    managementTeam: language === "en" ? "Management Team" : "Equipo Directivo",
    teamDescription:
      language === "en"
        ? "Our leadership team combines decades of experience in international logistics."
        : "Nuestro equipo de liderazgo combina décadas de experiencia en logística internacional.",
    ctaTitle: language === "en" ? "Ready to work with us?" : "¿Listo para trabajar con nosotros?",
    ctaDescription:
      language === "en"
        ? "Join the more than 1000 clients who trust our experience and professionalism."
        : "Únete a los más de 1000 clientes que confían en nuestra experiencia y profesionalismo.",
    contactUs: language === "en" ? "Contact Us" : "Contáctanos",
  }

  const timelineData: TimelineItemProps[] = [
    {
      year: 2007,
      title: language === "en" ? "Company Foundation" : "Fundación de la compañía",
      description:
        language === "en"
          ? "Created to meet the needs of the different links in the logistics chain and the different actors involved in it."
          : "Creada con el fin de satisfacer las necesidades de los diferentes eslabones de la cadena logística y los diferentes actores que en ella intervienen.",
      index: 0,
    },
    {
      year: 2010,
      title: language === "en" ? "Service Expansion" : "Expansión de Servicios",
      description:
        language === "en"
          ? "We implement the management, coordination and supervision of the transport of goods with different means at national and international level, for import and export cargo."
          : "Implementamos la gestión, coordinación y supervisión del transporte de mercancías con los diferentes medios a nivel nacional e internacional, para carga de importación y exportación.",
      index: 1,
    },
    {
      year: 2015,
      title: language === "en" ? "Quality Policy" : "Política de Calidad",
      description:
        language === "en"
          ? "We established a quality policy based on customer satisfaction, cost minimization and profit generation for the different actors in foreign trade."
          : "Establecimos una política de calidad basada en la satisfacción de los clientes, la minimización de los costos y la generación de utilidades para los diferentes actores del comercio exterior.",
      index: 2,
    },
    {
      year: 2020,
      title: language === "en" ? "Commitment and Experience" : "Compromiso y Experiencia",
      description:
        language === "en"
          ? "We reinforce our commitment to the development and economic growth of the country. Our officials accumulate more than 10 years of experience, providing a scenario of tranquility and satisfaction for our customers."
          : "Reforzamos nuestro compromiso con el desarrollo y crecimiento económico del país. Nuestros funcionarios acumulan más de 10 años de experiencia, proporcionando un escenario de tranquilidad y satisfacción para nuestros clientes.",
      index: 3,
    },
  ]

  const valuesData: Omit<ValueCardProps, "index">[] = [
    {
      icon: Scale,
      title: language === "en" ? "Commitment" : "Compromiso",
      description:
        language === "en"
          ? "Total dedication to meet and exceed the expectations of our clients."
          : "Dedicación total a cumplir y superar las expectativas de nuestros clientes.",
    },
    {
      icon: Shield,
      title: language === "en" ? "Ethics" : "Ética",
      description:
        language === "en"
          ? "We act with integrity and respect in all our operations."
          : "Actuamos con integridad y respeto en todas nuestras operaciones.",
    },
    {
      icon: Users,
      title: language === "en" ? "Teamwork" : "Trabajo en equipo",
      description:
        language === "en"
          ? "Effective collaboration to achieve common goals."
          : "Colaboración efectiva para lograr objetivos comunes.",
    },
    {
      icon: Award,
      title: language === "en" ? "Quality" : "Calidad",
      description:
        language === "en" ? "Excellence in every aspect of our services." : "Excelencia en cada aspecto de nuestros servicios.",
    },
    {
      icon: Clock,
      title: language === "en" ? "Experience" : "Experiencia",
      description:
        language === "en"
          ? "Years of knowledge and expertise in international logistics."
          : "Años de conocimiento y expertise en logística internacional.",
    },
    {
      icon: Globe,
      title: language === "en" ? "Transparency" : "Transparencia",
      description:
        language === "en"
          ? "Clear and honest communication in all our interactions."
          : "Comunicación clara y honesta en todas nuestras interacciones.",
    },
    {
      icon: Shield,
      title: language === "en" ? "Trust" : "Confianza",
      description:
        language === "en"
          ? "We build lasting relationships based on reliability."
          : "Construimos relaciones duraderas basadas en la fiabilidad.",
    },
  ]

  const teamData: TeamMemberProps[] = [
    {
      name: "James Ortiz",
      position: language === "en" ? "Executive Director" : "Director Ejecutivo",
      image: "https://ankerweb.s3.us-east-1.amazonaws.com/james+Ortiz.webp?height=400&width=300",
    },
    {
      name: "Gustavo Amaya",
      position: language === "en" ? "Controller and International Manager" : "Controller y gerente internacional",
      image: "https://ankerweb.s3.us-east-1.amazonaws.com/Gustavo-Ortiz.webp?height=400&width=300",
    },
    {
      name: "Andrea Manrique",
      position: "Overseas manager",
      image: "https://ankerweb.s3.us-east-1.amazonaws.com/Andrea+Manrique.webp?height=400&width=300",
    },
  ]

  return (
    <div className={`relative w-full ${montserrat.className}`}>
      <Header language={language} setLanguage={setLanguage} />
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F4B66] via-[#166A91] to-[#1C89BB]">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/3063470/pexels-photo-3063470.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2&height=1080&width=1920"
            alt="Imagen corporativa"
            fill
            style={{ objectFit: "cover" }}
            className="opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F4B66]/50 to-[#0F4B66]/90" />
        </div>
        <div className="container mx-auto px-4 z-10 text-center">
          <motion.div initial="hidden" animate="visible" variants={itemVariants} className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">{t.heroTitle}</h1>
            <p className="text-xl md:text-2xl text-[#7FC9EC] mb-8">{t.heroSubtitle}</p>
            <div className="flex flex-wrap justify-center gap-4 text-white">
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                <span>{t.globalPresence}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                <span>{t.employees}</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                <span>{t.isoCertification}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <motion.section
        ref={ref}
        variants={sectionVariants}
        initial="hidden"
        animate={controls}
        className="py-20 bg-gray-100"
      >
        <div className="container mx-auto px-4">
          <motion.h2 variants={itemVariants} className="text-4xl font-bold text-[#0F4B66] mb-12 text-center">
            {t.ourHistory}
          </motion.h2>
          <div className="max-w-4xl mx-auto">
            {timelineData.map((item, index) => (
              <TimelineItem key={index} {...item} />
            ))}
          </div>

          <motion.div variants={itemVariants} className="mt-16 text-center">
            <p className="text-xl text-[#0F4B66]">{t.historyCommitment}</p>
          </motion.div>
        </div>
      </motion.section>

      <motion.section variants={sectionVariants} initial="hidden" animate="visible" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div variants={itemVariants} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-[#0F4B66] mb-4">{t.ourValues}</h2>
            <p className="text-gray-600">{t.valuesDescription}</p>
          </motion.div>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">
            {valuesData.map((valor, index) => (
              <ValueCard key={index} {...valor} index={index} />
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section variants={sectionVariants} initial="hidden" animate="visible" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div variants={itemVariants} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-[#0F4B66] mb-4">{t.managementTeam}</h2>
            <p className="text-gray-600">{t.teamDescription}</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {teamData.map((member, index) => (
              <TeamMemberCard key={index} member={member} index={index} />
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        className="py-20 bg-gradient-to-r from-[#0F4B66] to-[#1C89BB]"
      >
        <div className="container mx-auto px-4 text-center">
          <motion.div variants={itemVariants} className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-6">{t.ctaTitle}</h2>
            <p className="text-[#7FC9EC] mb-8">{t.ctaDescription}</p>
            <a
              href={`https://wa.me/3011264653?text=Hola%20me%20gustar%C3%ADa%20saber%20m%C3%A1s%20informaci%C3%B3n`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-[#1C89BB] font-bold py-3 px-8 rounded-full hover:bg-[#7FC9EC] hover:text-white transition duration-300"
            >
              {t.contactUs}
            </a>
          </motion.div>
        </div>
      </motion.section>
      <Footer language={language} />
      {/* Botón flotante de WhatsApp */}
      <WhatsAppButton language={language} />
    </div>
  )
}