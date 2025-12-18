"use client"

import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Image from "next/image"
import { Bell, ChevronRight, Moon, Sun } from "lucide-react"
import Profile01 from "./profile-01"
import Link from "next/link"
import React from "react";

interface BreadcrumbItem {
  label: string
  href?: string
}

interface TopNavProps {
  toggleTheme: () => void
  dashboardTheme: "light" | "dark"
}

export default function TopNav({ toggleTheme, dashboardTheme }: TopNavProps) {
  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Anker", href: "#" },
    { label: "dashboard", href: "#" },
  ]

  React.useEffect(() => {
    // Always refresh cached user on nav mount to avoid stale data
    fetch("/api/signin")
      .then(res => res.json())
      .then(data => {
        sessionStorage.setItem("user", btoa(encodeURIComponent(JSON.stringify(data))));
      });
  },[])
  return (
    <nav className="px-3 sm:px-6 flex items-center justify-between bg-white dark:bg-[#0F0F12] border-b border-gray-200 dark:border-[#1F1F23] h-full">
      <div className="font-medium text-sm hidden sm:flex items-center space-x-1 truncate max-w-[300px]">
        {breadcrumbs.map((item, index) => (
          <div key={item.label} className="flex items-center">
            {index > 0 && <ChevronRight className="h-4 w-4 text-gray-500 dark:text-gray-400 mx-1" />}
            {item.href ? (
              <Link
                href={item.href}
                className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-gray-900 dark:text-gray-100">{item.label}</span>
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 sm:gap-4 ml-auto sm:ml-0">
        <button
          type="button"
          className="p-1.5 sm:p-2 hover:bg-gray-100 dark:hover:bg-[#1F1F23] rounded-full transition-colors"
        >
          <Bell className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600 dark:text-gray-300" />
        </button>

        {/* Botón de toggle usando las props */}
        <button
          onClick={toggleTheme}
          type="button"
          className="p-2 hover:bg-gray-100 dark:hover:bg-[#1F1F23] rounded-full transition-colors"
        >
          {dashboardTheme === "dark" ? (
            <Sun className="h-5 w-5 text-gray-600 dark:text-gray-300" />
          ) : (
            <Moon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
          )}
          <span className="sr-only">Toggle dashboard theme</span>
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger className="focus:outline-none">
            <Image
              src="https://cdn-icons-png.flaticon.com/128/3006/3006899.png"
              alt="User avatar"
              width={28}
              height={28}
              className="rounded-full ring-2 ring-gray-200 dark:ring-[#2B2B30] sm:w-8 sm:h-8 cursor-pointer"
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            sideOffset={8}
            className={`w-[280px] sm:w-80 ${dashboardTheme === "dark"
              ? "dark bg-zinc-900 border-zinc-800"
              : "bg-white border border-gray-200"} rounded-lg shadow-lg`}
          >
            <Profile01 avatar="https://cdn-icons-png.flaticon.com/128/3006/3006899.png" />
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  )
}
