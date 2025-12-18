"use client"

import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState, useEffect, useRef } from "react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import Image from "next/image"
import {
  countries,
  colombiaData,
  panamaData,
  costaRicaData,
  mexicoData,
  guatemalaData,
  DirectoryItem
} from "./data"

type Column = { key: keyof DirectoryItem; label: string }

type DirectorySectionProps = {
  id?: string
  title: { en: string; es: string }
  search: string
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  clearSearch: () => void
  // For paginated data, data is a 2D array
  data: DirectoryItem[] | DirectoryItem[][]
  // These props are used only if data is paginated
  page?: number
  totalPages?: number
  onPageChange?: (page: number) => void
  columns: Column[]
  language: "en" | "es"
}

// Utility to normalize and filter data
const normalizeText = (text: string) => {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
}

const filterData = (data: DirectoryItem[], searchTerm: string): DirectoryItem[] => {
  if (!searchTerm) return data

  const normalizedSearch = normalizeText(searchTerm)
  return data.filter((item) =>
    Object.values(item).some((value) => {
      if (value === null || value === undefined) return false
      return normalizeText(value.toString()).includes(normalizedSearch)
    })
  )
}

function DirectorySection({
  id,
  title,
  search,
  onSearchChange,
  clearSearch,
  data,
  page,
  totalPages,
  onPageChange,
  columns,
  language
}: DirectorySectionProps) {
  // Get the items based on if data is paginated or not
  const getItems = (): DirectoryItem[] => {
    if (page !== undefined && Array.isArray(data[0])) {
      // Paginated: if no search, use active page; otherwise flatten and filter
      if (!search) {
        return (data as DirectoryItem[][])[page - 1] || []
      } else {
        return filterData((data as DirectoryItem[][]).flat(), search)
      }
    } else {
      // Non-paginated list
      return filterData(data as DirectoryItem[], search)
    }
  }

  const items = getItems()

  const noResultsText = language === "en" ? `No results found for "${search}"` : `No se encontraron resultados para "${search}"`
  const searchPlaceholder = language === "en" ? "Search..." : "Buscar..."

  return (
    <div id={id} className="mt-12">
      <h2 className="text-3xl font-bold text-white mb-6 py-3 px-6 bg-gradient-to-r from-anker-blue-light to-anker-blue-dark rounded-lg shadow-md inline-block">
        {title[language]}
      </h2>
      <div className="mb-6 flex justify-end">
        <div className="relative w-64">
          <Input
            type="text"
            placeholder={searchPlaceholder}
            value={search}
            onChange={onSearchChange}
            className="pl-10 pr-4 py-2 border border-gray-200 rounded-full bg-white/90 shadow-sm focus:border-anker-blue-light focus:ring focus:ring-anker-blue-light/20 transition-all duration-300"
          />
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-anker-blue-light" />
          {search && (
            <button
              onClick={clearSearch}
              className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl shadow-lg border border-gray-100">
        <table className="w-full border-collapse bg-white">
          <thead>
            <tr className="bg-gradient-to-r from-anker-blue-dark to-anker-blue-light text-white">
              {columns.map((col, idx) => (
                <th key={idx} className="p-3 text-left font-medium">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.length > 0 ? (
              items.map((item, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-sky-50 transition-colors">
                  {columns.map((col, idx) => (
                    <td key={idx} className="p-3">
                        {item[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr className="border-b border-gray-100">
                <td className="p-3 text-center" colSpan={columns.length}>
                  {noResultsText}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Render pagination if provided and there is no active search */}
      {onPageChange && !search && totalPages && (
        <div className="flex justify-center mt-8">
          <nav className="flex items-center space-x-2">
            <button
              onClick={() => onPageChange(page && page > 1 ? page - 1 : 1)}
              className="p-2 text-gray-600 hover:text-anker-blue-light hover:bg-gray-100 rounded-full transition-colors"
              aria-label={language === "en" ? "Previous Page" : "Página anterior"}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNumber = idx + 1
              return (
                <button
                  key={pageNumber}
                  onClick={() => onPageChange(pageNumber)}
                  className={`w-8 h-8 flex items-center justify-center rounded-full ${
                    page === pageNumber
                      ? "bg-anker-blue-light text-white shadow-md"
                      : "text-gray-600 hover:bg-gray-100"
                  } transition-colors`}
                >
                  {pageNumber}
                </button>
              )
            })}
            <button
              onClick={() =>
                onPageChange(page && page < totalPages ? page + 1 : totalPages)
              }
              className="p-2 text-gray-600 hover:text-anker-blue-light hover:bg-gray-100 rounded-full transition-colors"
              aria-label={language === "en" ? "Next Page" : "Página siguiente"}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </nav>
        </div>
      )}
    </div>
  )
}

export default function DirectorioPage() {
  const [colombiaPage, setColombiaPage] = useState(1)
  const [mexicoPage, setMexicoPage] = useState(1)
  const [currentCountry, setCurrentCountry] = useState(0)
  const [randomValues, setRandomValues] = useState<number[]>([])
  const numberOfCircles = 10
  const isMounted = useRef(false)
  const [language, setLanguage] = useState<"en" | "es">("es")

  useEffect(() => {
    // Detect browser language on component mount
    if (typeof navigator !== "undefined") {
      if (navigator.language.toLowerCase().startsWith("en")) {
        setLanguage("en")
      } else {
        setLanguage("es")
      }
    }
  }, [])

  useEffect(() => {
    isMounted.current = true
    if (isMounted.current) {
      const newRandomValues = Array.from({ length: numberOfCircles * 5 }, () =>
        Math.random()
      )
      setRandomValues(newRandomValues)
    }
    return () => {
      isMounted.current = false
    }
  }, [])

  const [colombiaSearch, setColombiaSearch] = useState("")
  const [panamaSearch, setPanamaSearch] = useState("")
  const [costaRicaSearch, setCostaRicaSearch] = useState("")
  const [mexicoSearch, setMexicoSearch] = useState("")
  const [guatemalaSearch, setGuatemalaSearch] = useState("")

  const handleColombiaSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setColombiaSearch(e.target.value)
  }
  const handlePanamaSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPanamaSearch(e.target.value)
  }
  const handleCostaRicaSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCostaRicaSearch(e.target.value)
  }
  const handleMexicoSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMexicoSearch(e.target.value)
  }
  const handleGuatemalaSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setGuatemalaSearch(e.target.value)
  }

  const handleColombiaPageChange = (page: number) => {
    setColombiaPage(page)
    document.getElementById("colombia-directory")?.scrollIntoView({ behavior: "smooth" })
  }
  const handleMexicoPageChange = (page: number) => {
    setMexicoPage(page)
    document.getElementById("mexico-directory")?.scrollIntoView({ behavior: "smooth" })
  }

  const goToCountry = (index: number) => {
    setCurrentCountry(index)
  }
  const nextCountry = () => {
    setCurrentCountry((prev) => (prev + 1) % countries.length)
  }
  const prevCountry = () => {
    setCurrentCountry((prev) => (prev - 1 + countries.length) % countries.length)
  }

  const pageTitle = language === "en" ? "Global Directory" : "Directorio Global"
  const pageSubtitle = language === "en"
    ? "All contact information for Anker Logística y Carga SAS"
    : "Toda la información de contacto de Anker Logística y Carga SAS"
  const sectionTitle = language === "en" ? "It's the perfect time to contact us" : "Es el momento perfecto para contactarnos"
  const sectionDescription1 = language === "en"
    ? "We are Anker Logística y Carga SAS, we offer coordination and advice services in international cargo transport logistics, in the maritime, air and land modalities."
    : "Somos Anker Logística y Carga SAS, ofrecemos servicios de coordinación y asesoría en logística de transporte internacional de carga, en las modalidades marítima, aérea y terrestre."
  const sectionDescription2 = language === "en"
    ? "Below you will find our international directory."
    : "A continuación encontrarás nuestro directorio internacional."
  const whatsappText = language === "en" ? "Write us!" : "¡Escríbenos!"
  const geographicTerritory = language === "en" ? "Our Geographic Territory" : "Nuestro territorio Geográfico"
  const territoryDescription1 = language === "en"
    ? "We are leaders in the logistics sector, with more than 15 years of experience in international cargo transportation. We have a wide network of International Agents and an efficient and reliable global coverage system that allows us to provide the best service with the best times in the market."
    : "Somos líderes en el sector logístico, con más de 15 años de experiencia en Transporte internacional de Carga. Contamos con una amplia red de Agentes Internacionales y un sistema de cobertura global, eficiente y confiable que nos permite brindar el mejor servicio con los mejores tiempos del mercado."
  const territoryDescription2 = language === "en"
    ? "Our organization has an international presence in countries such as:"
    : "Nuestra organización cuenta con presencia internacional en países como:"
  const territoryCountries = language === "en"
    ? "Colombia, Panama, Mexico, Guatemala, Costa Rica, Venezuela and the United States"
    : "Colombia, Panamá, México, Guatemala, Costa Rica, Venezuela y Estados Unidos"
  const ctaText = language === "en" ? "We are ready to move the world for you!" : "¡Estamos listos para mover el mundo por ti!"

  return (
    <main className="min-h-screen bg-white font-sans">
      <Header language={language} setLanguage={setLanguage} />
      <div className="relative h-[250px] w-full bg-gradient-to-r from-anker-blue-dark via-sky-600 to-anker-blue-light flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full">
            {randomValues.length > 0 &&
              [...Array(numberOfCircles)].map((_, i) => (
                <div
                  key={i}
                  className="absolute rounded-full bg-white/30"
                  style={{
                    width: `${randomValues[i * 5] * 200 + 50}px`,
                    height: `${randomValues[i * 5 + 1] * 200 + 50}px`,
                    top: `${randomValues[i * 5 + 2] * 100}%`,
                    left: `${randomValues[i * 5 + 3] * 100}%`,
                    opacity: randomValues[i * 5 + 4] * 0.5
                  }}
                />
              ))}
          </div>
        </div>
        <div className="z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-2 tracking-tight">
            {pageTitle}
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            {pageSubtitle}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 bg-gray-50 rounded-3xl -mt-10 shadow-lg relative z-10">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-anker-blue-dark flex items-center">
            {sectionTitle}
            <div className="ml-4 h-[2px] bg-gradient-to-r from-anker-blue-light to-transparent flex-grow"></div>
          </h2>
          <p className="text-lg text-gray-700">
            {sectionDescription1}
          </p>
          <p className="text-lg text-gray-700">
            {sectionDescription2}
          </p>
        <div className="inline-block">
          <Button
            variant="outline"
            className="flex items-center gap-3 text-white border-[#25D366] hover:bg-[#25D366]/10 px-6 py-5 text-lg rounded-full bg-[#25D366] transition-all duration-300 shadow-md hover:shadow-lg"
          >
            <Image
              src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
              alt="WhatsApp Logo"
              width={24}
              height={24}
              className="w-6 h-6"
            />
            {whatsappText}
          </Button>
        </div>

          {/* Colombia Section */}
          <DirectorySection
            id="colombia-directory"
            title={{ en: "Anker Colombia Directory", es: "Directorio Anker Colombia" }}
            search={colombiaSearch}
            onSearchChange={handleColombiaSearch}
            clearSearch={() => setColombiaSearch("")}
            data={colombiaData}
            page={colombiaPage}
            totalPages={colombiaData.length}
            onPageChange={handleColombiaPageChange}
            columns={[
              { key: "area", label: language === "en" ? "Area" : "Área" },
              { key: "ciudad", label: language === "en" ? "City" : "Ciudad" },
              { key: "cargo", label: language === "en" ? "Position" : "Cargo" },
              { key: "ext", label: "Ext" },
              { key: "correo", label: language === "en" ? "Email" : "Correo electrónico" },
              { key: "celular", label: language === "en" ? "Mobile" : "Celular" }
            ]}
            language={language}
          />

          {/* Panamá Section */}
          <DirectorySection
            title={{ en: "Anker Panama Directory", es: "Directorio Anker Panamá" }}
            search={panamaSearch}
            onSearchChange={handlePanamaSearch}
            clearSearch={() => setPanamaSearch("")}
            data={panamaData}
            columns={[
              { key: "area", label: language === "en" ? "Area" : "Área" },
              { key: "ciudad", label: language === "en" ? "City" : "Ciudad" },
              { key: "cargo", label: language === "en" ? "Position" : "Cargo" },
              { key: "ext", label: "Ext" },
              { key: "correo", label: language === "en" ? "Email" : "Correo electrónico" },
              { key: "celular", label: language === "en" ? "Mobile" : "Celular" }
            ]}
            language={language}
          />

          {/* Costa Rica Section */}
          <DirectorySection
            title={{ en: "Anker Costa Rica Directory", es: "Directorio Anker Costa Rica" }}
            search={costaRicaSearch}
            onSearchChange={handleCostaRicaSearch}
            clearSearch={() => setCostaRicaSearch("")}
            data={costaRicaData}
            columns={[
              { key: "area", label: language === "en" ? "Area" : "Área" },
              { key: "ciudad", label: language === "en" ? "City" : "Ciudad" },
              { key: "cargo", label: language === "en" ? "Position" : "Cargo" },
              { key: "ext", label: "Ext" },
              { key: "correo", label: language === "en" ? "Email" : "Correo electrónico" },
              { key: "celular", label: language === "en" ? "Mobile" : "Celular" }
            ]}
            language={language}
          />

          {/* México Section */}
          <DirectorySection
            id="mexico-directory"
            title={{ en: "Anker Mexico Directory", es: "Directorio Anker México" }}
            search={mexicoSearch}
            onSearchChange={handleMexicoSearch}
            clearSearch={() => setMexicoSearch("")}
            data={mexicoData}
            page={mexicoPage}
            totalPages={mexicoData.length}
            onPageChange={handleMexicoPageChange}
            columns={[
              { key: "area", label: language === "en" ? "Area" : "Área" },
              { key: "ciudad", label: language === "en" ? "City" : "Ciudad" },
              { key: "cargo", label: language === "en" ? "Position" : "Cargo" },
              { key: "correo", label: language === "en" ? "Email" : "Correo electrónico" },
              { key: "celular", label: language === "en" ? "Mobile" : "Celular" }
            ]}
            language={language}
          />

          {/* Guatemala Section */}
          <DirectorySection
            title={{ en: "Anker Guatemala Directory", es: "Directorio Anker Guatemala" }}
            search={guatemalaSearch}
            onSearchChange={handleGuatemalaSearch}
            clearSearch={() => setGuatemalaSearch("")}
            data={guatemalaData}
            columns={[
              { key: "area", label: language === "en" ? "Area" : "Área" },
              { key: "ciudad", label: language === "en" ? "City" : "Ciudad" },
              { key: "cargo", label: language === "en" ? "Position" : "Cargo" },
              { key: "ext", label: "Ext" },
              { key: "correo", label: language === "en" ? "Email" : "Correo electrónico" },
              { key: "celular", label: language === "en" ? "Mobile" : "Celular" }
            ]}
            language={language}
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 mt-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-[450px] rounded-2xl overflow-hidden shadow-xl bg-gray-200 transform transition-all duration-500 hover:scale-[1.02]">
            <div className="relative h-full">
              <Image
                src={countries[currentCountry].image || "/placeholder.svg"}
                alt={`${countries[currentCountry].name}`}
                fill
                style={{ objectFit: "cover" }}
                className="rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-12 left-0 w-full px-8">
                <h3 className="text-6xl font-bold text-white mb-3 tracking-tight">
                  {countries[currentCountry].name}
                </h3>
                <div className="h-1 w-24 bg-anker-blue-light rounded-full"></div>
              </div>
              <button
                onClick={prevCountry}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-anker-blue-light/70 rounded-full p-2 transition-all duration-300 backdrop-blur-sm"
                aria-label={language === "en" ? "Previous Country" : "País anterior"}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={nextCountry}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-anker-blue-light/70 rounded-full p-2 transition-all duration-300 backdrop-blur-sm"
                aria-label={language === "en" ? "Next Country" : "Siguiente país"}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-3">
                {countries.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToCountry(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      currentCountry === index
                        ? "bg-anker-blue-light transform scale-125"
                        : "bg-white/50 hover:bg-white/80"
                    }`}
                    aria-label={language === "en" ? `Go to ${countries[index].name}` : `Ir a ${countries[index].name}`}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-6 bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
            <h2 className="text-3xl font-bold text-anker-blue-dark">
              {geographicTerritory}
              <div className="h-1 w-48 bg-gradient-to-r from-anker-blue-light to-transparent rounded-full mt-3"></div>
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {territoryDescription1}
            </p>
            <p className="text-gray-700 leading-relaxed">
              {territoryDescription2}{" "}
              <span className="italic font-medium text-anker-blue-dark">
                {territoryCountries}
              </span>
              .
            </p>
            <div className="mt-8 bg-gradient-to-r from-anker-blue-dark to-anker-blue-light p-5 rounded-xl text-white">
              <p className="text-xl italic font-medium">{ctaText}</p>
            </div>
          </div>
        </div>
      </div>
      <Footer language={language} />
    </main>
  )
}