"use client"
import React from "react"
import { Calculator } from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface SubmitSectionProps {
  language: "en" | "es"
  onSubmit: (e: React.FormEvent) => void
}

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export const SubmitSection: React.FC<SubmitSectionProps> = ({
  language,
  onSubmit,
}) => {
  return (
    <>
      {/* Submit Button */}
      <motion.div variants={fadeInUp} className="flex justify-center pt-2">
        <Button
          type="submit"
          size="lg"
          onClick={onSubmit}
          className="bg-gradient-to-r from-[#0F4B66] to-[#1C89BB] text-white px-10 sm:px-12 py-3 sm:py-3 text-base sm:text-lg font-semibold hover:from-[#1C89BB] hover:to-[#0F4B66] transition-all duration-300 rounded-lg shadow-md hover:shadow-lg"
        >
          <Calculator className="w-5 h-5 mr-2" />
          {language === "en" ? "GET QUOTE" : "OBTENER COTIZACIÓN"}
        </Button>
      </motion.div>

      {/* Help Section */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="text-center"
      >
        <Card className="border-[#1C89BB]/20 bg-gradient-to-br from-gray-50/50 to-blue-50/50 dark:from-gray-800/30 dark:to-blue-900/30 shadow-sm rounded-lg dark:border-gray-700">
          <CardContent className="p-6 sm:p-8">
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
              {language === "en" ? "Need Help?" : "¿Necesitas Ayuda?"}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-5 sm:mb-6 text-sm sm:text-base">
              {language === "en"
                ? "Our logistics experts are ready to help you find the best shipping solution."
                : "Nuestros expertos en logística están listos para ayudarte a encontrar la mejor solución."}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Button
                variant="outline"
                className="border-[#1C89BB] text-[#1C89BB] hover:bg-[#1C89BB]/10 dark:hover:bg-[#1C89BB]/20 transition-colors"
                onClick={() => alert(language === "en" ? "Contact form/modal would open." : "Se abriría formulario/modal de contacto.")}
              >
                {language === "en" ? "Contact Expert" : "Contactar Experto"}
              </Button>
              <Button 
                className="bg-[#1C89BB] text-white hover:bg-opacity-80 transition-colors"
                onClick={() => window.open("tel:+573142629584", "_self")}
              >
                {language === "en" ? "Call: +57 314 262 9584" : "Llamar: +57 314 262 9584"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </>
  )
}
