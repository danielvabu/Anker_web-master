"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, ArrowRight, CheckCircle } from "lucide-react"
import { motion } from "framer-motion"

const containerVariant = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.1
    }
  }
}

const itemVariant = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 }
}

interface NewsletterSignupProps {
  language?: "en" | "es"
}

export function NewsletterSignup({ language: externalLanguage }: NewsletterSignupProps = {}) {
  // If external language control is provided, use it; otherwise, use local state.
  const [localLanguage, setLocalLanguage] = useState<"en" | "es">("es")
  const language = externalLanguage || localLanguage

  // Only use browser detection when no external language is provided.
  useEffect(() => {
    if (!externalLanguage && typeof navigator !== "undefined") {
      if (navigator.language.toLowerCase().startsWith("en")) {
        setLocalLanguage("en")
      } else {
        setLocalLanguage("es")
      }
    }
  }, [externalLanguage])

  // Define translations for the newsletter.
  const translations = {
    es: {
      newsletterTitle: "Newsletter",
      newsletterDesc: "Suscríbete para recibir las últimas actualizaciones y consejos directamente en tu bandeja de entrada.",
      emailPlaceholder: "Tu correo electrónico",
      subscribeButton: "Suscribirse",
      successMessage: "¡Gracias por suscribirte! Pronto recibirás nuestras actualizaciones.",
      privacyMsg: "Respetamos tu privacidad. Puedes darte de baja en cualquier momento."
    },
    en: {
      newsletterTitle: "Newsletter",
      newsletterDesc: "Sign up to receive the latest updates and tips directly in your inbox.",
      emailPlaceholder: "Your email address",
      subscribeButton: "Subscribe",
      successMessage: "Thank you for subscribing! You will soon receive our updates.",
      privacyMsg: "We respect your privacy. You can unsubscribe at any time."
    }
  }

  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Implement newsletter signup logic here.
    console.log("Newsletter signup:", email)
    setIsSubmitted(true)

    // Reset after showing success message.
    setTimeout(() => {
      setEmail("")
      setIsSubmitted(false)
    }, 3000)
  }

  return (
    <motion.div
      variants={containerVariant}
      initial="hidden"
      animate="visible"
      className="bg-gradient-to-br from-[#0F4B66] to-[#1C89BB] rounded-lg shadow-md p-6 text-white border border-[#1C89BB]/20 relative"
    >
      <motion.div variants={itemVariant} className="flex items-center gap-3 mb-4">
        <Mail className="h-6 w-6" />
        <h2 className="text-xl font-bold">{translations[language].newsletterTitle}</h2>
      </motion.div>
      <motion.p variants={itemVariant} className="mb-4 text-white/90 font-montserrat">
        {translations[language].newsletterDesc}
      </motion.p>
      {!isSubmitted ? (
        <motion.form variants={itemVariant} onSubmit={handleSubmit}>
          <div className="space-y-3">
            <Input
              type="email"
              placeholder={translations[language].emailPlaceholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-white/50"
            />
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                type="submit"
                className="w-full bg-white text-[#0F4B66] hover:bg-white/90 flex items-center justify-center gap-2 group"
              >
                {translations[language].subscribeButton}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </motion.form>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 rounded-md p-4 flex items-center gap-2 border border-white/20"
        >
          <CheckCircle className="text-white h-5 w-5" />
          <p className="text-white/90 font-montserrat text-sm">
            {translations[language].successMessage}
          </p>
        </motion.div>
      )}
      <motion.div
        variants={itemVariant}
        className="mt-4 text-xs text-white/70 font-montserrat"
      >
        {translations[language].privacyMsg}
      </motion.div>
    </motion.div>
  )
}