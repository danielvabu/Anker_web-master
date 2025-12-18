"use client"
import React, { useState } from "react"
import { motion, Variants } from "framer-motion"
import { 
  Phone, 
  Mail, 
  MessageSquare, 
  HeadphonesIcon, 
  Clock, 
  MapPin, 
  Send,
  FileText,
  AlertCircle,
  CheckCircle
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
}

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  priority: string;
  subject: string;
  message: string;
}

const ContactoSoporte: React.FC = () => {
  const [language, setLanguage] = useState<"en" | "es">("es")
  const [formData, setFormData] = useState<ContactForm>({
    name: "",
    email: "",
    phone: "",
    priority: "",
    subject: "",
    message: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleInputChange = (field: keyof ContactForm, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/soporte', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          language
        }),
      })

      const result = await response.json()

      if (response.ok) {
        setSubmitStatus("success")
        setFormData({
          name: "",
          email: "",
          phone: "",
          priority: "",
          subject: "",
          message: ""
        })
      } else {
        throw new Error(result.error || 'Error enviando la solicitud')
      }
    } catch (error) {
      console.error('Error enviando solicitud:', error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus("idle"), 5000)
    }
  }

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: language === "en" ? "Technical Support" : "Soporte Técnico",
      value: language === "en" ? "Multiple Countries Available" : "Múltiples Países Disponibles",
      description: language === "en" ? "Direct line for technical issues by country" : "Línea directa para problemas técnicos por país",
      phones: [
        { country: "Colombia", number: "+(57) 601 3289085 Ext 1911" },
        { country: "Guatemala", number: "+(502) 24581145 Ext 1911" },
        { country: "Panamá", number: "+(507) 8365892 Ext 1911" },
        { country: "México", number: "+(52) 5541720184 Ext 1911" },
        { country: "Costa Rica", number: "+(506) 40017236 Ext 1911" }
      ]
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: language === "en" ? "Support Email" : "Email de Soporte",
      value: "sistemas@ankerlogistica.com",
      description: language === "en" ? "For non-urgent technical queries" : "Para consultas técnicas no urgentes"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: language === "en" ? "Support Hours" : "Horario de Atención",
      value: language === "en" ? "24/7 Support" : "Soporte 24/7",
      description: language === "en" ? "Monday to Sunday" : "Lunes a Domingo"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: language === "en" ? "Location" : "Ubicación",
      value: "Bogotá, Colombia",
      description: "Cra. 74 #55-66, Bogotá"
    }
  ]

  const priorityOptions = [
    { value: "low", label: language === "en" ? "Low" : "Baja" },
    { value: "medium", label: language === "en" ? "Medium" : "Media" },
    { value: "high", label: language === "en" ? "High" : "Alta" },
    { value: "critical", label: language === "en" ? "Critical" : "Crítica" }
  ]

  return (
    <div className="p-6 space-y-8">
      {/* Header Section */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
        className="text-center"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <HeadphonesIcon className="w-8 h-8 text-[#1C89BB]" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            {language === "en" ? "Technical Support" : "Soporte Técnico"}
          </h1>
        </div>
        <p className="text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-6">
          {language === "en"
            ? "Get help with technical issues, platform questions, or system problems. Our support team is here to assist you."
            : "Obtén ayuda con problemas técnicos, preguntas sobre la plataforma o problemas del sistema. Nuestro equipo de soporte está aquí para asistirte."}
        </p>
        
        {/* Language Toggle */}
        <div className="flex justify-center mb-6">
          <div className="bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
            <button
              onClick={() => setLanguage("es")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                language === "es"
                  ? "bg-[#0F4B66] text-white"
                  : "text-gray-600 dark:text-gray-400 hover:text-[#0F4B66] dark:hover:text-[#1C89BB]"
              }`}
            >
              Español
            </button>
            <button
              onClick={() => setLanguage("en")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                language === "en"
                  ? "bg-[#0F4B66] text-white"
                  : "text-gray-600 dark:text-gray-400 hover:text-[#0F4B66] dark:hover:text-[#1C89BB]"
              }`}
            >
              English
            </button>
          </div>
        </div>

        {/* PQR Button */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link href="https://www.sgestion.co/sg_panel/pqrv2.php?emp=sg_anker" target="_blank">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-[#FF6B35] to-[#FF8E53] hover:from-[#FF5722] hover:to-[#FF7043] text-white shadow-lg"
            >
              <FileText className="w-5 h-5 mr-2" />
              {language === "en" ? "Submit PQR (Complaints & Suggestions)" : "Enviar PQR (Peticiones, Quejas y Reclamos)"}
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Information */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-2xl text-[#0F4B66] dark:text-[#1C89BB] flex items-center gap-2">
                <MessageSquare className="w-6 h-6" />
                {language === "en" ? "Contact Information" : "Información de Contacto"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300"
                >
                  <div className="text-[#1C89BB] mt-1">
                    {info.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                      {info.title}
                    </h3>
                    {info.phones ? (
                      <div className="space-y-2">
                        <p className="text-[#1C89BB] font-medium mb-2">
                          {info.value}
                        </p>
                        {info.phones.map((phone, phoneIndex) => (
                          <div key={phoneIndex} className="flex justify-between items-center py-1">
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                              {phone.country}:
                            </span>
                            <span className="text-[#1C89BB] font-medium">
                              {phone.number}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[#1C89BB] font-medium mb-1">
                        {info.value}
                      </p>
                    )}
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {info.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.section>

        {/* Contact Form */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-2xl text-[#0F4B66] dark:text-[#1C89BB] flex items-center gap-2">
                <Send className="w-6 h-6" />
                {language === "en" ? "Send Support Request" : "Enviar Solicitud de Soporte"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {language === "en" ? "Full Name" : "Nombre Completo"} *
                    </label>
                    <Input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder={language === "en" ? "Enter your name" : "Ingresa tu nombre"}
                      required
                      className="w-full bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {language === "en" ? "Email Address" : "Correo Electrónico"} *
                    </label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder={language === "en" ? "Enter your email" : "Ingresa tu correo"}
                      required
                      className="w-full bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {language === "en" ? "Phone Number" : "Número de Teléfono"}
                    </label>
                    <Input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      placeholder={language === "en" ? "Enter your phone" : "Ingresa tu teléfono"}
                      className="w-full bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {language === "en" ? "Priority Level" : "Nivel de Prioridad"} *
                    </label>
                    <Select value={formData.priority} onValueChange={(value) => handleInputChange("priority", value)}>
                      <SelectTrigger className="w-full bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100">
                        <SelectValue 
                          placeholder={language === "en" ? "Select priority" : "Selecciona prioridad"}
                          className="text-gray-500 dark:text-gray-400"
                        />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                        {priorityOptions.map((option) => (
                          <SelectItem 
                            key={option.value} 
                            value={option.value}
                            className="text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 focus:bg-gray-100 dark:focus:bg-gray-700"
                          >
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {language === "en" ? "Subject" : "Asunto"} *
                  </label>
                  <Input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => handleInputChange("subject", e.target.value)}
                    placeholder={language === "en" ? "Brief description of the issue" : "Descripción breve del problema"}
                    required
                    className="w-full bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {language === "en" ? "Message" : "Mensaje"} *
                  </label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    placeholder={language === "en" 
                      ? "Please describe your technical issue in detail..."
                      : "Por favor describe tu problema técnico en detalle..."}
                    required
                    rows={4}
                    className="w-full bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400"
                  />
                </div>

                {/* Submit Status */}
                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700"
                  >
                    <CheckCircle className="w-5 h-5" />
                    <div>
                      <div className="font-semibold">
                        {language === "en" 
                          ? "Request sent successfully!" 
                          : "¡Solicitud enviada exitosamente!"}
                      </div>
                      <div className="text-sm">
                        {language === "en" 
                          ? "We've sent you a confirmation email. Our support team will contact you according to the priority level."
                          : "Te hemos enviado un correo de confirmación. Nuestro equipo de soporte te contactará según el nivel de prioridad."}
                      </div>
                    </div>
                  </motion.div>
                )}

                {submitStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700"
                  >
                    <AlertCircle className="w-5 h-5" />
                    <div>
                      <div className="font-semibold">
                        {language === "en" 
                          ? "Error sending request" 
                          : "Error enviando la solicitud"}
                      </div>
                      <div className="text-sm">
                        {language === "en" 
                          ? "There was an error sending your request. Please try again or call our support line."
                          : "Hubo un error al enviar tu solicitud. Por favor intenta de nuevo o llama a nuestra línea de soporte."}
                      </div>
                    </div>
                  </motion.div>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting || !formData.name || !formData.email || !formData.subject || !formData.message || !formData.priority}
                  className="w-full bg-[#1C89BB] hover:bg-[#166A91] text-white"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      {language === "en" ? "Sending..." : "Enviando..."}
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      {language === "en" ? "Send Support Request" : "Enviar Solicitud"}
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.section>
      </div>

      {/* Additional Help Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-xl text-[#0F4B66] dark:text-[#1C89BB] text-center">
              {language === "en" ? "Additional Resources" : "Recursos Adicionales"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="p-4">
                <FileText className="w-8 h-8 text-[#1C89BB] mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  {language === "en" ? "Documentation" : "Documentación"}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {language === "en" 
                    ? "Access user guides and technical documentation"
                    : "Accede a guías de usuario y documentación técnica"}
                </p>
                <Link href="/dashboard/legal">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-2 border-[#1C89BB] text-black dark:text-white hover:bg-[#1C89BB] hover:text-white dark:border-[#1C89BB] dark:hover:bg-[#1C89BB] dark:hover:text-white transition-all duration-200"
                  >
                    {language === "en" ? "View Docs" : "Ver Documentos"}
                  </Button>
                </Link>
              </div>
              
              <div className="p-4">
                <MessageSquare className="w-8 h-8 text-[#1C89BB] mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  {language === "en" ? "Live Chat" : "Chat en Vivo"}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {language === "en" 
                    ? "Get instant help through our chat system"
                    : "Obtén ayuda instantánea a través de nuestro sistema de chat"}
                </p>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="border-2 border-[#1C89BB] text-black dark:text-white hover:bg-[#1C89BB] hover:text-white dark:border-[#1C89BB] dark:hover:bg-[#1C89BB] dark:hover:text-white transition-all duration-200"
                >
                  {language === "en" ? "Start Chat" : "Iniciar Chat"}
                </Button>
              </div>
              
              <div className="p-4">
                <Phone className="w-8 h-8 text-[#1C89BB] mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  {language === "en" ? "Emergency Support" : "Soporte de Emergencia"}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {language === "en" 
                    ? "24/7 emergency line for critical issues via WhatsApp"
                    : "Línea de emergencia 24/7 para problemas críticos vía WhatsApp"}
                </p>
                <p className="text-[#1C89BB] font-medium mb-3">
                  +57 3011956229
                </p>
                <a 
                  href="https://wa.me/573011956229" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-2 border-[#1C89BB] text-black dark:text-white hover:bg-[#1C89BB] hover:text-white dark:border-[#1C89BB] dark:hover:bg-[#1C89BB] dark:hover:text-white transition-all duration-200"
                  >
                    {language === "en" ? "WhatsApp Now" : "WhatsApp Ahora"}
                  </Button>
                </a>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.section>
    </div>
  )
}

export default ContactoSoporte
