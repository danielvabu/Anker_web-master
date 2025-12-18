"use client"

import { useState, useRef } from "react"
import { FiUploadCloud, FiFile, FiCheck, FiAlertCircle, FiTrash2, FiDownload } from "react-icons/fi"
import * as ExcelJS from "exceljs"
import { cn } from "@/lib/utils"

// Types for Excel processing (avoid explicit any)
type ExcelCellPrimitive = string | number | boolean | null
interface FormulaResultLike { result: string | number | boolean | Date | null }
const hasFormulaResult = (v: unknown): v is FormulaResultLike => typeof v === 'object' && v !== null && 'result' in v

// Type guard for server error shape
interface ServerError { error: string }
const isServerError = (v: unknown): v is ServerError => {
  if (typeof v === 'object' && v !== null && 'error' in v) {
    const err = (v as { error?: unknown }).error
    return typeof err === 'string'
  }
  return false
}

export default function PricingPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [uploadStatus, setUploadStatus] = useState<{ message: string; type: "success" | "error" | "info" | null }>({ message: "", type: null })
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDownloadTemplate = () => {
    const fileName = "Plantilla_Itinerarios_Anker.xlsx"
    const link = document.createElement("a")
    link.href = `/${fileName}`
    link.setAttribute("download", fileName)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0])
      setUploadStatus({ message: "", type: null })
    }
  }
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation() }
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault(); e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setSelectedFile(e.dataTransfer.files[0]); setUploadStatus({ message: "", type: null })
    }
  }

  const parseCSVLine = (line: string, delimiter: string): string[] => {
    const result: string[] = []; let current = ''; let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"' && line[i + 1] === '"' && inQuotes) { current += '"'; i++; }
      else if (char === '"') { inQuotes = !inQuotes }
      else if (char === delimiter && !inQuotes) { result.push(current.trim()); current = '' }
      else { current += char }
    }
    result.push(current.trim()); return result
  }

  const convertCSVToJSON = (file: File): Promise<Record<string, string>[]> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      let text = reader.result as string
      text = text.replace(/^\uFEFF/, '')
      const sampleLine = text.split('\n')[0] || ''
      const delimiter = sampleLine.includes(';') ? ';' : ','
      const lines = text.split(/\r?\n/).filter(l => l.trim() !== '')
      if (lines.length < 2) return reject('El archivo CSV no contiene datos suficientes.')
      const rawHeaders = parseCSVLine(lines[0], delimiter)
      if (lines[0].startsWith(delimiter)) rawHeaders.unshift('')
      const headers = rawHeaders.map((h, i) => h.trim() === '' ? `column${i + 1}` : h.trim())
      const result = lines.slice(1).map(line => {
        const values = parseCSVLine(line, delimiter)
        if (line.startsWith(delimiter)) values.unshift('')
        const obj: Record<string, string> = {}
        headers.forEach((header, idx) => { obj[header] = idx < values.length ? values[idx] : '' })
        return obj
      })
      console.log('JSON generado desde CSV:', result); resolve(result)
    }
    reader.onerror = () => reject('Error leyendo el archivo CSV.')
    reader.readAsText(file)
  })

  const convertExcelToJSON = (file: File): Promise<Array<Record<string, ExcelCellPrimitive>>> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async e => {
      try {
        const buffer = e.target?.result as ArrayBuffer
        const workbook = new ExcelJS.Workbook(); await workbook.xlsx.load(buffer)
        const worksheet = workbook.worksheets[0]; if (!worksheet) return reject('No se encontraron hojas en el archivo de Excel.')
        const json: Array<Record<string, ExcelCellPrimitive>> = []; const header: string[] = []; const headerCounts: Record<string, number> = {}
        worksheet.getRow(1).eachCell({ includeEmpty: true }, cell => {
          const originalHeader = cell.value ? cell.value.toString().trim() : `column${header.length + 1}`
          if (headerCounts[originalHeader]) { const count = headerCounts[originalHeader]; headerCounts[originalHeader] += 1; header.push(`${originalHeader}_${count}`) }
          else { headerCounts[originalHeader] = 1; header.push(originalHeader) }
        })
        for (let i = 2; i <= worksheet.rowCount; i++) {
          const row = worksheet.getRow(i); if (!row.hasValues) continue
          const rowData: Record<string, ExcelCellPrimitive> = {}; let hasData = false
          row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
            const headerName = header[colNumber - 1]; if (!headerName) return
            let cellValue: unknown = cell.value
            // Resolve formula results
            if (hasFormulaResult(cellValue)) cellValue = cellValue.result
            // Normalize dates to YYYY-MM-DD
            if (cellValue instanceof Date) {
              const d = cellValue; const year = d.getUTCFullYear(); const month = String(d.getUTCMonth() + 1).padStart(2, '0'); const day = String(d.getUTCDate()).padStart(2, '0'); cellValue = `${year}-${month}-${day}`
            }
            // Coerce unsupported objects to string (fallback)
            if (typeof cellValue === 'object' && cellValue !== null) cellValue = String(cellValue)
            if (cellValue === undefined) cellValue = null
            if (typeof cellValue === 'string' || typeof cellValue === 'number' || typeof cellValue === 'boolean' || cellValue === null) {
              rowData[headerName] = cellValue
              if (cellValue !== null && cellValue !== '') hasData = true
            }
          })
          if (hasData) json.push(rowData)
        }
        console.log('JSON generado desde Excel:', json); resolve(json)
      } catch (err) { console.error('Error al procesar Excel:', err); reject(`Error al procesar el archivo Excel: ${err instanceof Error ? err.message : 'Desconocido'}`) }
    }
    reader.onerror = () => reject('Error leyendo el archivo Excel.')
    reader.readAsArrayBuffer(file)
  })

  const convertFileToJSON = (file: File) => {
    const ext = file.name.split('.').pop()?.toLowerCase()
    if (ext === 'csv') return convertCSVToJSON(file)
    if (ext === 'xlsx' || ext === 'xls') return convertExcelToJSON(file)
    return Promise.reject('Formato de archivo no soportado.')
  }

  const handleUpload = async () => {
    if (!selectedFile) { setUploadStatus({ message: 'Por favor seleccione un archivo', type: 'error' }); return }
    try {
      setIsUploading(true); setUploadStatus({ message: 'Convirtiendo archivo a JSON...', type: 'info' })
      const jsonData = await convertFileToJSON(selectedFile)
      console.log('JSON enviado al servidor:', JSON.stringify(jsonData, null, 2))
      setUploadStatus({ message: 'Enviando JSON...', type: 'info' })
      const response = await fetch('/api/itineraries/new', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(jsonData) })
      if (response.ok) {
        const result: unknown = await response.json()
        if (Array.isArray(result) && result.length === (jsonData as unknown[]).length) {
          setUploadStatus({ message: '¡JSON enviado exitosamente!', type: 'success' })
        } else if (isServerError(result)) {
          setUploadStatus({ message: `Error: ${result.error}`, type: 'error' })
        } else {
          setUploadStatus({ message: 'La respuesta del servidor no tiene el formato esperado', type: 'error' })
        }
      } else {
        const errorBody = await response.text(); setUploadStatus({ message: `Error del servidor: ${response.status}. ${errorBody || ''}`, type: 'error' })
      }
    } catch (err) {
      setUploadStatus({ message: `Error: ${err instanceof Error ? err.message : 'desconocido'}`, type: 'error' })
    } finally { setIsUploading(false) }
  }

  const clearFile = () => {
  setSelectedFile(null); setUploadStatus({ message: '', type: null }); if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <div className="p-6 bg-background">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-2 text-foreground">Subir Nuevos Itinerarios</h1>
        <p className="mb-6 text-muted-foreground text-sm md:text-base">Sube archivos en formato CSV o Excel para convertirlos a JSON y enviarlos</p>
        <div className="mb-6">
          <p className="mb-2 text-xs font-medium text-destructive">⚠️ Antes de subir, verifique:</p>
          <ul className="list-disc pl-5 mt-1 text-xs md:text-sm text-destructive space-y-0.5">
            <li>USE LA PLANTILLA OFICIAL.</li>
            <li>Formato de fecha DD/MM/YYYY.</li>
            <li>No modifique los títulos.</li>
          </ul>
          <div className="my-3" />
          <button onClick={handleDownloadTemplate} className="flex items-center px-4 py-2 text-xs md:text-sm font-medium rounded-md border border-primary text-primary hover:bg-primary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors">
            <FiDownload className="mr-2" /> Descargar Plantilla Excel
          </button>
        </div>
        <div className="bg-card rounded-xl shadow-sm overflow-hidden border border-border/60">
          <div
            className={cn(
              'p-8 border-2 border-dashed rounded-md flex flex-col items-center justify-center cursor-pointer transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
              selectedFile ? 'bg-primary/5 border-primary' : 'border-border/60 hover:border-primary/60 hover:bg-accent/40'
            )}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <input ref={fileInputRef} type="file" accept=".csv, .xlsx, .xls" onChange={handleFileChange} className="hidden" />
            {!selectedFile ? (
              <>
                <FiUploadCloud className="w-12 h-12 text-primary mb-4" />
                <p className="font-medium text-foreground/90 mb-1 text-sm md:text-base">Arrastra tu archivo aquí o haz clic para seleccionar</p>
                <p className="text-xs md:text-sm text-muted-foreground">Formatos soportados: CSV, XLSX, XLS</p>
              </>
            ) : (
              <div className="flex flex-col items-center">
                <FiFile className="w-10 h-10 text-primary mb-3" />
                <p className="font-medium text-foreground mb-1 text-sm md:text-base break-all max-w-full">{selectedFile.name}</p>
                <p className="text-xs md:text-sm text-muted-foreground mb-4">{(selectedFile.size / 1024).toFixed(1)} KB</p>
                <button onClick={e => { e.stopPropagation(); clearFile() }} className="text-xs md:text-sm flex items-center text-destructive hover:underline focus:outline-none">
                  <FiTrash2 className="mr-1" size={14} /> Eliminar
                </button>
              </div>
            )}
          </div>
          <div className="p-6 bg-muted/40 border-t border-border/60">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="min-h-[20px]">
                {uploadStatus.message && (
                  <div className={cn(
                    'flex items-center text-xs md:text-sm',
                    uploadStatus.type === 'success' && 'text-green-600 dark:text-green-400',
                    uploadStatus.type === 'error' && 'text-destructive',
                    uploadStatus.type === 'info' && 'text-primary',
                    !uploadStatus.type && 'text-muted-foreground'
                  )}>
                    {uploadStatus.type === 'success' && <FiCheck className="mr-2" />}
                    {uploadStatus.type === 'error' && <FiAlertCircle className="mr-2" />}
                    <p>{uploadStatus.message}</p>
                  </div>
                )}
              </div>
              <button
                onClick={handleUpload}
                disabled={!selectedFile || isUploading}
                className={cn(
                  'flex items-center justify-center px-5 py-2 rounded-md font-medium text-xs md:text-sm transition-all border focus:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 disabled:cursor-not-allowed',
                  !selectedFile || isUploading ? 'bg-muted text-muted-foreground border-border' : 'bg-primary text-primary-foreground hover:bg-primary/90 border-primary'
                )}
              >
                {isUploading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-primary-foreground" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    Enviando...
                  </>
                ) : (
                  <>
                    <FiUploadCloud className="mr-2" /> Enviar
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
