"use client"

import type { ReactNode } from "react"
import Sidebar from "@/components/dashboard_components/sidebar"
import TopNav from "@/components/dashboard_components/top-nav"
import { useEffect, useState } from "react"

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const [mounted, setMounted] = useState(false)
  const [dashboardTheme, setDashboardTheme] = useState<"light" | "dark">("light")

  useEffect(() => {
    // Esperamos a que el componente se monte y leemos el tema guardado
    const storedTheme = localStorage.getItem("dashboardTheme")
    if (storedTheme === "dark" || storedTheme === "light") {
      setDashboardTheme(storedTheme)
    }
    setMounted(true)
  }, [])

  const toggleTheme = () => {
    setDashboardTheme((prev) => {
      const newTheme = prev === "light" ? "dark" : "light"
      localStorage.setItem("dashboardTheme", newTheme)
      return newTheme
    })
  }

  if (!mounted) {
    return null
  }

  return (
    <div className={`flex min-h-screen ${dashboardTheme === "dark" ? "dark" : ""}`}> {/* Cambiado h-screen a min-h-screen */}
      <Sidebar />
      {/* Añade min-w-0 aquí */}
      <div className="w-full flex flex-1 flex-col min-w-0">
        <header className="h-16 border-b border-gray-200 dark:border-[#1F1F23]">
          <TopNav toggleTheme={toggleTheme} dashboardTheme={dashboardTheme} />
        </header>
        {/* Eliminado overflow-auto */}
        <main className={`flex-1 p-6 ${dashboardTheme === "dark" ? "bg-[#0F0F12]" : "bg-white"}`}> 
          {children}
        </main>
      </div>
    </div>
  )
}