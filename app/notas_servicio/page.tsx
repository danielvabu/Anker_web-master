    "use client"
    import React, { useEffect, useState } from "react"
    import { motion } from "framer-motion"
    import Header from "@/components/Header"
    import Footer from "@/components/Footer"
    
    interface CardData {
      title: string;
      pdfLink: string;
    }
    
    const cards: CardData[] = [
      { title: "CONDICIONES CONTRACTUALES", pdfLink: "https://ankerweb.s3.us-east-1.amazonaws.com/Notas+al+servicio/Condiciones+contractuales+Anker+2025.pdf" },
      { title: "Notas de las cotizaciones FCL ", pdfLink: "https://ankerweb.s3.us-east-1.amazonaws.com/Notas+al+servicio/Notas+de+las+cotizaciones+Anker+FCL+2025.pdf" },
      { title: "Notas de las cotizaciones LCL", pdfLink: "https://ankerweb.s3.us-east-1.amazonaws.com/Notas+al+servicio/Notas+de+las+cotizaciones+Anker+LCL+2025.pdf" },
      { title: "NOTAS COTIZACIONES ALMACENAMIENTO", pdfLink: "https://ankerweb.s3.us-east-1.amazonaws.com/Notas+al+servicio/NOTAS+COTIZACIONES+ALMACENAMIENTO.pdf" },
      { title: "NOTAS COTIZACIONES CARGA BREAK BULK", pdfLink: "https://ankerweb.s3.us-east-1.amazonaws.com/Notas+al+servicio/NOTAS+COTIZACIONES+CARGA+BREAK+BULK.pdf" },
      { title: "NOTAS COTIZACIONES TRANSPORTE OTM", pdfLink: "https://ankerweb.s3.us-east-1.amazonaws.com/Notas+al+servicio/NOTAS+COTIZACIONES+TRANSPORTE+OTM.pdf" },
      { title: "NOTAS COTIZACIONES TRANSPORTE TERRESTRE", pdfLink: "https://ankerweb.s3.us-east-1.amazonaws.com/Notas+al+servicio/NOTAS+COTIZACIONES+TRANSPORTE+TERRESTRE.pdf" },
      { title: "NOTAS DE SERVICIO DEPÓSITOS ADUANEROS", pdfLink: "https://ankerweb.s3.us-east-1.amazonaws.com/Notas+al+servicio/NOTAS+DE+SERVICIO+DEP%C3%93SITOS+ADUANEROS.pdf" },
    ]
    
    const cardVariants = {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    }
    
    const CardsPage: React.FC = () => {
      const [language, setLanguage] = useState<"en" | "es">("es")
    
      useEffect(() => {
        const userLang = navigator.language
        if (userLang.startsWith("en")) {
          setLanguage("en")
        }
      }, [])
    
      return (
        <div className="min-h-screen bg-gray-50">
          <Header forceOpaque={true} language={language} setLanguage={setLanguage} />
          {/* Se aumenta el padding superior para una mayor distancia respecto al header */}
          <main className="py-12 px-4 pt-32">
            <div className="max-w-6xl mx-auto">
              <h1 className="text-4xl font-bold text-center text-[#0F4B66] mb-8">
                {language === "en" ? "NOTES AND SERVICE CONDITIONS" : "NOTAS Y CONDICIONES AL SERVICIO"}
              </h1>
              {/* Banner debajo del título */}
              <p className="text-center text-xl text-[#0F4B66] mb-12">
                {language === "en"
                  ? "Below you will find all the documentation related to the various business lines at Anker Logistics and Cargo."
                  : "A continuación encontrará toda la documentación relacionada con las diferentes líneas de negocio en Anker Logística y Carga."}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {cards.map((card, index) => (
                  <motion.div
                    key={index}
                    className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 relative overflow-hidden"
                    initial="hidden"
                    animate="visible"
                    variants={cardVariants}
                    whileHover={{ scale: 1.03 }}
                  >
                    <h2 className="text-2xl font-bold text-[#0F4B66] mb-4">
                      {card.title}
                    </h2>
                    <a
                      href={card.pdfLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-[#1C89BB] text-white font-bold py-3 px-6 rounded-full hover:bg-[#166A91] transition duration-300"
                    >
                      {language === "en" ? "Download PDF" : "Descargar PDF"}
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>
          </main>
          <Footer language={language} />
        </div>
      )
    }
    
    export default CardsPage