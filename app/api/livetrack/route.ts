import { NextResponse } from "next/server";
import { XMLParser } from "fast-xml-parser";

export const runtime = "edge";

// --- START: API Configuration ---
interface MagayaApiConfig {
    name: string;
    url: string;
    user: string;
    pass: string;
    trackingId: string; // Add tracking ID for document links
}

const apiConfigs: MagayaApiConfig[] = [
    {
        name: "Panama",
        url: process.env.MAGAYA_PA_ALIAS!,
        user: process.env.MAGAYA_PA_USER!,
        pass: process.env.MAGAYA_PA_PASS!,
        trackingId: "37230",
    },
    {
        name: "Mexico",
        url: process.env.MAGAYA_MX_ALIAS!,
        user: process.env.MAGAYA_MX_USER!,
        pass: process.env.MAGAYA_MX_PASS!,
        trackingId: "37824",
    },
    {
        name: "Costa Rica",
        url: process.env.MAGAYA_CR_ALIAS!,
        user: process.env.MAGAYA_CR_USER!,
        pass: process.env.MAGAYA_CR_PASS!,
        trackingId: "38389",
    },
    {
        name: "Guatemala",
        url: process.env.MAGAYA_GT_ALIAS!,
        user: process.env.MAGAYA_GT_USER!,
        pass: process.env.MAGAYA_GT_PASS!,
        trackingId: "38022",
    },
    // Puedes agregar más configuraciones aquí en el futuro
].filter(config => config.url && config.user && config.pass); // Filtra configuraciones incompletas

if (apiConfigs.length === 0) {
    throw new Error("No se encontraron configuraciones de API de Magaya válidas en las variables de entorno.");
}
// --- END: API Configuration ---


// ⚠️ Estas variables ya no son necesarias, se leen desde apiConfigs
// const SOAP_URL = process.env.MAGAYA_ALIAS!;
// const USERNAME = process.env.MAGAYA_USER!;
// const PASSWORD = process.env.MAGAYA_PASS!;

// if (!SOAP_URL || !USERNAME || !PASSWORD) {
//     throw new Error("Faltan variables de entorno para la conexión con Magaya");
// }

// Define parameter types for SOAP actions
interface StartSessionCallParams {
    UserName: string;
    Password: string;
}

interface GetTransactionCallParams {
    AccessKey: string;
    TransactionType: string;
    Flags: number;
    TransactionNumber: string;
}

interface GetAttachmentCallParams {
    AccessKey: string;
    Flags: number;
    TransactionType: string;
    TransactionNumber: string;
    Identifier: string;
}

interface GetAllAttachmentsCallParams {
    AccessKey: string;
    Flags: number;
    TransactionType: string;
    TransactionNumber: string;
}

// Add type definitions for parsed attachment data
interface AttachmentData {
    Name: string;
    Extension: string;
    IsImage: boolean;
    IsInternal: boolean;
    Size: number;
    OwnerType: string;
    OwnerGUID: string;
    Identifier: number | string;
}

interface ParsedAttachmentResponse {
    Attachments?: {
        Attachment: AttachmentData | AttachmentData[];
        "@_xmlns"?: string;
    };
    "?xml"?: {
        "@_version": string;
        "@_encoding": string;
    };
}

interface ParsedAttachmentFile {
    Data?: string;
    Name?: string;
    Extension?: string;
    [key: string]: unknown;
}

function buildGetAttachmentEnvelope(accessKey: string, flags: number, transactionType: string, transactionNumber: string, identifier: string): string {
    return `
        <s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/">
            <s:Body s:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/"
                    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                    xmlns:xsd="http://www.w3.org/2001/XMLSchema">
                <q1:GetAttachment xmlns:q1="urn:CSSoapService">
                    <app xsi:type="xsd:string">${transactionType}</app>
                    <trans_uuid xsi:type="xsd:string">${transactionNumber}</trans_uuid>
                    <attach_id xsi:type="xsd:string">${identifier}</attach_id>
                </q1:GetAttachment>
            </s:Body>
        </s:Envelope>
    `.trim();
}

function buildStartSessionEnvelope(user: string, pass: string): string {
    return `
        <s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/">
            <s:Body s:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/"
                    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                    xmlns:xsd="http://www.w3.org/2001/XMLSchema">
                <q1:StartSession xmlns:q1="urn:CSSoapService">
                    <user xsi:type="xsd:string">${user}</user>
                    <pass xsi:type="xsd:string">${pass}</pass>
                </q1:StartSession>
            </s:Body>
        </s:Envelope>
    `.trim();
}

function buildGetTransactionEnvelope(accessKey: string, transactionType: string, flags: number, transactionNumber: string): string {
    return `
        <s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/">
            <s:Body s:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/"
                    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                    xmlns:xsd="http://www.w3.org/2001/XMLSchema">
                <q1:GetTransaction xmlns:q1="urn:CSSoapService">
                    <access_key xsi:type="xsd:string">${accessKey}</access_key>
                    <type xsi:type="xsd:string">${transactionType}</type>
                    <flags xsi:type="xsd:int">${flags}</flags>
                    <number xsi:type="xsd:string">${transactionNumber}</number>
                </q1:GetTransaction>
            </s:Body>
        </s:Envelope>
    `.trim();
}

function buildGetAllAttachmentsEnvelope(accessKey: string, flags: number, transactionType: string, transactionNumber: string): string {
    return `
        <s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/">
            <s:Body s:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/"
                    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                    xmlns:xsd="http://www.w3.org/2001/XMLSchema">
                <q1:GetAllAttachments xmlns:q1="urn:CSSoapService">
                    <access_key xsi:type="xsd:string">${accessKey}</access_key>
                    <flags xsi:type="xsd:int">${flags}</flags>
                    <type xsi:type="xsd:string">${transactionType}</type>
                    <number xsi:type="xsd:string">${transactionNumber}</number>
                </q1:GetAllAttachments>
            </s:Body>
        </s:Envelope>
    `.trim();
}

// Overloads for callSoapMethod
async function callSoapMethod(action: 'StartSession', params: StartSessionCallParams, config: MagayaApiConfig): Promise<string>;
async function callSoapMethod(action: 'GetTransaction', params: GetTransactionCallParams, config: MagayaApiConfig): Promise<string>;
async function callSoapMethod(action: 'GetAllAttachments', params: GetAllAttachmentsCallParams, config: MagayaApiConfig): Promise<string>;
async function callSoapMethod(action: 'GetAttachment', params: GetAttachmentCallParams, config: MagayaApiConfig): Promise<string>;


async function callSoapMethod(
    action: string, 
    params: StartSessionCallParams | GetTransactionCallParams | GetAllAttachmentsCallParams | GetAttachmentCallParams,
    config: MagayaApiConfig // <-- ADD config parameter
): Promise<string> {
    let envelope = '';
    
    switch (action) {
        case 'StartSession':
            const startSessionP = params as StartSessionCallParams;
            envelope = buildStartSessionEnvelope(startSessionP.UserName, startSessionP.Password);
            break;
        case 'GetTransaction':
            const getTransactionP = params as GetTransactionCallParams;
            envelope = buildGetTransactionEnvelope(
                getTransactionP.AccessKey,
                getTransactionP.TransactionType,
                getTransactionP.Flags,
                getTransactionP.TransactionNumber
            );
            break;
        case 'GetAllAttachments':
            const getAllAttachmentsP = params as GetAllAttachmentsCallParams;
            envelope = buildGetAllAttachmentsEnvelope(
                getAllAttachmentsP.AccessKey,
                getAllAttachmentsP.Flags,
                getAllAttachmentsP.TransactionType,
                getAllAttachmentsP.TransactionNumber
            );
            break;
        case 'GetAttachment':
            const getAttachmentP = params as GetAttachmentCallParams;
            envelope = buildGetAttachmentEnvelope(
                getAttachmentP.AccessKey,
                getAttachmentP.Flags,
                getAttachmentP.TransactionType,
                getAttachmentP.TransactionNumber,
                getAttachmentP.Identifier
            );
            break;
        default:
            throw new Error(`Acción SOAP no soportada: ${action}`);
    }

    console.log(`📤 Enviando SOAP: ${action} a ${config.name}`);
    // console.log("📝 XML enviado:", envelope); // Opcional: descomentar para debugging detallado

    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15000); // Aumentado a 15s
        
        const res = await fetch(config.url, { // <-- USE config.url
            method: "POST",
            headers: {
                "Content-Type": "text/xml;charset=UTF-8",
                "SOAPAction": action
            },
            body: envelope,
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!res.ok) {
            const errorText = await res.text();
            console.error(`SOAP call failed (${action} en ${config.name})`, errorText);
            throw new Error(`Error en SOAP (${config.name}): ${res.statusText}`);
        }

        return res.text();
    } catch (err: unknown) { 
        if (err instanceof Error && err.name === 'AbortError') {
            throw new Error(`Timeout al conectar con el servidor Magaya: ${config.name}`);
        }
        throw err;
    }
}

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const transactionNumber = searchParams.get("guid");
    const getAttachments = searchParams.get("attachments") === "true";
    const downloadIdentifier = searchParams.get("download");

    if (!transactionNumber) {
        return NextResponse.json({ error: "Falta el número de transacción (guid)." }, { status: 400 });
    }

    for (const config of apiConfigs) {
        try {
            console.log(`🔍 Intentando con la API de ${config.name}`);
            
            // 1. Iniciar sesión para esta API específica
            const sessionXML = await callSoapMethod("StartSession", {
                UserName: config.user,
                Password: config.pass
            }, config);
            
            const parser = new XMLParser({ ignoreAttributes: false, textNodeName: "#text" });
            const sessionParsed = parser.parse(sessionXML);
            const accessKey = sessionParsed?.["soap:Envelope"]?.["soap:Body"]?.["snp:StartSession"]?.["access_key"];
            
            if (!accessKey) {
                console.warn(`No se pudo obtener el access_key para ${config.name}`);
                continue; // Intentar con la siguiente API
            }
            console.log(`🔑 AccessKey obtenido para ${config.name}`);

            let responseXml: string;
            let isDownload = false;
            let targetAttachment: AttachmentData | null = null;

            // 2. Determinar qué acción realizar
            if (downloadIdentifier) {
                isDownload = true;
                const attachmentsXML = await callSoapMethod("GetAllAttachments", {
                    AccessKey: accessKey,
                    Flags: 0,
                    TransactionType: "SH",
                    TransactionNumber: transactionNumber
                }, config);

                const attachmentsParsed = parser.parse(attachmentsXML);
                const attachListXml = attachmentsParsed?.["soap:Envelope"]?.["soap:Body"]?.["snp:GetAllAttachments"]?.["attach_list_xml"];
                
                if (!attachListXml || (typeof attachListXml === 'object' && attachListXml["@_xsi:nil"] === "1")) {
                    console.log(`No se encontró lista de adjuntos en ${config.name}.`);
                    continue;
                }

                const attachmentsInnerParsed = parser.parse(attachListXml) as ParsedAttachmentResponse;
                const attachments = attachmentsInnerParsed?.["Attachments"]?.["Attachment"];
                const attachmentArray = Array.isArray(attachments) ? attachments : (attachments ? [attachments] : []);
                
                targetAttachment = attachmentArray.find(att => String(att?.["Identifier"]) === String(downloadIdentifier)) || null;
                
                if (!targetAttachment) {
                    console.log(`Adjunto ${downloadIdentifier} no encontrado en ${config.name}`);
                    continue;
                }
                
                const ownerGUID = targetAttachment["OwnerGUID"];
                if (!ownerGUID) {
                    console.warn(`OwnerGUID no encontrado para el adjunto en ${config.name}`);
                    continue;
                }

                responseXml = await callSoapMethod("GetAttachment", {
                    AccessKey: accessKey,
                    Flags: 0,
                    TransactionType: "SH",
                    TransactionNumber: ownerGUID,
                    Identifier: downloadIdentifier
                }, config);

            } else if (getAttachments) {
                responseXml = await callSoapMethod("GetAllAttachments", {
                    AccessKey: accessKey,
                    Flags: 0,
                    TransactionType: "SH",
                    TransactionNumber: transactionNumber
                }, config);
                
                console.log(`📋 ${config.name} - GetAllAttachments response length:`, responseXml.length);
                console.log(`📋 ${config.name} - GetAllAttachments response preview:`, responseXml.substring(0, 500) + '...');
            } else {
                responseXml = await callSoapMethod("GetTransaction", {
                    AccessKey: accessKey,
                    TransactionType: "SH",
                    Flags: 0x00800040,
                    TransactionNumber: transactionNumber
                }, config);
            }

            // 3. Validar la respuesta
            console.log(`📋 Validando respuesta de ${config.name}:`, responseXml.substring(0, 200) + '...');
            
            // Verificar si hay errores SOAP o la transacción no fue encontrada
            const hasError = responseXml.includes('<faultstring>') || 
                           responseXml.includes('<SOAP:Fault>') || 
                           responseXml.includes('Transaction Not Found') ||
                           responseXml.includes('transaction_not_found') ||
                           responseXml.includes('not found') ||
                           responseXml.includes('<return>not found</return>');
            
            console.log(`🔍 ${config.name} - hasError:`, hasError);
            console.log(`🔍 ${config.name} - responseXml length:`, responseXml.length);
            
            if (responseXml && !hasError) {
                // Verificación adicional para asegurar que realmente hay datos
                const parser2 = new XMLParser({ ignoreAttributes: false });
                const parsed = parser2.parse(responseXml);
                const soapBody = parsed?.["soap:Envelope"]?.["soap:Body"] || parsed?.["s:Envelope"]?.["s:Body"];
                
                console.log(`🔍 ${config.name} - soapBody keys:`, soapBody ? Object.keys(soapBody) : 'N/A');
                console.log(`🔍 ${config.name} - getAttachments:`, getAttachments);
                console.log(`🔍 ${config.name} - downloadIdentifier:`, downloadIdentifier);
                
                let hasValidData = false;
                if (downloadIdentifier) {
                    // Para descargas, verificar que tengamos el attachment
                    hasValidData = !!targetAttachment;
                } else if (getAttachments) {
                    // Para attachments, verificar que haya lista - ser más flexible con diferentes formatos
                    const attachResult = soapBody?.["snp:GetAllAttachments"];
                    
                    console.log(`🔍 ${config.name} - Checking attachments result:`, attachResult);
                    
                    if (attachResult) {
                        // Verificar primero si hay un error específico de transacción no encontrada
                        const returnValue = attachResult["return"];
                        if (returnValue === "transaction_not_found") {
                            hasValidData = false;
                            console.log(`❌ ${config.name} - Transaction not found in this API`);
                        } else {
                            // Si hay attachResult, verificar si tiene datos válidos
                            const attachListXml = attachResult["attach_list_xml"];
                            
                            console.log(`🔍 ${config.name} - attachListXml:`, attachListXml);
                            console.log(`🔍 ${config.name} - typeof attachListXml:`, typeof attachListXml);
                            console.log(`🔍 ${config.name} - attachListXml === "":`, attachListXml === "");
                            console.log(`🔍 ${config.name} - attachListXml["@_xsi:nil"]:`, attachListXml ? attachListXml["@_xsi:nil"] : 'N/A');
                            
                            if (attachListXml && attachListXml !== "" && !attachListXml["@_xsi:nil"]) {
                                // Si hay attach_list_xml y no es nil, considerarlo válido
                                hasValidData = true;
                                console.log(`✅ ${config.name} - Found valid attach_list_xml`);
                            } else if (attachListXml === "" || (typeof attachListXml === 'object' && attachListXml["@_xsi:nil"] === "1")) {
                                // Si attach_list_xml está vacío o es nil, pero la transacción existe, significa que no hay attachments pero la respuesta es válida
                                hasValidData = true;
                                console.log(`📝 ${config.name} - Valid response but no attachments available`);
                            } else {
                                // Cualquier otro caso donde attachResult existe - ser más permisivo
                                hasValidData = true;
                                console.log(`📋 ${config.name} - Valid attachments response (other format)`);
                            }
                        }
                    } else {
                        hasValidData = false;
                        console.log(`❌ ${config.name} - No attachments result found`);
                    }
                } else {
                    // Para transacciones, verificar que haya datos de transacción
                    const transResult = soapBody?.["snp:GetTransaction"];
                    
                    // Verificar si hay un error específico de transacción no encontrada
                    const returnValue = transResult?.["return"];
                    if (returnValue === "transaction_not_found") {
                        hasValidData = false;
                        console.log(`❌ ${config.name} - Transaction not found in this API`);
                    } else {
                        hasValidData = transResult && transResult["trans_xml"] && !transResult["trans_xml"]["@_xsi:nil"];
                    }
                }
                
                console.log(`🔍 ${config.name} - hasValidData final result:`, hasValidData);
                
                if (hasValidData) {
                    console.log(`✅ Éxito con la API de ${config.name}`);

                    // Si es una descarga, procesar y devolver el archivo
                    if (isDownload && targetAttachment) {
                    const attachmentParsed = parser.parse(responseXml);
                    const soapBody = attachmentParsed?.["soap:Envelope"]?.["soap:Body"];
                    const attachmentResponse = soapBody?.["snp:GetAttachment"];
                    const attachXml = attachmentResponse?.["attach_xml"];

                    if (!attachXml || attachXml["@_xsi:nil"] === "1") {
                        throw new Error("El archivo solicitado no está disponible (attach_xml is nil).");
                    }

                    const attachmentDataXml = typeof attachXml === 'string' ? attachXml : attachXml["#text"];
                    if (!attachmentDataXml) throw new Error("Formato de respuesta inesperado (no #text in attach_xml).");

                    const innerParsedDoc = parser.parse(attachmentDataXml) as ParsedAttachmentFile;
                    const rootKey = Object.keys(innerParsedDoc).find(k => k !== '?xml');
                    const rootElement = rootKey ? innerParsedDoc[rootKey] as ParsedAttachmentFile : null;

                    if (!rootElement || !rootElement.Data) {
                         throw new Error("No se encontró el contenido del archivo (Data) en la respuesta.");
                    }

                    const fileData = rootElement.Data;
                    const fileName = rootElement.Name || targetAttachment.Name || `attachment_${downloadIdentifier}`;
                    const fileExtension = rootElement.Extension || targetAttachment.Extension;

                    const cleanedFileData = fileData.replace(/&#x000D;&#x000A;/g, '').replace(/\s+/g, '').trim();
                    const fileBuffer = Buffer.from(cleanedFileData, 'base64');

                    const getContentType = (ext?: string): string => {
                        switch (ext?.toLowerCase()) {
                            case 'pdf': return 'application/pdf';
                            case 'jpg': case 'jpeg': return 'image/jpeg';
                            case 'png': return 'image/png';
                            case 'doc': return 'application/msword';
                            case 'docx': return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
                            case 'xls': return 'application/vnd.ms-excel';
                            case 'xlsx': return 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
                            default: return 'application/octet-stream';
                        }
                    };

                    let finalFileName = fileName;
                    if (fileExtension && !fileName.toLowerCase().endsWith(`.${fileExtension.toLowerCase()}`)) {
                        finalFileName = `${fileName}.${fileExtension}`;
                    }

                    return new NextResponse(fileBuffer, {
                        headers: {
                            'Content-Type': getContentType(fileExtension),
                            'Content-Disposition': `attachment; filename="${finalFileName}"`,
                        }
                    });
                } else {
                    // Para otras solicitudes, devolver el XML exitoso
                    console.log(`🚀 ${config.name} - Returning successful response for ${getAttachments ? 'attachments' : 'transaction'}`);
                    return new NextResponse(responseXml, {
                        headers: { 
                            'Content-Type': 'application/xml',
                            'X-Magaya-Country': config.name,
                            'X-Magaya-Tracking-ID': config.trackingId
                        }
                    });
                }
                } else {
                    console.log(`❌ No se encontraron datos válidos en ${config.name}.`);
                }
            } else {
                 console.log(`❌ Transacción no encontrada en ${config.name}.`);
                 // Continúa al siguiente ciclo del bucle
            }

        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : String(err);
            console.warn(`❌ Error al procesar la API ${config.name}:`, errorMessage);
            continue; // Hubo un error, intentar con la siguiente API
        }
    }

    // Si el bucle termina sin encontrar nada
    console.log('Transacción no encontrada en ninguna API.');
    return new NextResponse(
        `<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Body><return>not found</return></soap:Body></soap:Envelope>`,
        { status: 200, headers: { 'Content-Type': 'application/xml' } }
    );
}
