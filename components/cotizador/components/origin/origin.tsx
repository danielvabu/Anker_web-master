"use client"

import React from "react"
import { motion } from "framer-motion"
import { Montserrat } from "next/font/google"
import { Anchor, FileText, User, Mail, Phone, MapPin } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const montserrat = Montserrat({ subsets: ["latin"] })

interface ContactPerson {
  name?: string;
  email: string;
  phone: string;
}
interface Agent {
  agentName: string;
  contacts: ContactPerson[];
}
interface DestinationCharge {
  item: string;
  currency: "USD";
  rate: number | string;
  unit: string;
  min: number | string;
}
interface DestinationData {
  id: string;
  destinationName: string;
  portName: string;
  customerType: string;
  agents: Agent[];
  charges: DestinationCharge[];
}



const DestinationContent: React.FC<{ data: DestinationData }> = ({ data }) => {
  return (
    <main className="container mx-auto px-6 pb-8">
      {/* Sección de Agentes */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-[#0F4B66] dark:text-gray-100 mb-4 flex items-center gap-2">
          <User className="w-5 h-5" /> Agent Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.agents.map((agent) => (
            <motion.div key={agent.agentName} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <Card className="dark:bg-gray-800 dark:border-gray-700 h-full">
                <CardHeader><CardTitle className="text-[#1C89BB]">{agent.agentName}</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  {agent.contacts.map((contact, index) => (
                    <div key={index} className="pt-4 border-t dark:border-gray-700 first:border-t-0 first:pt-0">
                      {contact.name && (<h4 className="font-semibold text-gray-800 dark:text-gray-200">{contact.name}</h4>)}
                      <div className={`mt-1 space-y-2 text-sm text-gray-700 dark:text-gray-300 ${contact.name ? 'pl-2' : ''}`}>
                        <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-gray-500 flex-shrink-0" /><a href={`mailto:${contact.email}`} className="hover:underline break-all">{contact.email}</a></p>
                        <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-gray-500 flex-shrink-0" /><span>{contact.phone}</span></p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Tabla de Cargos */}
      <Card className="dark:bg-gray-800 dark:border-gray-700">
        <CardHeader><CardTitle className="flex items-center gap-2 text-[#0F4B66] dark:text-gray-100"><FileText className="w-5 h-5" /> Local Charges Details</CardTitle></CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead><tr className="border-b bg-gray-50 dark:bg-gray-800 dark:border-gray-700">{["ITEM", "CURRENCY", "RATE", "UNIT", "MINIMUM"].map((th) => (<th key={th} className={`p-4 font-semibold text-[#0F4B66] dark:text-gray-200 ${th === 'RATE' || th === 'MINIMUM' ? 'text-right' : 'text-left'}`}>{th}</th>))}</tr></thead>
            <tbody>{data.charges.map((item, idx) => (<motion.tr key={`${item.item}-${idx}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: idx * 0.05 }} className="border-b dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><td className="p-4 font-medium dark:text-gray-200">{item.item}</td><td className="p-4"><Badge variant="outline">{item.currency}</Badge></td>
            <td className="p-4 font-mono text-right dark:text-gray-200">
              {typeof item.rate === "number" ? `$${item.rate.toFixed(2)}` : item.rate}
            </td>
            <td className="p-4 dark:text-gray-200">{item.unit}</td>
            <td className="p-4 font-mono text-right font-semibold text-gray-800 dark:text-gray-100">
              {typeof item.min === "number" ? `$${item.min.toFixed(2)}` : item.min}
            </td>
            </motion.tr>))}</tbody>
          </table>
        </CardContent>
      </Card>
    </main>
  );
};

// --- 4. COMPONENTE CONTENEDOR PRINCIPAL ---
// Ahora renderiza el Header, el Selector y pasa los datos al componente de contenido.
const DestinationViewer: React.FC = () => {
  // Datos fijos proporcionados por el usuario
  const destinationData: DestinationData = {
    id: "china_shenzhen_colombia_lcl_importacion",
    destinationName: "CHINA",
    portName: "SHENZHEN",
    customerType: "IMPORTACION LCL",
    agents: [
      {
        agentName: "",
        contacts: [],
      },
    ],
    charges: [
      { item: "DOC", rate: 83, currency: "USD", unit: "BL", min: "" },
      { item: "CFS", rate: 13, currency: "USD", unit: "CBM", min: 13 },
      { item: "Customs Fee", rate: 54, currency: "USD", unit: "BL", min: "" },
      { item: "Handling", rate: 58, currency: "USD", unit: "BL", min: "" },
      { item: "VGM", rate: 15, currency: "USD", unit: "BL", min: "" },
    ],
  };

  return (
    <div className={`w-full bg-gray-50 dark:bg-gray-900 dark:text-gray-100 ${montserrat.className}`}>
      <header className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#1C89BB] rounded-lg flex items-center justify-center flex-shrink-0">
              <Anchor className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#0F4B66] dark:text-gray-100">
                DESTINATION CHARGES: {destinationData.destinationName.toUpperCase()}
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                <MapPin className="w-4 h-4" /> {destinationData.portName}
              </p>
            </div>
          </div>
          <Badge variant="secondary" className="mt-2 sm:mt-0">{destinationData.customerType}</Badge>
        </div>
      </header>
      <motion.div
        key={destinationData.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
      >
        <DestinationContent data={destinationData} />
      </motion.div>
    </div>
  );
};

export default DestinationViewer;