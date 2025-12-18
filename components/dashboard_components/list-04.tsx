"use client"

import { cn } from "@/lib/utils"
import { MapPin, Users, ArrowRight, Globe, Phone, Building2, X, Mail } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

interface TeamMember {
  name: string
  position: string
  department: string
  phone: string
  email: string
  extension?: string
  photo?: string
}

interface CountryTeam {
  country: string
  office: string
  address: string
  warehouseAddress?: string
  phone: string
  members: TeamMember[]
}

interface Location {
  id: string
  country: string
  city: string
  flag: string
  image: string
  staffCount: number
  offices: number
  color: string
  address: string
  phone: string
  warehouseAddress?: string
}

interface List04Props {
  className?: string
}

const LOCATIONS: Location[] = [
  {
    id: "mexico",
    country: "Mexico",
    city: "Mexico City",
    flag: "🇲🇽",
    image: "/countries/mexico.webp",
    staffCount: 6,
    offices: 1,
    color: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400",
    address: "Hamburgo 182, Juárez, CP.06600 Cuauhtémoc, CDMX.",
    phone: "+52 2293331 2001"
  },
  {
    id: "guatemala",
    country: "Guatemala",
    city: "Guatemala City",
    flag: "🇬🇹",
    image: "/countries/guatemala.webp",
    staffCount: 5,
    offices: 1,
    color: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
    address: "18 calle 24-69 de la Zona 10, Boulevard Los Próceres, nivel 6, Oficina 607, Torre II, Edificio Empresarial Pradera",
    phone: "(+502) 3019 2910"
  },
  {
    id: "panama",
    country: "Panama",
    city: "Panama City",
    flag: "🇵🇦",
    image: "/countries/panama.webp",
    staffCount: 7,
    offices: 1,
    color: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400",
    address: "Calle 60 Obarrio- Edificio Promix; Segundo piso Oficina 2c",
    phone: "(+507) 283-3105 / (+507) 6929-9402 / (+507) 836-5892",
    warehouseAddress: "Manzana 40, Avenida 5ta, Calle 7ma, France Field, Zona Libre de Colón"
  },
  {
    id: "costa-rica",
    country: "Costa Rica",
    city: "San José",
    flag: "🇨🇷",
    image: "/countries/costarica.webp",
    staffCount: 4,
    offices: 1,
    color: "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400",
    address: "San José",
    phone: "+506 70540976"
  },
  {
    id: "colombia",
    country: "Colombia",
    city: "Bogotá",
    flag: "🇨🇴",
    image: "/countries/colombia.webp",
    staffCount: 7,
    offices: 4,
    color: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400",
    address: "Cra. 74 # 55-66",
    phone: "+57 601 3289085"
  }
]

const COUNTRY_TEAMS: { [key: string]: CountryTeam } = {
  colombia: {
    country: "COLOMBIA",
    office: "Office Bogotá",
    address: "Cra. 74 # 55-66",
    phone: "+57 601 3289085",
    members: [
      {
        name: "Karen Rosero",
        position: "PRICING",
        department: "PRICING",
        phone: "57-601-3289085",
        extension: "301",
        email: "pricing3@ankerlogistica.com",
        photo: "/team/karen-rosero.webp"
      },
      {
        name: "David Burgos",
        position: "PRICING",
        department: "PRICING", 
        phone: "57-601-3289085",
        extension: "302",
        email: "pricing@ankerlogistica.com",
        photo: "/team/david-burgos.webp"
      },
      {
        name: "Viviana Baron",
        position: "Project Manager",
        department: "OPERACIONES",
        phone: "57-601-3289085",
        extension: "110",
        email: "gestordeproyectos@ankerlogistica.com",
        photo: "/team/viviana-baron.webp"
      },
      {
        name: "Ana Vazquez",
        position: "Project Supervisor",
        department: "OPERACIONES",
        phone: "57-601-3289085",
        extension: "110",
        email: "Projectsupervisor@ankerlogistica.com",
        photo: "/team/ana-maria-vazquez.webp"
      },
      {
        name: "Carolina Rueda",
        position: "Commercial Director",
        department: "COMERCIAL",
        phone: "57-601-3289085",
        extension: "210",
        email: "dircomercial@ankerlogistica.com",
        photo: "/team/carolina-rueda-anker.webp"
      },
      {
        name: "Oscar Agudelo",
        position: "Commercial",
        department: "COMERCIAL",
        phone: "57-601-3289085",
        extension: "220",
        email: "comercial2@ankerlogistica.com",
        photo: "/team/oscar-agudelo-v2.webp"
      },
      {
        name: "Andrea Manrique",
        position: "Manager Office",
        department: "MANAGGER OFFICE",
        phone: "57-601-3289085",
        extension: "100",
        email: "a.manrique@ankerlogistica.com",
        photo: "/team/andrea-manrique.webp"
      }
    ]
  },
  panama: {
    country: "PANAMA",
    office: "Office Panama",
    address: "Calle 60 Obarrio- Edificio Promix; Segundo piso Oficina 2c",
    warehouseAddress: "Manzana 40, Avenida 5ta, Calle 7ma, France Field, Zona Libre de Colón",
    phone: "(+507) 283-3105 / (+507) 6929-9402 / (+507) 836-5892",
    members: [
      {
        name: "Pedro Chaluja",
        position: "PRICING",
        department: "PRICING",
        phone: "+507 836-5892",
        extension: "1002",
        email: "pricing.pa@ankerlogistica.com",
        photo: "/team/pedro-chaluja.webp"
      },
      {
        name: "Evelyn Díaz",
        position: "PRICING",
        department: "PRICING",
        phone: "+507 836-5892",
        extension: "1002", 
        email: "pricing2.pa@ankerlogistica.com",
        photo: "/team/evelyn-diaz.webp"
      },
      {
        name: "Josuee Marquez",
        position: "Operations",
        department: "OPERACIONES",
        phone: "+507 836-5892",
        extension: "1005",
        email: "operaciones3.pa@ankerlogistica.com",
        photo: "/team/josuee-marquez.webp"
      },
      {
        name: "Alexander Pérez",
        position: "Operations",
        department: "OPERACIONES",
        phone: "+507 836-5892",
        extension: "1005",
        email: "operaciones2.pa@ankerlogistica.com",
        photo: "/team/alexander-perez-pa.webp"
      },
      {
        name: "Genneva Castillo",
        position: "Sales Supervisor",
        department: "COMERCIAL",
        phone: "+507 836-5892",
        extension: "1001",
        email: "sales.supervisor.pa@ankerlogistica.com",
        photo: "/team/genneva-castillo.webp"
      },
      {
        name: "Katling Saldaña",
        position: "Commercial",
        department: "COMERCIAL",
        phone: "+507 836-5892",
        extension: "1001",
        email: "comercial2.pa@ankerlogistica.com",
        photo: "/team/katling-saldana.webp"
      },
      {
        name: "Gustavo Amaya",
        position: "Controller",
        department: "MANAGGER OFFICE",
        phone: "57-601-3289085",
        extension: "914",
        email: "controller@ankerlogistica.com",
        photo: "/team/gustavo-amaya.webp"
      }
    ]
  },
  mexico: {
    country: "MEXICO",
    office: "Office Mexico City",
    address: "Hamburgo 182, Juárez, CP.06600 Cuauhtémoc, CDMX.",
    phone: "+52 2293331 2001",
    members: [
      {
        name: "Eric Ranzahuer",
        position: "PRICING",
        department: "PRICING",
        phone: "+507 836-5892",
        extension: "2002",
        email: "pricing.mx@ankerlogistica.com",
        photo: "/team/eric-ranzahuer.webp"
      },
      {
        name: "Ariel Gutierrez",
        position: "Operations",
        department: "OPERACIONES",
        phone: "(+ 52) 222 616 1951",
        extension: "2040",
        email: "operaciones.mx@ankerlogistica.com",
        photo: "/team/ariel-gutierrez.webp"
      },
      {
        name: "Alexander Pérez",
        position: "LCL Supervisor",
        department: "OPERACIONES",
        phone: "(+ 52) 222 616 1951",
        extension: "2040",
        email: "supervisorlcl.mx@ankerlogistica.com",
        photo: "/team/alexander-perez-mx.webp"
      },
      {
        name: "Jose Hernandez",
        position: "Commercial",
        department: "COMERCIAL",
        phone: "(+ 52) 222 616 1951",
        extension: "2001",
        email: "comercial2.mx@ankerlogistica.com",
        photo: "/team/jose-hernandez-v2.webp"
      },
      {
        name: "Alison Adriana Vera Vizzuett",
        position: "Commercial",
        department: "COMERCIAL",
        phone: "(+ 52) 222 616 1951",
        extension: "2001",
        email: "comercial3.mx@ankerlogistica.com",
        photo: "/team/alison-vera-vizzuett.webp"
      },
      {
        name: "Gustavo Amaya",
        position: "Controller",
        department: "MANAGGER OFFICE",
        phone: "57-601-3289085",
        extension: "914",
        email: "controller@ankerlogistica.com",
        photo: "/team/gustavo-amaya.webp"
      }
    ]
  },
  guatemala: {
    country: "GUATEMALA",
    office: "Office Guatemala City",
    address: "18 calle 24-69 de la Zona 10, Boulevard Los Próceres, nivel 6, Oficina 607, Torre II, Edificio Empresarial Pradera",
    phone: "(+502) 3019 2910",
    members: [
      {
        name: "Alejandra Garcia",
        position: "PRICING",
        department: "PRICING",
        phone: "(+502) 3019 2910",
        email: "pricing.gt@ankerlogistica.com",
        photo: "/team/alejandra-garcia.webp"
      },
      {
        name: "Milca Sánchez",
        position: "Operations",
        department: "OPERACIONES", 
        phone: "(+502) 3019 2910",
        email: "operaciones.gt@ankerlogistica.com",
        photo: "/team/milca-sanchez.webp"
      },
      {
        name: "Analy Arreaga",
        position: "Supervisor",
        department: "COMERCIAL",
        phone: "(+502) 3019 2910",
        email: "supervisor.gt@ankerlogistica.com",
        photo: "/team/analy-arreaga.webp"
      },
      {
        name: "Fernando Gonzalez",
        position: "Commercial",
        department: "COMERCIAL",
        phone: "(+502) 3019 2910",
        email: "comercial.gt@ankerlogistica.com",
        photo: "/team/fernando-gonzalez.webp"
      },
      {
        name: "Gustavo Amaya",
        position: "Controller",
        department: "MANAGGER OFFICE",
        phone: "57-601-3289085",
        extension: "914",
        email: "controller@ankerlogistica.com",
        photo: "/team/gustavo-amaya.webp"
      }
    ]
  },
  "costa-rica": {
    country: "COSTA RICA",
    office: "Office San José",
    address: "San José",
    phone: "+506 70540976",
    members: [
      {
        name: "Pedro Chaluja",
        position: "PRICING",
        department: "PRICING",
        phone: "+507 836-5892",
        extension: "1002",
        email: "pricing.pa@ankerlogistica.com",
        photo: "/team/pedro-chaluja.webp"
      },
      {
        name: "Karla Sancho",
        position: "Operations",
        department: "OPERACIONES",
        phone: "(+506) 7054 1012",
        email: "operaciones.cr@ankerlogistica.com",
        photo: "/team/karla-sancho.webp"
      },
      {
        name: "Commercial Representative",
        position: "Commercial",
        department: "COMERCIAL",
        phone: "(+506) 7054 1012",
        email: "comercial.cr@ankerlogistica.com"
      },
      {
        name: "Gustavo Amaya",
        position: "Controller",
        department: "MANAGGER OFFICE",
        phone: "57-601-3289085",
        extension: "914",
        email: "controller@ankerlogistica.com",
        photo: "/team/gustavo-amaya.webp"
      }
    ]
  }
}

export default function List04({ className }: List04Props) {
  const [selectedTeam, setSelectedTeam] = useState<CountryTeam | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openTeamModal = (countryId: string) => {
    const team = COUNTRY_TEAMS[countryId]
    if (team) {
      setSelectedTeam(team)
      setIsModalOpen(true)
    }
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedTeam(null)
  }
  return (
    <div className={cn("w-full", className)}>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {LOCATIONS.map((location) => (
          <div
            key={location.id}
            className={cn(
              "bg-white dark:bg-zinc-900/70",
              "border border-zinc-100 dark:border-zinc-800",
              "rounded-xl shadow-sm backdrop-blur-xl",
              "hover:border-zinc-200 dark:hover:border-zinc-700",
              "hover:shadow-md",
              "transition-all duration-200",
              "p-4 space-y-3"
            )}
          >
            {/* Country Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{location.flag}</span>
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {location.country}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    {location.city}
                  </p>
                </div>
              </div>
            </div>

            {/* Image Space */}
            <div className="w-4/5 mx-auto aspect-[4/3] bg-zinc-100 dark:bg-zinc-800/50 rounded-lg overflow-hidden relative">
              <Image
                src={location.image}
                alt={`${location.country} - ${location.city}`}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 20vw"
              />
            </div>

            {/* Contact Information */}
            <div className="space-y-2">
              <div className="flex items-start gap-1">
                <Building2 className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {location.address}
                  </p>
                  {location.warehouseAddress && (
                    <p className="text-xs text-zinc-500 dark:text-zinc-500 leading-relaxed mt-1">
                      <span className="font-medium">Warehouse:</span> {location.warehouseAddress}
                    </p>
                  )}
                </div>
              </div>
              
              <div className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400 flex-shrink-0" />
                <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100">
                  {location.phone}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
                    <span className="text-zinc-600 dark:text-zinc-400">Staff:</span>
                  </div>
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    {location.staffCount}
                  </span>
                </div>
                
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
                    <span className="text-zinc-600 dark:text-zinc-400">Offices:</span>
                  </div>
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    {location.offices}
                  </span>
                </div>
              </div>
            </div>

            {/* Status Indicator */}
            <div className={cn("inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium", location.color)}>
              <Globe className="w-3 h-3" />
              <span>Active</span>
            </div>

            {/* Our Staff Button */}
            <button
              onClick={() => openTeamModal(location.id)}
              className={cn(
                "w-full flex items-center justify-center gap-2",
                "mt-auto py-2 px-3 rounded-lg",
                "text-xs font-medium",
                "bg-zinc-900 dark:bg-zinc-50",
                "text-zinc-50 dark:text-zinc-900",
                "hover:bg-zinc-800 dark:hover:bg-zinc-200",
                "shadow-sm hover:shadow",
                "transition-all duration-200",
                "transform hover:-translate-y-0.5",
                "active:translate-y-0"
              )}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Our Staff</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Team Modal */}
      {isModalOpen && selectedTeam && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={closeModal}
          />
          
          {/* Modal Content */}
          <div className="relative w-full max-w-6xl mx-4 max-h-[90vh] overflow-hidden bg-white dark:bg-zinc-900 rounded-xl shadow-2xl">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                    Team {selectedTeam.country}
                  </h2>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                    {selectedTeam.office}
                  </p>
                </div>
                <button
                  onClick={closeModal}
                  className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-zinc-500 dark:text-zinc-400" />
                </button>
              </div>
              
              {/* Office Info */}
              <div className="mt-4 space-y-2">
                <div className="flex items-start gap-2">
                  <Building2 className="w-4 h-4 text-zinc-500 dark:text-zinc-400 mt-0.5" />
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {selectedTeam.address}
                  </p>
                </div>
                {selectedTeam.warehouseAddress && (
                  <div className="flex items-start gap-2">
                    <Building2 className="w-4 h-4 text-zinc-500 dark:text-zinc-400 mt-0.5" />
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      <span className="font-medium">Warehouse:</span> {selectedTeam.warehouseAddress}
                    </p>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {selectedTeam.phone}
                  </p>
                </div>
              </div>
            </div>

            {/* Team Members */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
              {/* Group by Department */}
              {['PRICING', 'OPERACIONES', 'COMERCIAL', 'MANAGGER OFFICE'].map((department) => {
                const departmentMembers = selectedTeam.members.filter(member => member.department === department)
                if (departmentMembers.length === 0) return null
                
                return (
                  <div key={department} className="mb-8">
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4 border-b border-zinc-200 dark:border-zinc-800 pb-2">
                      {department}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {departmentMembers.map((member, index) => (
                        <div
                          key={`${department}-${index}`}
                          className="bg-zinc-50 dark:bg-zinc-800/50 rounded-lg p-4 space-y-3"
                        >
                          {/* Photo Placeholder */}
                          <div className="w-20 h-20 mx-auto bg-zinc-200 dark:bg-zinc-700 rounded-full flex items-center justify-center">
                            {member.photo ? (
                              <Image
                                src={member.photo}
                                alt={member.name}
                                width={80}
                                height={80}
                                className="rounded-full object-cover"
                              />
                            ) : (
                              <Users className="w-8 h-8 text-zinc-400" />
                            )}
                          </div>
                          
                          {/* Member Info */}
                          <div className="text-center">
                            <h4 className="font-semibold text-zinc-900 dark:text-zinc-100">
                              {member.name}
                            </h4>
                            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                              {member.position}
                            </p>
                          </div>
                          
                          {/* Contact Info */}
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm">
                              <Phone className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
                              <span className="text-zinc-600 dark:text-zinc-400">
                                {member.phone}
                                {member.extension && ` EXT: ${member.extension}`}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <Mail className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
                              <a
                                href={`mailto:${member.email}`}
                                className="text-blue-600 dark:text-blue-400 hover:underline break-all"
                              >
                                {member.email}
                              </a>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
