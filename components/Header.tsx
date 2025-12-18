"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import React, { useState, useRef, useEffect } from "react"
import { Canvas } from "@react-three/fiber"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import {
  Ship,
  Plane,
  Truck,
  Box,
  Warehouse,
  FileSearch,
  Menu,
  Building,
  Award,
  LogIn,
  ExternalLink,
} from "lucide-react"

const servicios = [
  {
    title: "TRANSPORTE",
    items: [
      {
        name: "Logística Marítima",
        icon: Ship,
        description: "Servicios de transporte marítimo internacional",
        url: "/logis-maritima",
      },
      {
        name: "Logística Aérea",
        icon: Plane,
        description: "Soluciones de carga aérea global",
        url: "/logis-aerea",
      },
      {
        name: "Logística Terrestre",
        icon: Truck,
        description: "Distribución terrestre nacional e internacional",
        url: "/logis-terrestre",
      },
    ],
  },
  {
    title: "SERVICIOS ESPECIALIZADOS",
    items: [
      {
        name: "Carga Proyecto",
        icon: Box,
        description: "Manejo de proyectos especiales",
        url: "/carga-proyecto",
      },
      {
        name: "Consultoría Aduanera",
        icon: FileSearch,
        description: "Asesoría en procesos aduaneros",
        url: "/consultoria",
      },
      {
        name: "Almacenamiento",
        icon: Warehouse,
        description: "Soluciones de almacenaje y distribución",
        url: "/almacenamiento",
      },
    ],
  },
]

const compania = [
  {
    title: "COMPAÑÍA",
    items: [
      {
        name: "Nuestra Empresa",
        icon: Building,
        description: "Conozca más sobre nuestra historia y valores",
        url: "/nuestra_empresa",
      },
      {
        name: "Acreditaciones",
        icon: Award,
        description: "Nuestras certificaciones y reconocimientos",
        url: "/acreditaciones",
      },
      { // Added new item
        name: "Tendency",
        icon: ExternalLink,
        description: "Accede al panel de SGestion",
        url: "https://www.sgestion.co/sg_panel/?sg=sg_anker",
      },
    ],
  },
];

const englishServices = [
  {
    title: "TRANSPORTATION",
    items: [
      {
        name: "Maritime Logistics",
        icon: Ship,
        description: "International maritime transportation services",
        url: "/logis-maritima",
      },
      {
        name: "Air Logistics",
        icon: Plane,
        description: "Global air freight solutions",
        url: "/logis-aerea",
      },
      {
        name: "Ground Logistics",
        icon: Truck,
        description: "National and international ground distribution",
        url: "/logis-terrestre",
      },
    ],
  },
  {
    title: "SPECIALIZED SERVICES",
    items: [
      {
        name: "Project Cargo",
        icon: Box,
        description: "Handling of special projects",
        url: "/carga-proyecto",
      },
      {
        name: "Customs Consultancy",
        icon: FileSearch,
        description: "Advisory in customs procedures",
        url: "/consultoria",
      },
      {
        name: "Storage",
        icon: Warehouse,
        description: "Storage and distribution solutions",
        url: "/almacenamiento",
      },
    ],
  },
]

const englishCompany = [
  {
    title: "COMPANY",
    items: [
      {
        name: "Our Company",
        icon: Building,
        description: "Learn more about our history and values",
        url: "/nuestra_empresa",
      },
      {
        name: "Certifications",
        icon: Award,
        description: "Our certifications and awards",
        url: "/acreditaciones",
      },
      { // Added new item
        name: "Tendency",
        icon: ExternalLink,
        description: "Access the SGestion panel",
        url: "https://www.sgestion.co/sg_panel/?sg=sg_anker",
      },
    ],
  },
];

// Offices / Anker Group dropdown data (same label "Anker Group" in both languages as requested)
const groupOffices = [
  {
    title: "OFICINAS",
    items: [
      { name: "Colombia", icon: Building, description: "Oficina Colombia", url: "/" },
      { name: "Panamá", icon: Building, description: "Oficina Panamá", url: "/panama" },
      { name: "México", icon: Building, description: "Oficina México", url: "/mexico" },
      { name: "Costa Rica", icon: Building, description: "Oficina Costa Rica", url: "/costa_rica" },
      { name: "Guatemala", icon: Building, description: "Oficina Guatemala", url: "/guatemala" },
    ],
  },
];
const englishGroupOffices = [
  {
    title: "OFFICES",
    items: [
      { name: "Colombia", icon: Building, description: "Colombia Office", url: "/" },
      { name: "Panama", icon: Building, description: "Panama Office", url: "/panama" },
      { name: "Mexico", icon: Building, description: "Mexico Office", url: "/mexico" },
      { name: "Costa Rica", icon: Building, description: "Costa Rica Office", url: "/costa_rica" },
      { name: "Guatemala", icon: Building, description: "Guatemala Office", url: "/guatemala" },
    ],
  },
];

interface HeaderProps {
  forceOpaque?: boolean
  language: "en" | "es"
  setLanguage: React.Dispatch<React.SetStateAction<"en" | "es">>
}

export default function Header({
  forceOpaque = false,
  language,
  setLanguage,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isTransparent, setIsTransparent] = useState(true)
  const pathname = usePathname()
  const customForceOpaque = forceOpaque || (pathname && pathname.startsWith("/blog"))

  useEffect(() => {
    const handleScroll = () => {
      if (customForceOpaque) {
        setIsTransparent(false)
        return
      }
      if (window.scrollY < window.innerHeight * 0.8) {
        setIsTransparent(true)
      } else {
        setIsTransparent(false)
      }
    }
    window.addEventListener("scroll", handleScroll)
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [customForceOpaque])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      style={{ fontFamily: "Montserrat, sans-serif" }}
      transition={{ duration: 0.8 }}
      className={`fixed top-0 left-0 right-0 z-20 p-1 ${
        customForceOpaque
          ? "bg-[#1C89BB]"
          : isTransparent
          ? "bg-transparent"
          : "bg-[#1C89BB] bg-opacity-80 backdrop-blur-md"
      }`}
    >
      <nav className="flex justify-between items-center max-w-6xl mx-auto">
      <Link href="/" passHref legacyBehavior>
        <a className="flex items-center">
          {/* Ocultar Canvas en dispositivos móviles */}
          <div className="hidden sm:block sm:w-24 sm:h-24">
            <Canvas camera={{ position: [0, 0, 5] }}>
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} />
            </Canvas>
          </div>
          <div className="ml-2">
            <Image
              src="https://ankerweb.s3.us-east-1.amazonaws.com/Logos+Editables+Anker_Mesa+de+trabajo+2_Mesa+de+trabajo+1.webp"
              alt="Anker logo"
              width={500}  
              height={376}
              priority
              className="object-contain h-20 w-auto sm:h-28 sm:w-auto" 
            />
          </div>
        </a>
      </Link>

        <div className="hidden md:flex items-center space-x-6">
          <ul className="flex space-x-6 text-white">
            <DesktopMenuItem
              title={language === "en" ? "Services" : "Servicios"}
              items={language === "en" ? englishServices : servicios}
              isWide={true}
            />
            <DesktopMenuItem
              title={language === "en" ? "Company" : "Compañía"}
              items={language === "en" ? englishCompany : compania}
              isWide={false}
            />
            <DesktopMenuItem
              title="Anker Group"
              items={language === "en" ? englishGroupOffices : groupOffices}
              isWide={false}
            />
            <DesktopMenuItem
              title={language === "en" ? "Commercial" : "Comercializadora"}
              url="/comercializadora"
            />
            <DesktopMenuItem title="Blog" url="/blog" />
            <DesktopMenuItem title="PQR" url="/pqr" />
          </ul>
          <ImageLinkButton
            imageUrl="https://ankerweb.s3.us-east-1.amazonaws.com/PSE+redondo.webp"
            targetUrl="https://ankerlogistica.com/credibanco/"  
            altText="Link pagos PSE" 
          />
          <LoginButton />
          <LanguageToggle language={language} setLanguage={setLanguage} />
        </div>

        <div className="md:hidden flex items-center space-x-4">
          <LoginButton />
          <ImageLinkButton
            imageUrl="https://ankerweb.s3.us-east-1.amazonaws.com/PSE+redondo.webp"
            targetUrl="https://ankerlogistica.com/credibanco/"  
            altText="Link pagos PSE" 
          />
          {/* Se eliminó LanguageToggle de aquí ya que está en el menú desplegable */}
          <button
            className="text-white"
            aria-label="Toggle mobile menu"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
  {isMobileMenuOpen && (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3 }}
      className="md:hidden bg-white mt-4 rounded-lg shadow-lg overflow-hidden fixed top-[72px] left-4 right-4 z-30"
    >
      <MobileMenuItem
        title={language === "en" ? "Services" : "Servicios"}
        items={language === "en" ? englishServices : servicios}
      />
      <MobileMenuItem
        title={language === "en" ? "Company" : "Compañía"}
        items={language === "en" ? englishCompany : compania}
      />
      <MobileMenuItem
        title="Anker Group"
        items={language === "en" ? englishGroupOffices : groupOffices}
      />
      <MobileMenuItem
        title={language === "en" ? "Commercial" : "Comercializadora"}
        url="/comercializadora"
      />
      <MobileMenuItem title="Blog" url="/blog" />
      <MobileMenuItem title="PQR" url="/pqr" />
      
      {/* Botón de cambio de idioma */}
      <div className="px-4 py-3 border-t border-gray-100">
        <button
          onClick={() => setLanguage(language === "es" ? "en" : "es")}
          className="w-full flex items-center justify-between text-gray-800 hover:text-[#1C89BB]"
        >
          <span>{language === "en" ? "Language" : "Idioma"}</span>
          <span className="font-medium text-[#1C89BB]">
            {language === "es" ? "EN" : "ES"}
          </span>
        </button>
      </div>
    </motion.div>
  )}
</AnimatePresence>
    </motion.header>
  )
}

function LanguageToggle({
  language,
  setLanguage,
}: {
  language: "en" | "es"
  setLanguage: React.Dispatch<React.SetStateAction<"en" | "es">>
}) {
  return (
    <motion.button
      onClick={() => setLanguage(language === "es" ? "en" : "es")}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="bg-white text-[#1C89BB] px-4 py-2 rounded-full font-medium flex items-center space-x-2"
    >
      <span>{language === "es" ? "EN" : "ES"}</span>
    </motion.button>
  )
}

function LoginButton() {
  return (
    <Link href="/login" passHref legacyBehavior>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-white text-[#1C89BB] px-4 py-2 rounded-full font-medium flex items-center space-x-2"
      >
        <LogIn className="h-4 w-4" />
        <span>Login</span>
      </motion.button>
    </Link>
  )
}

function ImageLinkButton({ imageUrl, targetUrl, altText }: { imageUrl: string; targetUrl: string; altText: string }) {
  return (
    <Link href={targetUrl} passHref legacyBehavior>
      <motion.a
        href={targetUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.95 }}
        // Ajustar tamaño base para móvil y mantener tamaño en escritorio (md:)
        className="bg-white text-[#1C89BB] p-0 rounded-full font-medium flex items-center justify-center w-16 h-16 md:w-auto md:h-auto" // <-- CLASE MODIFICADA
        aria-label={altText}
      >
        <Image
          src={imageUrl}
          alt={altText}
          // Ajustar tamaño base para móvil y mantener tamaño en escritorio (md:)
          width={64} // <-- VALOR MODIFICADO (Tamaño base para móvil)
          height={64} // <-- VALOR MODIFICADO (Tamaño base para móvil)
          // Podrías añadir clases responsivas aquí si necesitas diferentes tamaños de imagen
          // Ejemplo: className="object-contain w-16 h-16 md:w-14 md:h-14"
          className="object-contain" // <-- Mantener object-contain
        />
      </motion.a>
    </Link>
  );
}



interface MenuItemProps {
  title: string
  items?: typeof servicios | typeof compania
  isWide?: boolean
  url?: string
}

function DesktopMenuItem({ title, items, isWide = false, url }: MenuItemProps) {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLLIElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen && menuRef.current && dropdownRef.current) {
      const menuRect = menuRef.current.getBoundingClientRect()
      const dropdownRect = dropdownRef.current.getBoundingClientRect()
      const viewportWidth = window.innerWidth

      if (menuRect.left + dropdownRect.width > viewportWidth) {
        dropdownRef.current.style.left = "auto"
        dropdownRef.current.style.right = "0"
      } else {
        dropdownRef.current.style.left = "0"
        dropdownRef.current.style.right = "auto"
      }
    }
  }, [isOpen])

  return (
    <motion.li
      ref={menuRef}
      onHoverStart={() => setIsOpen(true)}
      onHoverEnd={() => setIsOpen(false)}
      className="relative"
    >
      <Link href={url || "#"} passHref legacyBehavior>
        <motion.a className="hover:text-[#e6f7ff]" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          {title}
        </motion.a>
      </Link>
      {items && (
        <AnimatePresence>
          {isOpen && (
            <motion.div
              ref={dropdownRef}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className={`absolute mt-2 ${
                isWide ? "w-[600px]" : "w-[300px]"
              } bg-white rounded-xl shadow-xl py-6 z-30 ${
                isWide ? "grid grid-cols-2 gap-6" : ""
              }`}
              onMouseEnter={() => setIsOpen(true)}
              onMouseLeave={() => setIsOpen(false)}
            >
              {items.map((section, index) => (
                <div key={index} className="px-6">
                  <h3 className="text-xs font-semibold text-gray-400 mb-4">{section.title}</h3>
                  <ul className="space-y-4">
                    {section.items.map((item, itemIndex) => (
                      <motion.li key={itemIndex} whileHover={{ x: 4 }} className="group">
                        <Link href={item.url || "#"} passHref legacyBehavior>
                          <motion.a className="flex items-start gap-3 text-gray-600 group-hover:text-[#1C89BB]">
                            <div className="p-2 rounded-lg bg-[#e6f7ff] text-[#1C89BB]">
                              <item.icon className="size-5" />
                            </div>
                            <div>
                              <div className="font-medium mb-0.5">{item.name}</div>
                              <div className="text-sm text-gray-400 group-hover:text-gray-500">
                                {item.description}
                              </div>
                            </div>
                          </motion.a>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </motion.li>
  )
}

interface MobileMenuItemProps {
  title: string
  items?: typeof servicios | typeof compania
  url?: string
}

function MobileMenuItem({ title, items, url }: MobileMenuItemProps) {
  const [isOpen, setIsOpen] = useState(false)

  if (url && !items) {
    return (
      <Link href={url} passHref legacyBehavior>
        <a className="block px-4 py-2 text-gray-800 hover:bg-gray-100">{title}</a>
      </Link>
    )
  }

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100 flex justify-between items-center"
      >
        {title}
        {items && (
          <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
            ▼
          </motion.span>
        )}
      </button>
      {items && (
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-gray-50 px-4 py-2"
            >
              {items.map((section, index) => (
                <div key={index} className="mb-4">
                  <h3 className="text-xs font-semibold text-gray-400 mb-2">{section.title}</h3>
                  <ul className="space-y-2">
                    {section.items.map((item, itemIndex) => (
                      <li key={itemIndex}>
                        <Link href={item.url || "#"} passHref legacyBehavior>
                          <a className="flex items-center gap-2 text-gray-600 hover:text-[#1C89BB]">
                            <item.icon className="size-4" />
                            <span>{item.name}</span>
                          </a>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  )
}