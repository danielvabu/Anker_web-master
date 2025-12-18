"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Building,
} from "lucide-react";

interface FooterProps {
  language: "en" | "es";
}

export default function Footer({ language }: FooterProps) {
  const aboutTitle = language === "en" ? "About anker" : "Sobre anker";
  const aboutText =
    language === "en"
      ? "We are leaders in the logistics industry with over 18 years of international transportation experience."
      : "Somos líderes en el sector logístico con más de 18 años de experiencia en transporte internacional.";

  const quickLinksTitle = language === "en" ? "Quick Links" : "Enlaces Rápidos";
  const homeLink = language === "en" ? "Home" : "Inicio";
  const aboutLink = language === "en" ? "About Us" : "Sobre Nosotros";
  const blogLink = "Blog";

  const contactTitle = language === "en" ? "Contact" : "Contacto";
  const locationText = "Bogotá, Colombia";
  const phoneText = "+57 3011264653";
  const emailText = "info@ankerlogistica.com";

  const followUsTitle = language === "en" ? "Follow Us" : "Síguenos";
  const rightsText =
    language === "en"
      ? `© ${new Date().getFullYear()} anker. All rights reserved.`
      : `© ${new Date().getFullYear()} anker. Todos los derechos reservados.`;

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      style={{ fontFamily: "Montserrat, sans-serif" }}
      className="bg-[#0f4b66] text-white py-16"
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-xl font-bold mb-4">{aboutTitle}</h3>
            <p className="text-gray-300">{aboutText}</p>
          </motion.div>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-xl font-bold mb-4">{quickLinksTitle}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                  {homeLink}
                </Link>
              </li>
              <li>
                <Link href="/nuestra_empresa" className="text-gray-300 hover:text-white transition-colors">
                  {aboutLink}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-white transition-colors">
                  {blogLink}
                </Link>
              </li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-xl font-bold mb-4">{contactTitle}</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <MapPin size={18} />
                <span className="text-gray-300">{locationText}</span>
              </li>
              <li className="flex items-start gap-2"> {/* Changed items-center to items-start for potential multi-line address */}
                <Building size={18} className="mt-1 flex-shrink-0" /> {/* Added Building icon and alignment/shrinking */}
                <span className="text-gray-300">CR 74 55-66 Normandía II Sector</span> {/* Added the specific address */}
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} />
                <span className="text-gray-300">{phoneText}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} />
                <span className="text-gray-300">{emailText}</span>
              </li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h3 className="text-xl font-bold mb-4">{followUsTitle}</h3>
            <div className="flex space-x-4">
              <motion.a
                href="https://www.facebook.com/Ankerlogisticaycarga"
                className="hover:text-[#1C89BB] transition-colors"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Facebook size={24} />
              </motion.a>
              <motion.a
                href="https://www.instagram.com/ankerlogisticaycarga_/?hl=es-la"
                className="hover:text-[#1C89BB] transition-colors"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Instagram size={24} />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/company/69043497/admin/page-posts/published/"
                className="hover:text-[#1C89BB] transition-colors"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Linkedin size={24} />
              </motion.a>
              <motion.a
                href="https://www.youtube.com/@ankerlogisticaycarga"
                className="hover:text-[#1C89BB] transition-colors"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Youtube size={24} />
              </motion.a>
            </div>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="border-t border-gray-700 mt-12 pt-8 text-center"
        >
          <p className="text-gray-300">{rightsText}</p>
        </motion.div>
      </div>
    </motion.footer>
  );
}