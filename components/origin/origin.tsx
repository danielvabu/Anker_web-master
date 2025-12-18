"use client"

import React, {useEffect, useState} from "react"
import { motion } from "framer-motion"
import { Montserrat } from "next/font/google"
import { Anchor, FileText, User, Mail, Phone, MapPin, Globe } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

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
interface OriginCharge {
  item: string;
  currency: "USD";
  rate: number | string;
  unit: string;
  min: number | string;
  modality: string;
  operation: string;
}
interface OriginData {
  id: string;
  originName: string;
  portName: string;
  customerType: string;
  agents: Agent[];
  charges: OriginCharge[];
  modality: string;
}

type ApiItem = {
  item: string;
  currency: string;
  rate: string;
  unit: string;
  min: string;
  agentName: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  country: string;
  portName: string;
  clientCountry: string;
  modality: string;
  operation: string;
};



const OriginContent: React.FC<{ data: OriginData }> = ({ data }) => {
  // Log para depuración: mostrar los cargos que llegan a la tabla
  console.log("[DEBUG] Cargos de origen recibidos para la tabla:", data.charges);
  const ChargesTable: React.FC<{ charges: OriginCharge[] }> = ({ charges }) => (
    <table className="w-full min-w-[600px]">
      <thead>
        <tr className="border-b bg-gray-50 dark:bg-gray-800 dark:border-gray-700">
          <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Item</th>
          <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Currency</th>
          <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Rate</th>
          <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Unit</th>
          <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Minimum</th>
          <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Modality</th>
          <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Operation</th>
        </tr>
      </thead>
      <tbody>
        {charges.map((charge, idx) => (
          <tr key={idx} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
            <td className="py-4 px-4 whitespace-nowrap">{charge.item}</td>
            <td className="py-4 px-4 whitespace-nowrap">{charge.currency}</td>
            <td className="py-4 px-4 whitespace-nowrap">{typeof charge.rate === 'number' ? `$${charge.rate.toFixed(2)}` : charge.rate}</td>
            <td className="py-4 px-4 whitespace-nowrap">{charge.unit}</td>
            <td className="py-4 px-4 whitespace-nowrap">{typeof charge.min === 'number' ? `$${charge.min.toFixed(2)}` : charge.min}</td>
            <td className="py-4 px-4 whitespace-nowrap">{charge.modality}</td>
            <td className="py-4 px-4 whitespace-nowrap">{charge.operation}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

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
        <CardHeader><CardTitle className="flex items-center gap-2 text-[#0F4B66] dark:text-gray-100"><FileText className="w-5 h-5" /> All Origin Charges</CardTitle></CardHeader>
        <CardContent className="overflow-x-auto">
          <ChargesTable charges={data.charges} />
        </CardContent>
      </Card>
    </main>
  );
};

// --- 4. COMPONENTE CONTENEDOR PRINCIPAL ---
// Maneja la selección de país primero, luego carga los orígenes
const OriginViewer: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<string>('');
  const [selectedOriginId, setSelectedOriginId] = useState<string>('');
  const [availableCountries, setAvailableCountries] = useState<string[]>([]);
  const [originsData, setOriginsData] = useState<Record<string, OriginData>>({});
  const [isLoadingCountries, setIsLoadingCountries] = useState(true);
  const [isLoadingOrigins, setIsLoadingOrigins] = useState(false);
  const [error, setError] = useState<string>('');

  // Cargar países disponibles al montar el componente
  useEffect(() => {
    async function fetchCountries() {
      try {
        setIsLoadingCountries(true);
        setError('');
        console.log('[DEBUG] Iniciando carga de países de origen...');
        
        const response = await fetch('/api/origin/countries');
        const data = await response.json();
        
        console.log('[DEBUG] Respuesta completa del endpoint de países de origen:', data);
        
        if (data.success && data.data) {
          setAvailableCountries(data.data);
          console.log("[DEBUG] Países de origen cargados exitosamente:", data.data.length, "países");
          console.log("[DEBUG] Lista completa de países de origen:", data.data);
          
          if (data.meta) {
            console.log("[DEBUG] Metadata del endpoint:", data.meta);
          }
        } else {
          const errorMsg = data.error || 'Error al cargar países de origen disponibles';
          setError(errorMsg);
          console.error('[ERROR] Error al cargar países de origen:', errorMsg);
          console.error('[ERROR] Respuesta completa con error:', data);
        }
      } catch (error) {
        const errorMsg = 'Error de conexión al cargar países de origen disponibles';
        setError(errorMsg);
        console.error('[ERROR] Excepción al cargar países de origen:', error);
      } finally {
        setIsLoadingCountries(false);
      }
    }
    
    fetchCountries();
  }, []);

  // Cargar orígenes cuando se selecciona un país
  useEffect(() => {
    if (!selectedCountry) {
      setOriginsData({});
      setSelectedOriginId('');
      return;
    }

    async function fetchOriginsForCountry() {
      try {
        setIsLoadingOrigins(true);
        setError('');
        
        console.log("[DEBUG] Cargando orígenes para país:", selectedCountry);
        const response = await fetch(`/api/origin?country=${encodeURIComponent(selectedCountry)}`);
        const data = await response.json();
        
        if (data.success && data.data) {
          console.log("[DEBUG] Datos de origen recibidos para país", selectedCountry, ":", data.data.length, "registros");
          const transformedData = transformApiData(data.data);
          setOriginsData(transformedData);
          
          // Seleccionar el primer origen disponible automáticamente
          const firstOriginId = Object.keys(transformedData)[0];
          if (firstOriginId) {
            setSelectedOriginId(firstOriginId);
            console.log("[DEBUG] Origen seleccionado automáticamente:", firstOriginId);
          } else {
            console.warn("[DEBUG] No se encontraron orígenes válidos para", selectedCountry);
          }
        } else {
          const errorMsg = data.error || 'Error desconocido al cargar orígenes';
          setError(`Error al cargar orígenes para ${selectedCountry}: ${errorMsg}`);
          console.error('Error al cargar orígenes:', errorMsg);
        }
      } catch (error) {
        const errorMsg = `Error de conexión al cargar orígenes para ${selectedCountry}`;
        setError(errorMsg);
        console.error('Error al cargar orígenes:', error);
      } finally {
        setIsLoadingOrigins(false);
      }
    }
    
    fetchOriginsForCountry();
  }, [selectedCountry]);

  function transformApiData(
    apiData: ApiItem[],
  ): Record<string, OriginData> {
    const result: Record<string, OriginData> = {};
    const ignoredRows: ApiItem[] = [];
    
    apiData.forEach((row) => {
      const country = (row.country || '').trim().toUpperCase();
      const portName = (row.portName || '').trim().toUpperCase();
      const modality = (row.modality || '').trim().toUpperCase();
      
      if (!modality) {
        ignoredRows.push(row);
        return; // Ignorar este registro
      }
      
      const originId = `${country}-${portName}-${modality}`.replace(/[\s()]+/g, "_");
      
      if (!result[originId]) {
        result[originId] = {
          id: originId,
          originName: `${country} (${modality})`,
          portName: portName,
          customerType: "DIRECT CUSTOMERS / FORWARDERS",
          agents: [],
          charges: [],
          modality: modality,
        };
      }

      let agent = result[originId].agents.find(a => a.agentName === row.agentName);
      if (!agent) {
        agent = { agentName: row.agentName, contacts: [] };
        result[originId].agents.push(agent);
      }

      if (
        !agent.contacts.some(
          c =>
            c.name === row.contactName &&
            c.email === row.contactEmail &&
            c.phone === row.contactPhone
        )
      ) {
        agent.contacts.push({
          name: row.contactName,
          email: row.contactEmail,
          phone: row.contactPhone,
        });
      }

      result[originId].charges.push({
        item: row.item,
        currency: row.currency as "USD",
        rate: isNaN(Number(row.rate)) ? row.rate : Number(row.rate),
        unit: row.unit,
        min: isNaN(Number(row.min)) ? row.min : Number(row.min),
        modality: row.modality,
        operation: row.operation,
      });
    });
    
    if (ignoredRows.length > 0) {
      console.warn("[ADVERTENCIA] Registros de origen ignorados por modality vacío:", ignoredRows);
    }

    const originKeys = Object.keys(result);
    console.log("[DEBUG] Claves de orígenes generadas:", originKeys);
    console.log("[DEBUG] Total de orígenes únicos:", originKeys.length);
    return result;
  }

  // Mostrar pantalla de carga inicial
  if (isLoadingCountries) {
    return (
      <div className={`w-full bg-gray-50 dark:bg-gray-900 dark:text-gray-100 ${montserrat.className}`}>
        <div className="container mx-auto px-6 py-12 text-center">
          <div className="flex items-center justify-center mb-4">
            <Globe className="w-8 h-8 animate-spin text-blue-500" />
          </div>
          <p className="text-lg">Cargando países de origen disponibles...</p>
        </div>
      </div>
    );
  }

  // Mostrar error si no se pudieron cargar los países
  if (error && !selectedCountry) {
    return (
      <div className={`w-full bg-gray-50 dark:bg-gray-900 dark:text-gray-100 ${montserrat.className}`}>
        <div className="container mx-auto px-6 py-12 text-center">
          <p className="text-lg text-red-600 dark:text-red-400">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  // Mostrar selector de país si no se ha seleccionado uno
  if (!selectedCountry) {
    return (
      <div className={`w-full bg-gray-50 dark:bg-gray-900 dark:text-gray-100 ${montserrat.className}`}>
        <header className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 shadow-sm">
          <div className="container mx-auto px-6 py-4">
            <h1 className="text-2xl font-bold text-[#0F4B66] dark:text-gray-100">
              ORIGIN CHARGES
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Selecciona un país para ver los cargos de origen disponibles
            </p>
          </div>
        </header>
        
        <div className="container mx-auto px-6 py-12">
          <Card className="max-w-md mx-auto dark:bg-gray-800 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[#0F4B66] dark:text-gray-100">
                <Globe className="w-5 h-5" />
                Seleccionar País de Origen
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Seleccione un país de origen..." />
                </SelectTrigger>
                <SelectContent>
                  {availableCountries.map((country) => (
                    <SelectItem key={country} value={country}>
                      {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                {availableCountries.length} países de origen disponibles
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Mostrar pantalla de carga de orígenes
  if (isLoadingOrigins) {
    return (
      <div className={`w-full bg-gray-50 dark:bg-gray-900 dark:text-gray-100 ${montserrat.className}`}>
        <header className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 shadow-sm">
          <div className="container mx-auto px-6 py-4">
            <h1 className="text-2xl font-bold text-[#0F4B66] dark:text-gray-100">
              ORIGIN CHARGES: {selectedCountry.toUpperCase()}
            </h1>
          </div>
        </header>
        <div className="container mx-auto px-6 py-12 text-center">
          <div className="flex items-center justify-center mb-4">
            <Anchor className="w-8 h-8 animate-bounce text-blue-500" />
          </div>
          <p className="text-lg">Cargando orígenes para {selectedCountry}...</p>
        </div>
      </div>
    );
  }

  // Mostrar error si no se pudieron cargar los orígenes
  if (error && selectedCountry) {
    return (
      <div className={`w-full bg-gray-50 dark:bg-gray-900 dark:text-gray-100 ${montserrat.className}`}>
        <header className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 shadow-sm">
          <div className="container mx-auto px-6 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[#0F4B66] dark:text-gray-100">
                ORIGIN CHARGES: {selectedCountry.toUpperCase()}
              </h1>
            </div>
            <button 
              onClick={() => setSelectedCountry('')}
              className="px-3 py-1 text-sm bg-gray-200 dark:bg-gray-700 rounded hover:bg-gray-300 dark:hover:bg-gray-600"
            >
              Cambiar País
            </button>
          </div>
        </header>
        <div className="container mx-auto px-6 py-12 text-center">
          <p className="text-lg text-red-600 dark:text-red-400 mb-4">{error}</p>
          <div className="space-x-4">
            <button 
              onClick={() => setSelectedCountry(selectedCountry)}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Reintentar
            </button>
            <button 
              onClick={() => setSelectedCountry('')}
              className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
            >
              Seleccionar Otro País
            </button>
          </div>
        </div>
      </div>
    );
  }

  const selectedData = originsData[selectedOriginId];

  if (!selectedData) {
    return (
      <div className={`w-full bg-gray-50 dark:bg-gray-900 dark:text-gray-100 ${montserrat.className}`}>
        <header className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 shadow-sm">
          <div className="container mx-auto px-6 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[#0F4B66] dark:text-gray-100">
                ORIGIN CHARGES: {selectedCountry.toUpperCase()}
              </h1>
            </div>
            <button 
              onClick={() => setSelectedCountry('')}
              className="px-3 py-1 text-sm bg-gray-200 dark:bg-gray-700 rounded hover:bg-gray-300 dark:hover:bg-gray-600"
            >
              Cambiar País
            </button>
          </div>
        </header>
        <div className="container mx-auto px-6 py-12 text-center">
          <p className="text-lg">No se encontraron orígenes para {selectedCountry}</p>
          <button 
            onClick={() => setSelectedCountry('')}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Seleccionar Otro País
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full bg-gray-50 dark:bg-gray-900 dark:text-gray-100 ${montserrat.className}`}>
      {/* Header con información del origen seleccionado */}
      <header className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-[#0F4B66] dark:text-gray-100">
                ORIGIN CHARGES: {selectedData.originName.toUpperCase()}
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                <MapPin className="w-4 h-4" /> {selectedData.portName} | País: {selectedCountry}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="mt-2 sm:mt-0">{selectedData.customerType}</Badge>
            <button 
              onClick={() => setSelectedCountry('')}
              className="px-3 py-1 text-sm bg-gray-200 dark:bg-gray-700 rounded hover:bg-gray-300 dark:hover:bg-gray-600"
            >
              Cambiar País
            </button>
          </div>
        </div>
      </header>

      {/* Selector de origen dentro del país seleccionado */}
      <div className="container mx-auto px-6">
        <div className="bg-gray-100 dark:bg-gray-900/50 rounded-lg p-4 my-8">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Seleccionar Origen en {selectedCountry}:
              </label>
              <Select value={selectedOriginId} onValueChange={setSelectedOriginId}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Seleccione un origen..." />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(originsData).map((origin) => (
                    <SelectItem key={origin.id} value={origin.id}>
                      {origin.originName} - {origin.portName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400 mt-6 sm:mt-0">
              {Object.keys(originsData).length} orígenes disponibles
            </div>
          </div>
        </div>
      </div>
      
      {/* Contenido del origen seleccionado con animación */}
      <motion.div
        key={selectedOriginId}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
      >
        <OriginContent data={selectedData} />
      </motion.div>
    </div>
  );
};

export default OriginViewer;
