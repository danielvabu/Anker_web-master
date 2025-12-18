'use client';

import { useState } from 'react';

// Agregamos los estilos CSS
const styles = `
  @keyframes fade-in {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .animate-fade-in {
    animation: fade-in 0.5s ease-out;
  }
  
  .hover-scale {
    transition: transform 0.2s ease-in-out;
  }
  
  .hover-scale:hover {
    transform: scale(1.02);
  }
`;

// --- SERVICIOS ANKER NVOCC ---
interface IconProps {
  className?: string;
  width?: string | number;
  height?: string | number;
}

const logisticsServices = {
  maritime: {
    title: "Logística Marítima",
    icon: (props: IconProps) => (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2c1.3 0 1.9-.5 2.5-1"/>
        <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/>
        <path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/>
        <path d="M12 10v4"/>
        <path d="M12 2v3"/>
      </svg>
    ),
    features: [
      "🚢 Fletamento de buques completos (FCL) y carga consolidada (LCL)",
      "📋 Emisión de Bill of Lading como NVOCC certificado",
      "🌍 Cobertura global con más de 200 puertos conectados",
      "⚡ Tiempo de tránsito optimizado con rutas directas"
    ],
    stats: { saving: "35%", time: "15 días", coverage: "200+" }
  },
  aerial: {
    title: "Logística Aérea",
    icon: (props: IconProps) => (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>
      </svg>
    ),
    features: [
      "✈️ Carga aérea express para mercancías urgentes",
      "📦 Consolidación de carga para optimizar costos",
      "🏭 Manejo especializado de mercancías peligrosas",
      "📱 Tracking en tiempo real de envíos aéreos"
    ],
    stats: { saving: "25%", time: "3 días", coverage: "150+" }
  },
  terrestrial: {
    title: "Logística Terrestre",
    icon: (props: IconProps) => (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/>
        <path d="M15 18H9"/>
        <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/>
        <circle cx="17" cy="18" r="2"/>
        <circle cx="7" cy="18" r="2"/>
      </svg>
    ),
    features: [
      "🚛 Transporte terrestre en Centroamérica y México",
      "🏭 Distribución last-mile y entrega en puerta",
      "📋 Gestión de aduanas y documentación completa",
      "🔒 Seguro de carga y tracking GPS en tiempo real"
    ],
    stats: { saving: "20%", time: "5 días", coverage: "6 países" }
  },
  storage: {
    title: "Almacenamiento",
    icon: (props: IconProps) => (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z"/>
        <path d="m3 9 2.45-4.9A2 2 0 0 1 7.24 3h9.52a2 2 0 0 1 1.8 1.1L21 9"/>
        <path d="M12 3v6"/>
      </svg>
    ),
    features: [
      "🏢 Bodegas propias en puertos principales",
      "📦 Cross-docking y preparación de pedidos",
      "🌡️ Almacenes con control de temperatura",
      "📊 WMS integrado con inventario en tiempo real"
    ],
    stats: { saving: "30%", time: "24h", coverage: "8 bodegas" }
  }
};

const resources = [
  { title: 'Tarifas NVOCC 2025', url: '/docs/tarifas.pdf', type: 'pdf', description: 'Tarifas competitivas para servicios marítimos' },
  { title: 'Casos de Éxito - Logística', url: '/docs/casos-logistica.pdf', type: 'pdf', description: 'Historias reales de optimización' },
  { title: 'Rutas y Tiempos de Tránsito', url: '/docs/rutas.xlsx', type: 'sheet', description: 'Matriz completa de destinos' },
  { title: 'Certificaciones NVOCC', url: '/docs/certificaciones.pdf', type: 'pdf', description: 'Licencias y acreditaciones' },
  { title: 'Calculadora de Fletes', url: '/tools/calculator', type: 'tool', description: 'Herramienta interactiva de cotización' },
  { title: 'Red de Agentes Globales', url: '/docs/red-agentes.pdf', type: 'pdf', description: 'Cobertura mundial garantizada' }
];

const valuePropositions = [
  {
    title: '¿Por qué elegir Anker como su NVOCC?',
    answer: 'Somos el único agente de carga en Centroamérica con certificación NVOCC completa, lo que nos permite emitir nuestros propios Bills of Lading y ofrecer tarifas directas con navieras, ahorrándole hasta un 35% en costos logísticos comparado con intermediarios.'
  },
  {
    title: '¿Qué nos diferencia de otros freight forwarders?',
    answer: 'Nuestra infraestructura propia incluye 8 bodegas estratégicamente ubicadas, sistema WMS integrado, y red de 200+ puertos conectados directamente. Además, nuestro equipo de 50+ especialistas logísticos garantiza servicio 24/7.'
  },
  {
    title: '¿Cómo garantizan la entrega a tiempo?',
    answer: 'Utilizamos IA para optimización de rutas, tracking GPS en tiempo real, y tenemos acuerdos de SLA con un 98.5% de cumplimiento. Nuestro sistema de alertas tempranas previene retrasos antes de que ocurran.'
  },
  {
    title: '¿Qué tipo de carga pueden manejar?',
    answer: 'Manejamos desde carga general hasta proyectos especiales: mercancías peligrosas (DG), carga refrigerada, sobredimensionada, y productos farmacéuticos. Contamos con todas las certificaciones internacionales necesarias.'
  },
  {
    title: '¿Cuál es su cobertura geográfica?',
    answer: 'Operamos en todo Centroamérica, México, Estados Unidos, y tenemos conexiones directas con Europa y Asia. Nuestra red incluye los principales puertos del Pacífico y Atlántico, con servicios terrestres hasta la puerta del cliente.'
  }
];

// --- FIN DATA ---

type Tab = 'services' | 'resources' | 'value';
type ServiceType = keyof typeof logisticsServices;

// --- Iconos ---
const ServicesIcon = (props: IconProps) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2c1.3 0 1.9-.5 2.5-1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/></svg>;
const ResourcesIcon = (props: IconProps) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>;
const ValueIcon = (props: IconProps) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>;
const PdfIcon = (props: IconProps) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M10 15.5c.83.83 2.17.83 3 0"/><path d="M11.5 14v-4h-3v4"/><path d="M14.5 14v-4h3v4"/></svg>;
const SheetIcon = (props: IconProps) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18v-6"/><path d="M9 15h6"/><path d="M15 12h-6"/></svg>;
const ToolIcon = (props: IconProps) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>;
const CheckIcon = (props: IconProps) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
const ChevronDownIcon = (props: IconProps) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>;

export default function MenuPage() {
  const [activeTab, setActiveTab] = useState<Tab>('services');
  const [serviceType, setServiceType] = useState<ServiceType>('maritime');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentService = logisticsServices[serviceType];

  const renderContent = () => {
    switch (activeTab) {
      case 'services':
        return (
          <div className="animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Panel - Service Selection */}
              <div className="lg:col-span-1">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Servicios NVOCC</h2>
                <p className="text-gray-500 mb-6">Selecciona un servicio para ver detalles completos</p>
                
                <div className="space-y-3">
                  {(Object.keys(logisticsServices) as ServiceType[]).map((type) => {
                    const service = logisticsServices[type];
                    const Icon = service.icon;
                    return (
                      <button
                        key={type}
                        onClick={() => setServiceType(type)}
                        className={`w-full p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                          serviceType === type 
                            ? 'border-blue-500 bg-blue-50 shadow-lg' 
                            : 'border-gray-200 bg-white hover:border-blue-400 hover:shadow-md'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon className={`w-6 h-6 ${serviceType === type ? 'text-blue-600' : 'text-gray-500'}`} />
                          <span className={`font-semibold ${serviceType === type ? 'text-blue-700' : 'text-gray-800'}`}>
                            {service.title}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Panel - Service Details */}
              <div className="lg:col-span-2">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-xl shadow-inner border border-blue-100">
                  <div className="flex items-center space-x-4 mb-6">
                    <currentService.icon className="w-12 h-12 text-blue-600" />
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800">{currentService.title}</h3>
                      <p className="text-gray-600">Soluciones especializadas para su cadena de suministro</p>
                    </div>
                  </div>

                  {/* Stats Cards */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-white/70 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-green-600">{currentService.stats.saving}</div>
                      <div className="text-sm text-gray-600">Ahorro promedio</div>
                    </div>
                    <div className="bg-white/70 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-blue-600">{currentService.stats.time}</div>
                      <div className="text-sm text-gray-600">Tiempo promedio</div>
                    </div>
                    <div className="bg-white/70 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-purple-600">{currentService.stats.coverage}</div>
                      <div className="text-sm text-gray-600">Cobertura</div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-3">
                    {currentService.features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3 bg-white/50 p-3 rounded-lg">
                        <CheckIcon className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <div className="mt-6 text-center">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg">
                      Solicitar Cotización {currentService.title}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'resources':
        return (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Recursos para Clientes</h2>
            <p className="text-gray-500 mb-6">Documentos, herramientas y materiales de apoyo para su negocio</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resources.map((res, index) => {
                let IconComponent = PdfIcon;
                let iconColor = "text-red-500";
                
                if (res.type === 'sheet') {
                  IconComponent = SheetIcon;
                  iconColor = "text-green-500";
                } else if (res.type === 'tool') {
                  IconComponent = ToolIcon;
                  iconColor = "text-blue-500";
                }

                return (
                  <a 
                    key={index} 
                    href={res.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="group block p-6 bg-white rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-200"
                  >
                    <div className="flex items-start space-x-4">
                      <IconComponent className={`w-12 h-12 ${iconColor} flex-shrink-0`} />
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors mb-2">
                          {res.title}
                        </h3>
                        <p className="text-sm text-gray-500 mb-3">{res.description}</p>
                        <div className="text-xs text-blue-600 font-semibold">
                          {res.type === 'tool' ? 'Usar herramienta →' : 'Descargar →'}
                        </div>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        );

      case 'value':
        return (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Propuesta de Valor</h2>
            <p className="text-gray-500 mb-6">Las preguntas más importantes que sus clientes necesitan saber</p>
            
            <div className="space-y-4">
              {valuePropositions.map((item, index) => (
                <div key={index} className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                  <button 
                    onClick={() => setOpenFaq(openFaq === index ? null : index)} 
                    className="w-full p-6 text-left flex justify-between items-center bg-white hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-bold text-gray-800 text-lg">{item.title}</span>
                    <ChevronDownIcon className={`w-6 h-6 text-gray-500 transition-transform duration-300 ${
                      openFaq === index ? 'transform rotate-180' : ''
                    }`} />
                  </button>
                  <div className={`transition-all duration-500 ease-in-out ${
                    openFaq === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 text-gray-700 border-t border-gray-200">
                      <p className="leading-relaxed">{item.answer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const TabButton = ({ id, label, icon }: { id: Tab; label: string; icon: React.ReactNode }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center space-x-3 px-6 py-3 text-sm font-bold rounded-xl transition-all duration-200 ${
        activeTab === id 
          ? 'bg-blue-600 text-white shadow-lg transform scale-105' 
          : 'text-gray-600 hover:bg-gray-200 hover:text-gray-800'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );

  return (
    <>
      <style jsx>{styles}</style>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 font-sans">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold tracking-tight mb-4">
              Anker Logistics
            </h1>
            <p className="text-xl opacity-90 mb-2">
              Agente de Carga NVOCC Certificado
            </p>
            <p className="text-lg opacity-75">
              Conectando Centroamérica con el mundo • Más de 200 puertos • Cobertura 24/7
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="mb-12">
          <div className="flex justify-center space-x-4 bg-white p-3 rounded-2xl shadow-lg border border-gray-200">
            <TabButton 
              id="services" 
              label="Servicios NVOCC" 
              icon={<ServicesIcon className="w-5 h-5"/>} 
            />
            <TabButton 
              id="resources" 
              label="Recursos" 
              icon={<ResourcesIcon className="w-5 h-5"/>} 
            />
            <TabButton 
              id="value" 
              label="Propuesta de Valor" 
              icon={<ValueIcon className="w-5 h-5"/>} 
            />
          </div>
        </div>

        {/* Main Content */}
        <main className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="p-8">
            {renderContent()}
          </div>
        </main>
        
        {/* Footer */}
        <footer className="text-center mt-12 py-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <p className="text-gray-600 mb-2">
              <strong>Anker Logistics</strong> • Licencia NVOCC #ANK-2024-CA
            </p>
            <p className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} Anker. Todos los derechos reservados. • 
              Certificado ISO 9001:2015 • Miembro FIATA
            </p>
          </div>
        </footer>
      </div>
    </div>
    </>
  );
}