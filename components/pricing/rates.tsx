"use client"

import { useState, useRef } from "react"
import { FiUploadCloud, FiFile, FiCheck, FiAlertCircle, FiTrash2 } from "react-icons/fi"

export default function RatesPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [uploadStatus, setUploadStatus] = useState<{message: string, type: "success" | "error" | "info" | null}>({message: "", type: null})
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0])
      setUploadStatus({message: "", type: null})
    }
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setSelectedFile(e.dataTransfer.files[0])
      setUploadStatus({message: "", type: null})
    }
  }

  const handleUpload = async () => {
    if (!selectedFile) {
      setUploadStatus({message: "Por favor seleccione un archivo", type: "error"})
      return
    }
    
    try {
      setIsUploading(true)
      setUploadStatus({message: "Subiendo tarifas...", type: "info"})
      
      // Simula la subida del archivo. Aquí se debe implementar la lógica de subida a su API.
      await new Promise((resolve) => setTimeout(resolve, 1000))
      
      setUploadStatus({message: "¡Tarifas subidas exitosamente!", type: "success"})
      setSelectedFile(null)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    } catch (error) {
      setUploadStatus({
        message: `Error al subir las tarifas: ${error instanceof Error ? error.message : 'Desconocido'}`,
        type: "error"
      })
    } finally {
      setIsUploading(false)
    }
  }

  const clearFile = () => {
    setSelectedFile(null)
    setUploadStatus({message: "", type: null})
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans dark:from-gray-900 dark:to-slate-800">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-2 text-gray-800 dark:text-gray-100">Subir Tarifas</h1>
        <p className="mb-6 text-gray-600 dark:text-gray-400">Sube archivos en formato CSV o Excel para actualizar las tarifas</p>
        
        <div className="bg-white rounded-lg shadow-md overflow-hidden dark:bg-gray-800 dark:border dark:border-gray-700">
          <div 
            className={`p-8 border-2 border-dashed rounded-md flex flex-col items-center justify-center cursor-pointer transition-colors ${
              selectedFile 
                ? 'bg-blue-50 border-blue-300 dark:bg-gray-700 dark:border-blue-600' 
                : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50 dark:border-gray-600 dark:hover:border-blue-500 dark:hover:bg-gray-700/50'
            }`}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv, .xlsx, .xls"
              onChange={handleFileChange}
              className="hidden"
            />
            
            {!selectedFile ? (
              <>
                <FiUploadCloud className="w-12 h-12 text-blue-500 mb-4 dark:text-blue-400" />
                <p className="font-medium text-gray-700 mb-1 dark:text-gray-300">Arrastra tu archivo aquí o haz clic para seleccionar</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Formatos soportados: CSV, XLSX, XLS</p>
              </>
            ) : (
              <div className="flex flex-col items-center">
                <FiFile className="w-10 h-10 text-blue-500 mb-3 dark:text-blue-400" />
                <p className="font-medium text-gray-800 mb-1 dark:text-gray-100">{selectedFile.name}</p>
                <p className="text-sm text-gray-500 mb-4 dark:text-gray-300">{(selectedFile.size / 1024).toFixed(1)} KB</p>
                <button 
                  onClick={(e) => {
                    e.stopPropagation()
                    clearFile()
                  }}
                  className="text-sm flex items-center text-red-500 hover:text-red-700 focus:outline-none dark:text-red-400 dark:hover:text-red-300"
                >
                  <FiTrash2 className="mr-1" size={14} />
                  Eliminar
                </button>
              </div>
            )}
          </div>
          
          <div className="p-6 bg-gray-50 border-t dark:bg-gray-700 dark:border-t dark:border-gray-600">
            <div className="flex items-center justify-between">
              <div>
                {uploadStatus.message && (
                  <div className={`flex items-center ${
                    uploadStatus.type === 'success' ? 'text-green-600 dark:text-green-400' : 
                    uploadStatus.type === 'error' ? 'text-red-600 dark:text-red-400' : 
                    uploadStatus.type === 'info' ? 'text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-300'
                  }`}>
                    {uploadStatus.type === 'success' && <FiCheck className="mr-2" />}
                    {uploadStatus.type === 'error' && <FiAlertCircle className="mr-2" />}
                    <p>{uploadStatus.message}</p>
                  </div>
                )}
              </div>
              
              <button
                onClick={handleUpload}
                disabled={!selectedFile || isUploading}
                className={`flex items-center px-5 py-2 rounded-md font-medium transition-colors ${
                  !selectedFile || isUploading 
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed dark:bg-gray-600 dark:text-gray-400' 
                    : 'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500'
                }`}
              >
                {isUploading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Subiendo...
                  </>
                ) : (
                  <>
                    <FiUploadCloud className="mr-2" />
                    Subir Tarifas
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}