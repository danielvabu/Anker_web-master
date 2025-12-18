"use client"

import {useRef, useState} from "react"
import {FiAlertCircle, FiCheck, FiDownload, FiFile, FiTrash2, FiUploadCloud} from "react-icons/fi"
import * as ExcelJS from "exceljs"

// Type for Excel cell values with formula results
interface FormulaResult {
  result: string | number | boolean | Date | null
}

export default function NewDestinationChargesPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [uploadStatus, setUploadStatus] = useState<{message: string, type: "success" | "error" | "info" | null}>({message: "", type: null})
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDownloadTemplate = () => {
    const fileName = "Plantilla_Destination_Charges.xlsx";    
    const link = document.createElement("a");
    link.href = `/${fileName}`;                                
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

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

  const convertCSVToJSON = (file: File): Promise<Record<string, string>[]> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => {
        let text = reader.result as string
        text = text.replace(/^\uFEFF/, '')
        const sampleLine = text.split('\n')[0] || ''
        const delimiter = sampleLine.includes(';') ? ';' : ','
        const lines = text.split(/\r?\n/).filter(line => line.trim() !== '')
        if (lines.length < 2) {
          return reject('El archivo CSV no contiene datos suficientes.')
        }
        const rawHeaders = parseCSVLine(lines[0], delimiter)
        if (lines[0].startsWith(delimiter)) {
          rawHeaders.unshift('');
        }
        const headers = rawHeaders.map((h, i) => h.trim() === '' ? `column${i+1}` : h.trim())
        const result = lines.slice(1).map(line => {
          const values = parseCSVLine(line, delimiter)
          if (line.startsWith(delimiter)) {
            values.unshift('');
          }
          const obj: Record<string, string> = {}
          headers.forEach((header, idx) => {
            obj[header] = idx < values.length ? values[idx] : ''
          })
          return obj
        })
        resolve(result)
      }
      reader.onerror = () => reject('Error leyendo el archivo CSV.')
      reader.readAsText(file)
    })
  }

  const parseCSVLine = (line: string, delimiter: string): string[] => {
    const result: string[] = []
    let current = ''
    let inQuotes = false
    for (let i = 0; i < line.length; i++) {
      const char = line[i]
      if (char === '"' && line[i + 1] === '"' && inQuotes) {
        current += '"'
        i++
      } else if (char === '"') {
        inQuotes = !inQuotes
      } else if (char === delimiter && !inQuotes) {
        result.push(current.trim())
        current = ''
      } else {
        current += char
      }
    }
    result.push(current.trim())
    return result
  }

  const convertExcelToJSON = (file: File): Promise<Array<Record<string, unknown>>> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = async e => {
            try {
                const buffer = e.target?.result as ArrayBuffer
                const workbook = new ExcelJS.Workbook()
                await workbook.xlsx.load(buffer)
                const worksheet = workbook.worksheets[0]
                if (!worksheet) return reject('No se encontraron hojas en el archivo de Excel.')
                
                const json: Array<Record<string, unknown>> = []
                const header: string[] = []
                const headerCounts: Record<string, number> = {}
                
                worksheet.getRow(1).eachCell({ includeEmpty: true }, cell => {
                    const originalHeader = cell.value ? cell.value.toString().trim() : `column${header.length + 1}`
                    if (headerCounts[originalHeader]) {
                        const count = headerCounts[originalHeader]
                        headerCounts[originalHeader] += 1
                        header.push(`${originalHeader}_${count}`)
                    } else {
                        headerCounts[originalHeader] = 1
                        header.push(originalHeader)
                    }
                })
                
                for (let i = 2; i <= worksheet.rowCount; i++) {
                    const row = worksheet.getRow(i)
                    if (!row.hasValues) continue
                    
                    const rowData: Record<string, unknown> = {}
                    let hasData = false
                    
                    row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
                        const headerName = header[colNumber - 1]
                        if (!headerName) return
                        
                        let cellValue: unknown = cell.value
                        
                        // Resolve formula results
                        if (typeof cellValue === 'object' && cellValue !== null && 'result' in cellValue) {
                            cellValue = (cellValue as FormulaResult).result
                        }
                        
                        // Normalize dates
                        if (cellValue instanceof Date) {
                            const d = cellValue
                            const year = d.getFullYear()
                            const month = String(d.getMonth() + 1).padStart(2, '0')
                            const day = String(d.getDate()).padStart(2, '0')
                            cellValue = `${year}-${month}-${day}`
                        }
                        
                        // Coerce unsupported objects to string
                        if (typeof cellValue === 'object' && cellValue !== null) {
                            cellValue = String(cellValue)
                        }
                        
                        if (cellValue === undefined) cellValue = null
                        
                        rowData[headerName] = cellValue
                        if (cellValue !== null && cellValue !== '') hasData = true
                    })
                    
                    if (hasData) json.push(rowData)
                }
                
                resolve(json)
            } catch (err) {
                console.error('Error al procesar Excel:', err)
                reject(`Error al procesar el archivo Excel: ${err instanceof Error ? err.message : 'Desconocido'}`)
            }
        }
        reader.onerror = () => reject("Error leyendo el archivo Excel.")
        reader.readAsArrayBuffer(file)
    })
}

  const convertFileToJSON = (file: File): Promise<Array<Record<string, unknown>>> => {
    const extension = file.name.split(".").pop()?.toLowerCase()
    if (extension === "csv") {
      return convertCSVToJSON(file)
    } else if (extension === "xlsx" || extension === "xls") {
      return convertExcelToJSON(file)
    } else {
      return Promise.reject("Formato de archivo no soportado.")
    }
}
  const mapToDestinationChargeFormat = (rawData: Array<Record<string, unknown>>) => {

    return rawData.map((row) => {

      return {
        item: String(row['ITEM'] || ''),
        currency: String(row['CURRENCY'] || ''),
        rate: row['RATE'] || 0,
        unit: String(row['UNIT'] || ''),
        min: row['MIN'] || 0,
        agentName: String(row['AGENT NAME'] || ''),
        contactName: String(row['CONTACT'] || ''),
        contactEmail: String(row['EMAIL'] || ''),
        contactPhone: String(row['PHONE'] || ''),
        country: String(row['COUNTRY'] || ''),
        portName: String(row['PORT'] || ''),
        clientCountry: String(row['CLIENT COUNTRY'] || ''),
        modality: String(row['MODALITY'] || ''),
        operation: String(row['OPERATION'] || ''),
      };
    });
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setUploadStatus({message: "Por favor seleccione un archivo", type: "error"})
      return
    }

    try {
      setIsUploading(true)
      setUploadStatus({message: "Convirtiendo archivo a JSON...", type: "info"})

      const jsonData = await convertFileToJSON(selectedFile)
      const requiredColumns = [
        'ITEM', 'CURRENCY', 'RATE', 'UNIT', 'MIN', 
        'AGENT NAME', 'CONTACT', 'EMAIL', 'PHONE',
        'COUNTRY', 'PORT', 'CLIENT COUNTRY', 'MODALITY', 'OPERATION'
      ]
      
      if (jsonData.length > 0) {
        const firstRow = jsonData[0] as Record<string, unknown>
        
        const missingColumns = requiredColumns.filter(col => !(col in firstRow))
        
        if (missingColumns.length > 0) {
          console.error("[Frontend] Error: Columnas faltantes:", missingColumns);
          setUploadStatus({
            message: `Faltan las siguientes columnas: ${missingColumns.join(', ')}`,
            type: "error"
          })
          setIsUploading(false)
          return
        }
      }

      // Mapear los datos al formato correcto
      const mappedData = mapToDestinationChargeFormat(jsonData);

      setUploadStatus({message: "Enviando JSON...", type: "info"})

      const response = await fetch('/api/destination', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(mappedData)
      });


      if (response.ok) {
        const result = await response.json();

        if (result.success) {
          setUploadStatus({message: "¡Destination Charges enviados exitosamente!", type: "success"})
        } else if (result.error) {
          console.error("[Frontend] Error del servidor:", result.error);
          setUploadStatus({message: `Error: ${result.error}`, type: "error"})
        } else {
          console.error("[Frontend] Respuesta inesperada del servidor:", result);
          setUploadStatus({message: "La respuesta del servidor no tiene el formato esperado", type: "error"})
        }
      } else {
        const errorBody = await response.text();
        console.error("[Frontend] Error HTTP:", {
          status: response.status,
          statusText: response.statusText,
          body: errorBody
        });
        setUploadStatus({message: `Error del servidor: ${response.status}. ${errorBody || ''}`, type: "error"})
      }
    } catch (error) {
      console.error("[Frontend] Error en handleUpload:", error);
      console.error("[Frontend] Stack trace:", error instanceof Error ? error.stack : 'No stack available');
      setUploadStatus({
        message: `Error: ${error instanceof Error ? error.message : "desconocido"}`,
        type: "error"
      })
    } finally {
      setIsUploading(false)
    }
  }

  const clearFile = () => {
    setSelectedFile(null);
    setUploadStatus({message: "", type: null});
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-slate-800 font-sans">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-2 text-gray-800 dark:text-gray-100">Subir Destination Charges</h1>
        <p className="mb-6 text-gray-600 dark:text-gray-400">Sube archivos en formato CSV o Excel para registrar nuevos Destination Charges.</p>
          <div className="mb-6">
            <p className="mb-2 text-sm text-red-600 dark:text-red-400">
              ⚠️ Antes de subir, verifique:
            </p>
            <ul className="list-disc pl-5 mt-1 text-sm text-red-600 dark:text-red-400">
              <li>USE LA PLANTILLA OFICIAL.</li>
              <li>Formato de fecha DD/MM/YYYY.</li>
              <li>No modifique los títulos.</li>
            </ul>
           <div className="my-3"></div>
            <button
              onClick={handleDownloadTemplate}
              className="flex items-center px-4 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 border border-blue-600 dark:border-blue-400 rounded-md hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors"
            >
              <FiDownload className="mr-2" />
              Descargar Plantilla Excel
            </button>
          </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden dark:border dark:border-gray-700">
          <div
            className={`p-8 border-2 border-dashed rounded-md flex flex-col items-center justify-center cursor-pointer transition-colors ${
              selectedFile
                ? "bg-blue-50 border-blue-300 dark:bg-gray-700 dark:border-blue-600"
                : "border-gray-300 hover:border-blue-400 hover:bg-gray-50 dark:border-gray-600 dark:hover:border-blue-500 dark:hover:bg-gray-700/50"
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
                <FiUploadCloud className="w-12 h-12 text-blue-500 dark:text-blue-400 mb-4" />
                <p className="font-medium text-gray-700 dark:text-gray-300 mb-1">Arrastra tu archivo aquí o haz clic para seleccionar</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Formatos soportados: CSV, XLSX, XLS</p>
              </>
            ) : (
              <div className="flex flex-col items-center">
                <FiFile className="w-10 h-10 text-blue-500 dark:text-blue-400 mb-3" />
                <p className="font-medium text-gray-800 dark:text-gray-100 mb-1">{selectedFile.name}</p>
                <p className="text-sm text-gray-500 dark:text-gray-300 mb-4">{(selectedFile.size / 1024).toFixed(1)} KB</p>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    clearFile()
                  }}
                  className="text-sm flex items-center text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 focus:outline-none"
                >
                  <FiTrash2 className="mr-1" size={14} />
                  Eliminar
                </button>
              </div>
            )}
          </div>

          <div className="p-6 bg-gray-50 border-t border-gray-200 dark:bg-gray-700 dark:border-t dark:border-gray-600">
            <div className="flex items-center justify-between">
              <div>
                {uploadStatus.message && (
                  <div className={`flex items-center ${
                    uploadStatus.type === "success"
                      ? "text-green-600 dark:text-green-400"
                      : uploadStatus.type === "error"
                      ? "text-red-600 dark:text-red-400"
                      : uploadStatus.type === "info"
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-gray-700 dark:text-gray-300"
                  }`}>
                    {uploadStatus.type === "success" && <FiCheck className="mr-2" />}
                    {uploadStatus.type === "error" && <FiAlertCircle className="mr-2" />}
                    <p>{uploadStatus.message}</p>
                  </div>
                )}
              </div>

              <button
                onClick={handleUpload}
                disabled={!selectedFile || isUploading}
                className={`flex items-center px-5 py-2 rounded-md font-medium transition-colors ${
                  !selectedFile || isUploading
                    ? "bg-gray-300 text-gray-500 dark:bg-gray-600 dark:text-gray-400 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
                }`}
              >
                {isUploading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Enviando...
                  </>
                ) : (
                  <>
                    <FiUploadCloud className="mr-2" />
                    Enviar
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
