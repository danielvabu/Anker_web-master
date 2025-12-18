"use client"

import { useState, useRef } from "react"
import { FiUploadCloud, FiFile, FiCheck, FiAlertCircle, FiTrash2, FiDownload } from "react-icons/fi"
import * as ExcelJS from "exceljs"
import { TransshipmentRate } from "@/app/actions/transshipment"

// Type for Excel cell values with formula results
interface FormulaResult {
  result: string | number | boolean | Date | null
}

export default function NewTransshipmentPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [uploadStatus, setUploadStatus] = useState<{message: string, type: "success" | "error" | "info" | null}>({message: "", type: null})
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDownloadTemplate = () => {
      const fileName = "Plantilla_TRANSSHIPMENT_TARIFF_RATES.xlsx";
      const link = document.createElement("a");
      link.href = `/${fileName}`;    // Apunta al archivo en public/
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

  const convertCSVToJSON = (file: File): Promise<Record<string, unknown>[]> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => {
        try {
          let text = reader.result as string
          text = text.replace(/^\uFEFF/, '')
          const sampleLine = text.split('\n')[0] || ''
          const delimiter = sampleLine.includes('\t') ? '\t' : sampleLine.includes(';') ? ';' : ','
          const lines = text.split(/\r?\n/).filter(line => line.trim() !== '')
          
          if (lines.length < 2) {
            return reject('El archivo CSV no contiene datos suficientes.')
          }
          
          const rawHeaders = parseCSVLine(lines[0], delimiter)
          const headers = rawHeaders.map((h, i) => h.trim() === '' ? `column${i+1}` : h.trim())
          

          const result = lines.slice(1).map((line) => {
            const values = parseCSVLine(line, delimiter)
            const obj: Record<string, unknown> = {}
            headers.forEach((header, idx) => {
              obj[header] = idx < values.length ? values[idx] : ''
            })
            
            return obj
          })
          
          resolve(result)
        } catch (error) {
          console.error("[CSV Parser] Error:", error);
          reject("Error procesando el archivo CSV.");
        }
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
                
                const jsonRaw: Array<Record<string, unknown>> = []
                const header: string[] = []
                
                // Get headers from first row
                worksheet.getRow(1).eachCell({ includeEmpty: true }, cell => {
                    const headerValue = cell.value ? cell.value.toString().trim() : `column${header.length + 1}`
                    header.push(headerValue)
                })
                
                // Process data rows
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
                        
                        // Handle dates
                        if (cellValue instanceof Date) {
                            cellValue = cellValue
                        }
                        
                        // Coerce unsupported objects to string
                        if (typeof cellValue === 'object' && cellValue !== null && !(cellValue instanceof Date)) {
                            cellValue = String(cellValue)
                        }
                        
                        if (cellValue === undefined) cellValue = null
                        
                        rowData[headerName] = cellValue
                        if (cellValue !== null && cellValue !== '') hasData = true
                    })
                    
                    if (hasData) jsonRaw.push(rowData)
                }

                const processedJson = jsonRaw.map((row) => {

                    const newItem: Record<string, unknown> = {};

                    // Mapear columnas del Excel a nuestros campos
                    newItem['country'] = row['COUNTRY'] || "No Especificado";
                    newItem['pod'] = row['POD'] || "No Especificado";
                    
                    // Mapear frequency
                    const freq = String(row['FREQUENCY'] || "").toUpperCase();
                    if (['DAILY', 'WEEKLY', 'FORTNIGHTLY', 'MONTHLY', 'STANDBY'].includes(freq)) {
                        newItem['frequency'] = freq;
                    } else {
                        newItem['frequency'] = "WEEKLY"; // Default
                    }
                    
                    newItem['route'] = row['ROUTE'] || "No Especificado";
                    newItem['transitTime'] = row['T.T.'] || row['T.T'] || "N/A";
                    
                    // Mapear mode
                    const mode = String(row['MODE'] || "").toUpperCase();
                    newItem['mode'] = (mode === 'LTL' || mode === 'LCL') ? mode : "LCL"; // Default to LCL
                    
                    // Mapear tarifas numéricas
                    const rate0_10 = parseFloat(String(row['0-10 w/m'] || '0').replace(/,/g, '.'));
                    newItem['rate_0_10'] = isNaN(rate0_10) ? 0 : rate0_10;

                    const ratePlus10 = parseFloat(String(row['+10w/m'] || '0').replace(/,/g, '.'));
                    newItem['rate_plus_10'] = isNaN(ratePlus10) ? 0 : ratePlus10;
                    
                    const minimum = parseFloat(String(row['MINIMUM'] || '0').replace(/,/g, '.'));
                    newItem['minimum'] = isNaN(minimum) ? 0 : minimum;

                    // Mapear collect
                    const collect = String(row['COLLECT'] || "").toUpperCase();
                    newItem['collect'] = (collect === 'YES' || collect === 'NO') ? collect : "YES"; // Default to YES
                    
                    newItem['remarks'] = row['REMARKS'] || "";
                    newItem['notes'] = row['NOTES'] || "";
                    
                    newItem['id'] = `temp-excel-${Date.now()}-${Math.random()}`;

                    return newItem;
                });
                
                resolve(processedJson);
            } catch (error) {
                console.error("[Excel Parser] Error processing Excel file:", error);
                console.error("[Excel Parser] Error stack:", error instanceof Error ? error.stack : 'No stack available');
                reject("Error procesando el archivo Excel. Verifique el formato y contenido.");
            }
        }
        reader.onerror = (error) => {
            console.error("[Excel Parser] FileReader error:", error);
            reject("Error leyendo el archivo Excel.")
        }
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

  const handleUpload = async () => {
    if (!selectedFile) {
      setUploadStatus({message: "Por favor seleccione un archivo", type: "error"})
      return
    }

    setIsUploading(true)
    setUploadStatus({message: "Procesando archivo...", type: "info"})

    try {
      const jsonData = await convertFileToJSON(selectedFile) as unknown as TransshipmentRate[]
      
      if (!jsonData || jsonData.length === 0) {
        setUploadStatus({message: "No se encontraron datos válidos en el archivo o el archivo está vacío.", type: "error"})
        setIsUploading(false)
        return;
      }

      setUploadStatus({message: `Enviando ${jsonData.length} registros...`, type: "info"})


      // Usar Server Action directamente
        const result = await fetch('/api/trans-shipment', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(jsonData),
        }).then(res => res.json());


      if (result.success) {
        setUploadStatus({message: result.message || "¡Tarifas de transshipment enviadas exitosamente!", type: "success"})
      } else {
        setUploadStatus({message: `Error: ${result.message || 'Ocurrió un error desconocido.'}`, type: "error"})
        console.error("[Frontend] Error detallado:", result.error);
      }

    } catch (error) {
      console.error("[Frontend] Upload error:", error)
      console.error("[Frontend] Error stack:", error instanceof Error ? error.stack : 'No stack available');
      setUploadStatus({
        message: `Error durante la carga: ${error instanceof Error ? error.message : "desconocido"}`,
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
        <h1 className="text-3xl font-bold mb-2 text-gray-800 dark:text-gray-100">Subir Nuevos TransShipments</h1>
        <p className="mb-6 text-gray-600 dark:text-gray-400">Sube archivos en formato CSV o Excel para registrar nuevas tarifas de transshipment.</p>
          <div className="mb-6">
            <p className="mb-2 text-sm text-red-600 dark:text-red-400">
              ⚠️ Antes de subir, verifique:
            </p>
            <ul className="list-disc pl-5 mt-1 text-sm text-red-600 dark:text-red-400">
              <li>USE LA PLANTILLA OFICIAL con columnas: COUNTRY, POD, FREQUENCY, ROUTE, T.T., MODE, 0-10 w/m, +10w/m, MINIMUM, COLLECT, REMARKS, NOTES</li>
              <li>Frequencies válidas: DAILY, WEEKLY, FORTNIGHTLY, MONTHLY, STANDBY</li>
              <li>Modes válidos: LTL, LCL</li>
              <li>Collect válidos: YES, NO</li>
              <li>No modifique los títulos de las columnas.</li>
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
