"use client"
import React from "react"
import { Mail } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface ContactInformationProps {
  language: "en" | "es"
  userEmail: string
  onEmailChange: (value: string) => void
}

export const ContactInformation: React.FC<ContactInformationProps> = ({
  language,
  userEmail,
  onEmailChange,
}) => {
  return (
    <Card className="border-[#1C89BB]/20 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <CardHeader className="p-4 sm:p-5">
        <CardTitle className="text-base sm:text-lg flex items-center gap-2">
          <Mail className="w-5 h-5 text-[#1C89BB]" />
          {language === "en" ? "Contact Information" : "Información de Contacto"}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 sm:p-5">
        <div>
          <label htmlFor="userEmail" className="block text-sm font-medium mb-1.5">
            {language === "en" ? "Your Email" : "Tu Correo Electrónico"}
          </label>
          <div className="relative">
            <Input
              id="userEmail"
              type="email"
              placeholder={language === "en" ? "Enter your email address" : "Ingresa tu correo electrónico"}
              value={userEmail}
              onChange={(e) => onEmailChange(e.target.value)}
              className="border-gray-300 dark:border-gray-600 focus:border-[#1C89BB] focus:ring-[#1C89BB] pl-10 dark:bg-gray-700 dark:text-gray-200"
            />
            <Mail className="w-4 h-4 text-gray-400 dark:text-gray-500 absolute left-3 top-1/2 transform -translate-y-1/2" />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5">
            {language === "en" ? "Receive a copy of your quote request." : "Recibe una copia de tu solicitud de cotización."}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
