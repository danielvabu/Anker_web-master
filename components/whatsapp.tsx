    import { motion } from "framer-motion"
    import { FaWhatsapp } from "react-icons/fa"

    interface WhatsAppButtonProps {
    language: "en" | "es"
    phoneNumber?: string
    message?: string
    }

    export default function WhatsAppButton({ 
    language, 
    phoneNumber = "3011264653", 
    message = "Hola%20me%20gustar%C3%ADa%20saber%20m%C3%A1s%20informaci%C3%B3n" 
    }: WhatsAppButtonProps) {
    return (
        <motion.a
        href={`https://wa.me/${phoneNumber}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-3.5 rounded-full shadow-xl z-50 flex items-center justify-center group"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
            type: "spring", 
            stiffness: 260, 
            damping: 20,
            delay: 1 
        }}
        >
        <div className="relative">
            {/* Círculo pulsante decorativo */}
            <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75"></span>
            
            {/* Icono de WhatsApp de React Icons */}
            <FaWhatsapp className="h-6 w-6 relative z-10" />
        </div>
        
        {/* Texto emergente */}
        <span className="absolute right-full mr-3 bg-white text-green-600 px-2 py-1 rounded-lg text-sm font-medium shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap hidden md:block">
            {language === "en" ? "Chat with us" : "Chatea con nosotros"}
        </span>
        </motion.a>
    )
    }