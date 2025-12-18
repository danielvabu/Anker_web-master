"use client"
import React from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface PageHeaderProps {
  language: "en" | "es"
  onLanguageChange: (lang: "en" | "es") => void
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  language,
  onLanguageChange,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col sm:flex-row items-start sm:items-center justify-between"
    >
      <div className="flex items-center gap-4 mb-4 sm:mb-0">
        <h1 className="text-2xl font-bold">
          {language === "en" ? "NEW QUOTE" : "NUEVA COTIZACIÓN"}
        </h1>
        <Badge variant="outline" className="text-[#1C89BB] border-[#1C89BB]">
          {language === "en" ? "MANDATORY FIELD" : "CAMPO OBLIGATORIO"} *
        </Badge>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant={language === "es" ? "default" : "outline"}
          size="sm"
          onClick={() => onLanguageChange("es")}
          className={`${language === "es" ? "bg-[#1C89BB] text-white" : "text-[#1C89BB] border-[#1C89BB]"} hover:opacity-80`}
        >
          ES
        </Button>
        <Button
          variant={language === "en" ? "default" : "outline"}
          size="sm"
          onClick={() => onLanguageChange("en")}
          className={`${language === "en" ? "bg-[#1C89BB] text-white" : "text-[#1C89BB] border-[#1C89BB]"} hover:opacity-80`}
        >
          EN
        </Button>
      </div>
    </motion.div>
  )
}
