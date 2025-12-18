import Image from "next/image";
import { motion } from "framer-motion";
import { useRef } from "react";

interface LogoScrollProps {
  language: "en" | "es";
}

export default function LogoScroll({ language }: LogoScrollProps) {
  const logos = [
    { src: "https://cdn.worldvectorlogo.com/logos/zim-logo.svg", alt: "ZIM" },
    { src: "https://ankerweb.s3.us-east-1.amazonaws.com/Maersk_Group_Logo.svg", alt: "Maersk" },
    { src: "https://cdn.worldvectorlogo.com/logos/mediterranean-shipping-company-1.svg", alt: "MSC" },
    { src: "https://cdn.worldvectorlogo.com/logos/cma-cgm-logo.svg", alt: "CMA CGM" },
    { src: "https://cdn.worldvectorlogo.com/logos/hapag-lloyd-3.svg", alt: "Hapag-Lloyd" },
    { src: "https://cdn.worldvectorlogo.com/logos/ocean-network-express-logo.svg", alt: "Ocean Network Express" },
    { src: "https://ankerweb.s3.us-east-1.amazonaws.com/COSCOCS-ver1.svg", alt: "COSTCO" },
    { src: "https://ankerweb.s3.us-east-1.amazonaws.com/Evergreen_Logo.svg", alt: "Evergreen" },
  ];

  const containerRef = useRef<HTMLDivElement>(null);
  const logoWidth = 200;
  const logoSpacing = 24;
  const numberOfLogos = logos.length;
  const totalLogoWidth = logoWidth + logoSpacing;
  const scrollDistance = totalLogoWidth * numberOfLogos;
  const animationDuration = 45; // seconds

  const heading =
    language === "en"
      ? "Our partners"
      : "Nuestros Aliados";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-gradient-to-r from-[#0F4B66] via-[#166A91] to-[#0F4B66] py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <motion.h2
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center text-4xl font-extrabold text-white tracking-wider"
        >
          {heading}
        </motion.h2>
      </div>
      <div className="relative w-full" ref={containerRef}>
        <motion.div
          className="flex"
          animate={{ x: [0, -scrollDistance] }}
          transition={{ duration: animationDuration, ease: "linear", repeat: Infinity }}
          style={{ whiteSpace: "nowrap" }}
        >
        {/* Original Logos */}
        {logos.map((logo, index) => (
          <motion.div
            key={index}
            className="w-48 h-24 relative rounded-lg overflow-hidden bg-white/90 shadow-lg flex-shrink-0" // Changed bg-white/10 to bg-white/90
            style={{ width: logoWidth, marginRight: logoSpacing }}
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              fill
              className="object-contain p-4"
            />
          </motion.div>
        ))}

        {/* Duplicated Logos */}
        {logos.map((logo, index) => (
          <motion.div
            key={`dup-${index}`}
            className="w-48 h-24 relative rounded-lg overflow-hidden bg-white/90 shadow-lg flex-shrink-0" // Changed bg-white/10 to bg-white/90
            style={{ width: logoWidth, marginRight: logoSpacing }}
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              fill
              className="object-contain p-4"
            />
          </motion.div>
        ))}
        </motion.div>
      </div>
    </motion.div>
  );
}