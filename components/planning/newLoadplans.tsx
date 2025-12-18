"use client"

import { useState, useRef } from "react"
import { FiUploadCloud, FiFile, FiCheck, FiAlertCircle, FiTrash2, FiDownload } from "react-icons/fi"
import * as ExcelJS from "exceljs"
import { LoadPlanItem } from "@/app/actions/loadplan"

// Type for Excel cell values with formula results
interface FormulaResult {
  result: string | number | boolean | Date | null
}

export default function NewLoadPlansPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [uploadStatus, setUploadStatus] = useState<{message: string, type: "success" | "error" | "info" | null}>({message: "", type: null})
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDownloadTemplate = () => {
    const fileName = "Plantilla_LOAD_PLAN.xlsx";    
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

  const convertCSVToJSON = (file: File): Promise<Record<string, unknown>[]> => {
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

        // FILTRAR ANTES DE PROCESAR - Solo las filas "Saliente"
        const direccionIndex = headers.findIndex(h => h === 'Dirección' || h === 'Direccion');
        
        if (direccionIndex === -1) {
          console.warn("[CSV Parser] No se encontró columna 'Dirección' - procesando todas las filas");
        }

        const salienteLines = lines.slice(1).filter(line => {
          if (direccionIndex === -1) return true; // Si no hay columna Dirección, procesar todo
          
          const values = parseCSVLine(line, delimiter)
          if (line.startsWith(delimiter)) {
            values.unshift('');
          }
          const direccion = values[direccionIndex] || "";
          return direccion.toString().toLowerCase().trim() === "saliente";
        });

        const processedCsvJson = salienteLines.map((line) => {
          const values = parseCSVLine(line, delimiter)
          if (line.startsWith(delimiter)) {
            values.unshift('');
          }
          const obj: Record<string, string> = {}
          headers.forEach((header, idx) => {
            obj[header] = idx < values.length ? values[idx] : ''
          })

          const newItem: Record<string, unknown> = {};
          
          newItem['status'] = obj['Estado'] || "Desconocido";
          newItem['type'] = obj['Tipo'] || "No Especificado";
          newItem['reference'] = obj['Nombre'] || obj['Padre:Nombre'] || obj['No. Reservación'] || "N/A";
          newItem['description'] = obj['Nombre'] || "Sin descripción";
          newItem['destination'] = obj['Lugar de entrega'] || "No Especificado";
          newItem['originPort'] = obj['Puerto de Origen'] || "No Especificado";
          
          const pieces = parseFloat(String(obj['Piezas']).replace(/,/g, '.'));
          newItem['pieces'] = isNaN(pieces) ? 0 : pieces;

          const weight = parseFloat(String(obj['Peso (kg)']).replace(/,/g, '.'));
          newItem['weight'] = isNaN(weight) ? 0 : weight;
          
          const volume = parseFloat(String(obj['Volumen (m³)']).replace(/,/g, '.'));
          newItem['volume'] = isNaN(volume) ? 0 : volume;

          newItem['departureDate'] = obj['Fecha de Partida'] || "N/A";
          newItem['arrivalDate'] = obj['Fecha de Arribo'] || "N/A";          newItem['container'] = obj['Número de Contenedor'] || "N/A";
          newItem['id'] = obj['No. Reservación'] || `temp-csv-${Date.now()}-${Math.random()}`;
          newItem['internalId'] = obj['id'] || '';
          
          return newItem;
        });

        resolve(processedCsvJson)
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

                // FILTRAR ANTES DE PROCESAR - Solo las filas "Saliente"
                const filteredData = jsonRaw.filter((row) => {
                  const direccion = row['Dirección'] || row['Direccion'] || "";
                  const isSaliente = direccion.toString().toLowerCase().trim() === "saliente";
                  return isSaliente;
                });

                const processedJson = filteredData.map((row) => {

                    const newItem: Record<string, unknown> = {};

                    newItem['status'] = (() => {
                      const estado = typeof row['Estado'] === 'string' ? row['Estado'].toLowerCase().trim() : '';
                      switch (estado) {
                        case 'en tránsito':
                          return "In Transit";
                        case 'recibido':
                          return "Received";
                        case 'cargado':
                          return "Loaded";
                        case 'entregado':
                          return "Delivered";
                        case 'esperando instrucciones':
                          return "Awaiting Instructions";
                        default:
                          return "Not Specified";
                      }
                    })();
                    newItem['type'] = (() => {
                      const tipo = typeof row['Tipo'] === "string" ? row['Tipo'].toString().toLowerCase().trim() : '';
                      switch (tipo) {
                        case "marítimo":
                          return "Maritime";
                        case "terrestre":
                          return "Land";
                        case "aéreo":
                          return "Air";
                        default:
                          return "Not Specified";
                      }
                    })();
                    newItem['reference'] = row['Nombre'] || row['Padre:Nombre'] || row['No. Reservación'] || "N/A";
                    newItem['description'] = row['Nombre'] || "Sin descripción"; 
                    newItem['destination'] = row['Lugar de entrega'] || "No Especificado";
                    newItem['originPort'] = row['Puerto de Origen'] || "No Especificado";
                    
                    const pieces = parseFloat(String(row['Piezas']).replace(/,/g, '.'));
                    newItem['pieces'] = isNaN(pieces) ? 0 : pieces;

                    const weight = parseFloat(String(row['Peso (kg)']).replace(/,/g, '.'));
                    newItem['weight'] = isNaN(weight) ? 0 : weight;
                    
                    const volume = parseFloat(String(row['Volumen (m³)']).replace(/,/g, '.'));
                    newItem['volume'] = isNaN(volume) ? 0 : volume;

                    if (row['Fecha de Partida'] instanceof Date) {
                        const date = row['Fecha de Partida'] as Date;
                        const year = date.getFullYear();
                        const month = String(date.getMonth() + 1).padStart(2, '0');
                        const day = String(date.getDate()).padStart(2, '0');
                        newItem['departureDate'] = `${day}/${month}/${year}`;
                    } else if (typeof row['Fecha de Partida'] === 'string') {
                        newItem['departureDate'] = row['Fecha de Partida'];
                    } else {
                        newItem['departureDate'] = "N/A";
                    }

                    if (row['Fecha de Arribo'] instanceof Date) {
                        const date = row['Fecha de Arribo'] as Date;
                        const year = date.getFullYear();
                        const month = String(date.getMonth() + 1).padStart(2, '0');
                        const day = String(date.getDate()).padStart(2, '0');
                        newItem['arrivalDate'] = `${day}/${month}/${year}`;
                    } else if (typeof row['Fecha de Arribo'] === 'string') {
                        newItem['arrivalDate'] = row['Fecha de Arribo'];
                    } else {
                        newItem['arrivalDate'] = "N/A";
                    }                    newItem['container'] = row['Número de Contenedor'] || "N/A";
                    newItem['id'] = row['No. Reservación'] || `temp-excel-${Date.now()}-${Math.random()}`;
                    newItem['internalId'] = row['id'] || '';

                    return newItem;
                });
                
                resolve(processedJson);
            } catch (error) {
                console.error("[Excel Parser] Error processing Excel file:", error);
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
      return Promise.reject("Formato de archivo no soportado. Use CSV, XLSX o XLS.")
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
      const jsonData = await convertFileToJSON(selectedFile) as unknown as LoadPlanItem[]
      
      if (!jsonData || jsonData.length === 0) {
        setUploadStatus({message: "No se encontraron registros con Dirección = 'Saliente' en el archivo.", type: "error"})
        setIsUploading(false)
        return;
      }

      setUploadStatus({message: `Enviando ${jsonData.length} registros filtrados (solo Salientes)...`, type: "info"})

      const result = await fetch('/api/loadPlans', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(jsonData),
      }).then(res => res.json());



      if (result.success) {
        setUploadStatus({message: result.message || "¡Planes de carga enviados exitosamente!", type: "success"})
      } else {
        setUploadStatus({message: `Error: ${result.message || 'Ocurrió un error desconocido.'}`, type: "error"})
        console.error("[Frontend] Error detallado:", result.error);
      }

    } catch (error) {
      console.error("[Frontend] Upload error:", error)
      setUploadStatus({
        message: `Error durante la carga: ${error instanceof Error ? error.message : "desconocido"}`,
        type: "error"
      })
    } finally {
      setIsUploading(false)
    }
  }

  const mapJsonToOriginalFields = (item: Record<string, unknown>): Record<string, unknown> => {

    const estado = (() => {
      switch ((item.status ?? "").toString()) {
        case "In Transit":
          return "En tránsito";
        case "Received":
          return "Recibido";
        case "Loaded":
          return "Cargado";
        case "Delivered":
          return "Entregado";
        case "Awaiting Instructions":
          return "Esperando instrucciones";
        default:
          return "No especificado";
      }
    })();

    const tipo = (() => {
      switch ((item.type ?? "").toString()) {
        case "Maritime":
          return "Marítimo";
        case "Land":
          return "Terrestre";
        case "Air":
          return "Aéreo";
        default:
          return "No especificado";
      }
    })();

    return {
      id: item.id ?? "",
      "Estado": estado,
      "Dirección": "Saliente",
      "Tipo": tipo,
      "Fecha de Creación en el Sistema": "",
      "Padre:Nombre": "",
      "CASO IMPORTACION - TS": "",
      "Guía Padre": "",
      "Nombre": item.reference ?? "",
      "No. Reservación": "",
      "EMISION": "",
      "Modos de Transporte": "",
      "Piezas": item.pieces ?? "",
      "Peso (kg)": item.weight ?? "",
      "Volumen (m³)": item.volume ?? "",
      "Nombre Expedidor": "",
      "Nombre Consignatario": "",
      "Entidad a Notificar": "",
      "País de Origen": "",
      "Puerto de Origen": item.originPort ?? "",
      "País de Destino": "",
      "Puerto de Destino": "",
      "Lugar de entrega": item.destination ?? "",
      "Agente de Carga": "",
      "Agente de Destino": "",
      "Nombre Transportista": "",
      "Número de Contenedor": item.container ?? "",
      "Fecha de Partida": item.departureDate ?? "",
      "Fecha de Arribo": item.arrivalDate ?? "",
      "BODEGA - ALMACEN": "",
      "FECHA DISPONINILIDAD NAVIERA": "",
      "FECHA TRASLADO A BODEGA": "",
      "FECHA DISPONIBILIDAD BODEGA": "",
      "BOOKING DE EXPORTACION": "",
      "PAYMENT DATE": "",
      "Realizado Por": "",
      "Disposición": "",
      "Hijos": "",
      "FECHA CIERRE OPERACION": "",
      "TIPO DE OPERACION": "",
      "COLOADER": "",
      "SERVICIOS ADICIONALES": "",
      "PROVEEDOR TRANSPORTE TERRESTRE": "",
      "PROVEEDOR ADUANA": "",
      "Vuelo / Viaje": "",
      "Viaje": ""
    };
  };

    const handleDownloadExcel = async () => {
        try {
            const response = await fetch('/api/loadPlans');
            if (!response.ok) throw new Error(`Error al descargar los planes de carga: ${response.statusText}`);
            const data = await response.json();

            if (!Array.isArray(data.data) || data.data.length === 0) throw new Error("No hay datos para descargar.");

            const originalData = data.data.map(mapJsonToOriginalFields);

            // Crea la hoja de Excel usando ExcelJS
            const workbook = new ExcelJS.Workbook();
            const worksheet = workbook.addWorksheet("Planes de Carga");

            // Add headers
            const headers = Object.keys(originalData[0]);
            worksheet.addRow(headers);

            // Add data rows
            originalData.forEach((row: Record<string, unknown>) => {
                const values = headers.map(header => row[header]);
                worksheet.addRow(values);
            });

            // Genera el archivo Excel
            const buffer = await workbook.xlsx.writeBuffer();
            const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });

            // Descarga el archivo
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `LoadPlans_${new Date().toISOString().split('T')[0]}.xlsx`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Error al descargar los planes de carga:", error);
        }
    };
  // const handleDownload = async () => {
  //   try {
  //     const response = await fetch('/api/loadPlans');
  //     if (!response.ok) throw new Error(`Error al descargar los planes de carga: ${response.statusText}`);
  //     const data = await response.json();
  //       console.log("[Frontend] Datos descargados:", data.data[0]);
  //
  //     if (!Array.isArray(data.data) || data.data.length === 0) throw new Error("No hay datos para descargar.");
  //
  //     // Aplica el mapeo inverso
  //     const originalData = data.data.map(mapJsonToOriginalFields);
  //
  //     const fields = [
  //       "id","Estado","Dirección","Tipo","Fecha de Creación en el Sistema","Padre:Nombre","CASO IMPORTACION - TS","Guía Padre","Nombre","No. Reservación","EMISION","Modos de Transporte","Piezas","Peso (kg)","Volumen (m³)","Nombre Expedidor","Nombre Consignatario","Entidad a Notificar","País de Origen","Puerto de Origen","País de Destino","Puerto de Destino","Lugar de entrega","Agente de Carga","Agente de Destino","Nombre Transportista","Número de Contenedor","Fecha de Partida","Fecha de Arribo","BODEGA - ALMACEN","FECHA DISPONINILIDAD NAVIERA","FECHA TRASLADO A BODEGA","FECHA DISPONIBILIDAD BODEGA","BOOKING DE EXPORTACION","PAYMENT DATE","Realizado Por","Disposición","Hijos","FECHA CIERRE OPERACION","TIPO DE OPERACION","COLOADER","SERVICIOS ADICIONALES","PROVEEDOR TRANSPORTE TERRESTRE","PROVEEDOR ADUANA","Vuelo / Viaje","Viaje"
  //     ];
  //
  //     const csvRows = [
  //       fields.join(';'),
  //       ...originalData.map(row =>
  //         fields.map(key => `"${String(row[key] ?? "").replace(/"/g, '""')}"`).join(';')
  //       )
  //     ];
  //       const blob = new Blob(
  //           ['\uFEFF' + csvRows.join('\r\n')],
  //           { type: 'text/csv;charset=utf-8;' }
  //       );
  //     const url = URL.createObjectURL(blob);
  //     const link = document.createElement('a');
  //     link.href = url;
  //     link.download = `LoadPlans_${new Date().toISOString().split('T')[0]}.csv`;
  //     document.body.appendChild(link);
  //     link.click();
  //     document.body.removeChild(link);
  //     URL.revokeObjectURL(url);
  //   } catch (error) {
  //     console.error("Error al descargar los planes de carga:", error);
  //   }
  // }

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
        <h1 className="text-3xl font-bold mb-2 text-gray-800 dark:text-gray-100">Subir Nuevos Planes de Carga</h1>
        <p className="mb-6 text-gray-600 dark:text-gray-400">Sube archivos en formato CSV o Excel (.xlsx, .xls) para registrar nuevos planes de carga.</p>
        
        <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">          <p className="mb-2 text-sm text-yellow-800 dark:text-yellow-200">
            📋 <strong>Filtro Automático:</strong> Solo se procesarán las filas donde la columna &quot;Dirección&quot; contenga &quot;Saliente&quot;. Las filas &quot;Entrante&quot; se ignoran completamente.
          </p>
          <p className="mb-2 text-sm text-red-600 dark:text-red-400">
            ⚠️ <strong>Importante:</strong> Antes de subir, verifique:
          </p>
          <ul className="list-disc pl-5 mt-1 text-sm text-red-600 dark:text-red-400 space-y-1">
            <li>Utilice la <strong>PLANTILLA OFICIAL</strong> descargable abajo.</li>
            <li>El formato de fecha debe ser <strong>DD/MM/YYYY</strong> (ej: 17/06/2025).</li>
            <li><strong>No modifique los títulos</strong> de las columnas de la plantilla.</li>
            <li>Asegúrese que los números decimales usen punto (ej: 123.45) y no coma.</li>
            <li>Solo las filas con <strong>Dirección = &quot;Saliente&quot;</strong> serán procesadas.</li>
          </ul>
          <div className="my-4"></div>
          <button
            onClick={handleDownloadTemplate}
            className="flex items-center px-4 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 border border-blue-600 dark:border-blue-400 rounded-md hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors"
          >
            <FiDownload className="mr-2" />
            Descargar Plantilla Excel (Plantilla_LoadPlan_Anker.xlsx)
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
              accept=".csv, .xlsx, .xls, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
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
                  <div className={`flex items-center text-sm ${
                    uploadStatus.type === "success"
                      ? "text-green-600 dark:text-green-400"
                      : uploadStatus.type === "error"
                      ? "text-red-600 dark:text-red-400"
                      : uploadStatus.type === "info"
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-gray-700 dark:text-gray-300"
                  }`}>
                    {uploadStatus.type === "success" && <FiCheck className="mr-2 flex-shrink-0" />}
                    {uploadStatus.type === "error" && <FiAlertCircle className="mr-2 flex-shrink-0" />}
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

                <button
                    onClick={handleDownloadExcel}
                    className="ml-4 flex items-center px-5 py-2 rounded-md bg-green-600 text-white hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-400 transition-colors"
                >
                    <>
                    <FiDownload className="mr-2" />
                    Descargar Planes de Carga
                    </>
                </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
