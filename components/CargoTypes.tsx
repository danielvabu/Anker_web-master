"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
} from "framer-motion";
import { Package, Scale, Snowflake, ConeIcon as Crane } from "lucide-react";

type CargoIcon = React.ComponentType<React.SVGProps<SVGSVGElement>>;

interface CargoType {
  icon: CargoIcon;
  title: string;
  description: string;
  details?: string;
}

interface CargoTypesProps {
  language: "en" | "es";
}

export default function CargoTypes({ language }: CargoTypesProps) {
  const heading =
    language === "en" ? "Our Cargo Types" : "Nuestros Tipos de Carga";
  const subheading =
    language === "en"
      ? "Discover the different modes and how they are managed"
      : "Conoce las distintas modalidades y cómo se gestionan";

  const cargoTypes: CargoType[] =
    language === "en"
      ? [
          {
            icon: Package,
            title: "General Cargo",
            description:
              "All types of cargo that require individualized packaging and can be transported in small quantities or as separate units.",
          },
          {
            icon: Scale,
            title: "Bulk Cargo",
            description:
              "Cargo measured by volume or weight, without the need for packaging or wrapping.",
          },
          {
            icon: Snowflake,
            title: "Perishable Cargo",
            description:
              "Products that can easily spoil over time or when exposed to unsuitable temperature conditions, such as fresh food.",
            details:
              "This requires completing the logistics process within a defined timeframe and storage that facilitates stock rotation.",
          },
          {
            icon: Crane,
            title: "Project Cargo",
            description:
              "Cargo that requires special analysis and handling due to its large dimensions and weight, exceeding standard transport vehicles.",
            details: "Personalized service for oversized cargo.",
          },
        ]
      : [
          {
            icon: Package,
            title: "Carga General",
            description:
              "Todo tipo de carga que requiera un embalaje individualizado, se puede transportar en pequeñas cantidades o unidades por separado.",
          },
          {
            icon: Scale,
            title: "Carga a Granel",
            description:
              "Es la carga que se contabiliza no por unidades, sino por volumen y masa, sin la necesidad de empaquetado ni embalaje.",
          },
          {
            icon: Snowflake,
            title: "Carga Perecedera",
            description:
              "Productos que pueden deteriorarse fácilmente con el tiempo o cuando son expuestos a condiciones de temperatura inadecuadas, como pueden ser alimentos frescos.",
            details:
              "Esto implica una necesidad de completar el proceso logístico en un periodo de tiempo concreto y un almacenaje que facilite la rotación de stock.",
          },
          {
            icon: Crane,
            title: "Carga Proyecto",
            description:
              "Cargas que requieren un análisis y manejo especial, debido a que sus dimensiones y peso exceden incluso el tamaño de los vehículos de transporte.",
            details: "Atención personalizada para cargas de gran envergadura.",
          },
        ];

  const [expandedEvent, setExpandedEvent] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const markerY = useTransform(scrollYProgress, [0, 0.9], [0, 100]);
  const markerScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={containerRef} className="py-20 bg-white overflow-hidden relative z-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold text-[#0f4b66]">{heading}</h2>
          <p className="mt-4 text-lg text-gray-600">{subheading}</p>
        </motion.div>

        <div className="relative z-0">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-[calc(100%-4rem)]">
            <motion.div
              className="w-0.5 h-full bg-[#1C89BB]/20"
              style={{ scaleY, transformOrigin: "top" }}
            />
          </div>

          <motion.div
            className="sticky top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 text-[#1C89BB]"
            style={{ y: markerY, scale: markerScale }}
          >
            {/* Marker element if needed */}
          </motion.div>

          {cargoTypes.map((cargo, index) => (
            <TimelineEvent
              key={index}
              cargo={cargo}
              index={index}
              isExpanded={expandedEvent === index}
              onToggle={() =>
                setExpandedEvent(expandedEvent === index ? null : index)
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineEvent({
  cargo,
  index,
  isExpanded,
  onToggle,
}: {
  cargo: CargoType;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      className={`mb-8 flex justify-between items-center w-full ${
        index % 2 === 0 ? "flex-row-reverse" : ""
      }`}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
    >
      <div className="w-5/12" />
      <div className="z-20">
        <div className="flex items-center justify-center w-8 h-8 bg-[#1C89BB] rounded-full">
          <div className="w-3 h-3 bg-white rounded-full" />
        </div>
      </div>
      <motion.div
        className="w-5/12 cursor-pointer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onToggle}
      >
        <div className="p-4 bg-white rounded-lg shadow-md border border-[#1C89BB]/10">
          <div className="flex items-center space-x-2">
            <cargo.icon className="w-6 h-6 text-[#0f4b66]" />
            <h3 className="text-lg font-semibold mb-1 text-[#0f4b66]">{cargo.title}</h3>
          </div>
          <p className="text-gray-600">{cargo.description}</p>
          {cargo.details && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: isExpanded ? "auto" : 0,
                opacity: isExpanded ? 1 : 0,
              }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <p className="mt-2 text-sm text-gray-500">{cargo.details}</p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}