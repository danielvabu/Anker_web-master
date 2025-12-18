"use client"

import {
    BarChart2,
    Receipt,
    CreditCard,
    Banknote,
    Wallet,
    Users2,
    Shield,
    Settings,
    HelpCircle,
    Menu,
    Tag,
    UserPlus,
    FileText,
    Eye,
    Clipboard,
    PieChart,
    MapPin,
    FileSpreadsheet,
    Package,
    Container, 
    Calculator,
    Flag,
    Upload,
    Scale,
    AlertCircle,
} from "lucide-react"

import { Home } from "lucide-react"
import Link from "next/link"
import {useEffect, useState} from "react"
import { usePathname } from "next/navigation"
import Image from "next/image"

export default function Sidebar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [permissions, setPermissions] = useState<Record<string, boolean> | null>(null);
    const pathname = usePathname();

    useEffect(() => {
        // Fetch credentials only once when the component mounts
        if (!permissions) {
            getCredentials().then((res) => {
                // Ensure 'res' is not undefined before setting state
                if (res) {
                    setPermissions(res);
                }
            });
        }

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // <-- Empty dependency array ensures this runs only once

    async function getCredentials() {
        const res = await fetch("/api/rol", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        })
        const result = await res.json()
        if (!result.success) {
            console.error("Error getting to Supabase:", result.error);
            // Return undefined or handle the error appropriately
            return undefined;
        } else {
            return result.data.data.reduce((acc: Record<string, boolean>, item: { module_name: string }) => {
                acc[item.module_name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "_").toLowerCase()] = true;
                return acc;
            }, {});
        }
    }

    function handleNavigation() {
        setIsMobileMenuOpen(false)
    }

    function NavItem({
        href,
        icon: Icon,
        children,
        exact = false,
        external = false,
    }: {
        href: string
        icon: React.ComponentType<{ className?: string }>
        children: React.ReactNode
        exact?: boolean
        external?: boolean
    }) {
        const isActive = exact ? pathname === href : (href === '/' ? pathname === '/' : pathname.startsWith(href))
        const baseClasses = "flex items-center px-3 py-2 text-sm rounded-md transition-colors"
        const inactiveClasses = "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-[#1F1F23]"
        const activeClasses = "bg-[#1C89BB]/10 text-[#1C89BB] dark:text-[#55C3FF] font-medium border border-[#1C89BB]/30 dark:border-[#1C89BB]/40"
        
        if (external) {
            return (
                <a href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleNavigation}
                    className={`${baseClasses} ${inactiveClasses}`}
                >
                    <Icon className={`h-4 w-4 mr-3 flex-shrink-0`} />
                    {children}
                </a>
            )
        }
        
        return (
            <Link
                href={href}
                onClick={handleNavigation}
                aria-current={isActive ? 'page' : undefined}
                className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
            >
                <Icon className={`h-4 w-4 mr-3 flex-shrink-0 ${isActive ? 'text-[#1C89BB] dark:text-[#55C3FF]' : ''}`} />
                {children}
            </Link>
        )
    }

    return (
        <>
            <button
                type="button"
                className="lg:hidden fixed top-4 left-4 z-[70] p-2 rounded-lg bg-white dark:bg-[#0F0F12] shadow-md"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
                <Menu className="h-5 w-5 text-gray-600 dark:text-gray-300" />
            </button>
            <nav
                className={`
                    fixed inset-y-0 left-0 z-[70] w-64 bg-white dark:bg-[#0F0F12] transform transition-transform duration-200 ease-in-out
                    lg:translate-x-0 lg:static lg:w-64 border-r border-gray-200 dark:border-[#1F1F23]
                    ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
                `}
            >
                <div className="h-full flex flex-col">
                    <Link
                        //debe redirigir a la pagina de Anker
                        href="/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-16 px-6 flex items-center border-b border-gray-200 dark:border-[#1F1F23]"
                    >
                        <div className="flex items-center gap-3">
                            <Image
                                src="https://ankerweb.s3.us-east-1.amazonaws.com/Logos+Editables+Anker_Mesa+de+trabajo+1.png"
                                alt="Anker"
                                width={114}
                                height={84}
                                className="flex-shrink-0 hidden dark:block"
                            />
                            <Image
                                src="https://ankerweb.s3.us-east-1.amazonaws.com/Logos+Editables+Anker_Mesa+de+trabajo+1.png"
                                alt="Anker"
                                width={114}
                                height={84}
                                className="flex-shrink-0 block dark:hidden"
                            />
                        </div>
                    </Link>

                    <div className="flex-1 overflow-y-auto py-4 px-4">
                        <div className="space-y-6">
                            <div>
                                <div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Overview
                                </div>
                                <div className="space-y-1">
                                    <NavItem href="/" icon={Home} >
                                        Home
                                    </NavItem>
                                    {permissions?.analisis && (<NavItem href="#" icon={BarChart2}>
                                        Análisis
                                    </NavItem>)}

                                </div>
                            </div>

                            <div hidden={!permissions?.quote}>
                                <div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Comercial
                                </div>
                                <div className="space-y-1">
                                    <NavItem href="/dashboard/cotizador" icon={Calculator}>
                                        Cotiza tu carga
                                    </NavItem>
                                </div>
                            </div>

                            <div hidden={!permissions?.planning}>
                                {/*<div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">*/}
                                {/*    Planning*/}
                                {/*</div>*/}
                                <div className="space-y-1">
                                    {permissions?.load_plan && (<NavItem href="/dashboard/load_plan" icon={Container}>
                                        Load Plan
                                    </NavItem>)}
                                    {permissions?.trans_shipment && (<NavItem href="/dashboard/transshipment" icon={Package}>
                                        TransShipment
                                    </NavItem>)}
                                    {permissions?.destination_charges && (<NavItem href="/dashboard/destination" icon={Flag}>
                                        Destination Charges
                                    </NavItem>)}
                                    <NavItem href="/dashboard/origin-charges" icon={MapPin}>
                                        Origin Charges
                                    </NavItem>
                                    {permissions?.itineraries && (<NavItem href="/dashboard/itineraries" icon={FileText}>
                                        Itineraries
                                    </NavItem>)}
                                    {permissions?.import && (<NavItem href="/dashboard/planning" icon={Upload}>
                                        Import
                                    </NavItem>)}
                                </div>
                            </div>

                            <div hidden={!permissions?.comercial}>
                                {/*<div  className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">*/}
                                {/*    Comercial*/}
                                {/*</div>*/}
                                <div className="space-y-1">
                                    {permissions?.miembros && (<NavItem href="/dashboard/comercial/miembros" icon={Users2}>
                                        Miembros
                                    </NavItem>)}
                                    {permissions?.leads && (<NavItem href="/dashboard/comercial/leads" icon={UserPlus}>
                                        Leads
                                    </NavItem>)}
                                    {permissions?.cotizaciones && (<NavItem href="/dashboard/comercial/cotizacion" icon={Clipboard}>
                                        cotizaciones
                                    </NavItem>)}
                                    {permissions?.formulario && (<NavItem href="/dashboard/comercial/formulario" icon={FileText}>
                                        Formulario
                                    </NavItem>)}
                                    {permissions?.visor_de_formularios && (<NavItem href="/dashboard/comercial/visor_formulario" icon={Eye}>
                                        Visor de formularios
                                    </NavItem>)}
                                    {permissions?.menu_interactivo && (<NavItem href="/dashboard/comercial/menu" icon={Menu}>
                                        Menú Interactivo
                                    </NavItem>)}

                                </div>
                            </div>

                            <div hidden={!permissions?.financiera}>
                                <div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Finanzas
                                </div>
                                <div className="space-y-1">
                                    {permissions?.balance_general && ( <NavItem href="/dashboard/financiera/balance" icon={Wallet}>
                                        Balance general
                                    </NavItem>)}
                                    {permissions?.estado_de_resultados && (<NavItem href="/dashboard/financiera/estado_resultados" icon={PieChart}>
                                        Estado de resultados
                                    </NavItem>)}
                                    {permissions?.por_cobrar && (<NavItem href="/dashboard/financiera/porpagar" icon={Receipt}>
                                        Por Cobrar
                                    </NavItem>)}
                                    {permissions?.pagos_clientes && (<NavItem href="/dashboard/financiera/pagos_clientes" icon={CreditCard}>
                                        Pagos Clientes
                                    </NavItem>)}
                                    {permissions?.pagos_proveedores && (<NavItem href="/dashboard/financiera/pagos_proveedores" icon={Banknote}>
                                        Pagos Proveedores
                                    </NavItem>)}
                                    {permissions?.facturas && (<NavItem href="/dashboard/financiera/facturas" icon={FileSpreadsheet}>
                                        Facturas
                                    </NavItem>)}

                                </div>
                            </div>

                            <div hidden={!permissions?.tracking}>
                                <div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Operaciones
                                </div>
                                <div className="space-y-1">

                                    {permissions?.live_track && (<NavItem href="/dashboard/seguimiento/livetrack" icon={MapPin}>
                                        LiveTrack
                                    </NavItem>)}
                                    {permissions?.bookings && (<NavItem href="/dashboard/bookings" icon={Clipboard}>
                                        Bookings
                                    </NavItem>)}
                                    {permissions?.shipments && (<NavItem href="/dashboard/shipments" icon={Package}>
                                        Shipments
                                    </NavItem>)}

                                </div>

                            </div>

                            <div>
                                <div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Calidad y seguridad
                                </div>
                                <div className="space-y-1">
                                    <NavItem href="/dashboard/legal" icon={Scale}>
                                        Documents
                                    </NavItem>
                                </div>
                            </div>

                            <div>
                                {/*<div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">*/}
                                {/*    Soporte*/}
                                {/*</div>*/}
                                <div className="space-y-1">
                                    <NavItem href="/dashboard/soporte/contacto" icon={HelpCircle}>
                                        Soporte
                                    </NavItem>
                                    <NavItem href="https://www.sgestion.co/sg_panel/pqrv2.php?emp=sg_anker" icon={AlertCircle} external={true}>
                                        PQR
                                    </NavItem>
                                </div>
                            </div>

                            <div hidden={!permissions?.pricing}>
                                <div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Pricing
                                </div>
                                <div className="space-y-1">
                                    {permissions?.itinerarios_y_rates && (<NavItem href="/dashboard/pricing" icon={Tag}>
                                        Formatos
                                    </NavItem>)}

                                </div>
                            </div>

                            <div hidden={!permissions?.roles}>
                                <div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Roles
                                </div>
                                <div className="space-y-1">
                                    {permissions?.permisos && (<NavItem href="/dashboard/roles" icon={Shield}>
                                        Permisos
                                    </NavItem>)}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="px-4 py-8 border-t border-gray-200 dark:border-[#1F1F23]">
                        <div className="space-y-1">
                            <NavItem href="#" icon={Settings}>
                                Configuración
                            </NavItem>
                            <NavItem href="#" icon={HelpCircle}>
                                Ayuda
                            </NavItem>
                        </div>
                    </div>
                </div>
            </nav>

            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-[65] lg:hidden"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}
        </>
    )
}
