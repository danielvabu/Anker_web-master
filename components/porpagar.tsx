"use client"

import React, { useState } from "react"
import PorPagarPage from "./financiera/porpagar"

export default function PorPagarPageWrapper() {
  const [activeTab, setActiveTab] = useState("porpagar")

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex space-x-4 mb-4">
        <button
          onClick={() => setActiveTab("porpagar")}
          className={`px-4 py-2 rounded-md ${
            activeTab === "porpagar"
              ? "font-bold border-b-2 border-blue-600 text-gray-900 dark:text-gray-100"
              : "text-gray-600 dark:text-gray-300"
          }`}
        >
          Cuentas por Cobrar
        </button>
        <button
          onClick={() => setActiveTab("N")}
          className={`px-4 py-2 rounded-md ${
            activeTab === "N"
              ? "font-bold border-b-2 border-blue-600 text-gray-900 dark:text-gray-100"
              : "text-gray-600 dark:text-gray-300"
          }`}
        >
          N
        </button>
      </div>
      {activeTab === "porpagar" && <PorPagarPage />}
      {activeTab === "N" && (
        <div>
          <p className="text-gray-900 dark:text-gray-100">Página N vacía</p>
        </div>
      )}
    </div>
  )
}