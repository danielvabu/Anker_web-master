"use client";
import React, { useState, useCallback } from "react";
import {
  FiSearch,
  FiAnchor,
  FiInfo,
  FiXCircle,
  FiRefreshCw,
} from "react-icons/fi";
import ShipmentDisplay from './ShipmentDisplay'; // Import the new display component
import AttachmentsDisplay from './AttachmentsDisplay'; // Import the attachments display component

// Define the structure for your parsed data
// This interface should ideally match the structure you intend to display
// and the data you extract from the XML.

interface AttachmentInfo {
  name: string;
  extension: string;
  isImage: boolean;
  ownerType: string;
  ownerGUID: string;
  identifier: string;
}

interface DocumentInfo {
  name?: string;
  ownerGUID?: string;
  identifier?: string;
  // extension?: string; // Optional: if needed later
  // isMagayaDoc?: boolean; // Optional: if needed later
}

interface ParsedShipmentData {
  shipmentNumber?: string;
  shipmentType?: 'Ocean' | 'Air' | 'Ground' | 'Unknown'; // Added for type differentiation
  createdOn?: string;
  createdByName?: string;
  status?: string; // Overall shipment status
  direction?: string;
  issuedByName?: string;
  issuedByAddress?: {
    street?: string[];
    city?: string;
    country?: string;
    contactPhone?: string;
  };
  events?: Array<{
    name?: string;
    date?: string;
    owner?: string; // e.g., "SH : GLNL25044072" or "Container : MSKU123456"
    ownerType?: string; // e.g., "SH"
    ownerNumber?: string; // e.g., "HBL 2", "GLNL25044072"
    ownerGUID?: string; // e.g., "a693ee47-ed5a-47e1-aca6-7e3fa973464b"
    location?: string;
    details?: string;
  }>;

  masterBillNumber?: string; // Generic for MBOL, MAWB, etc.
  houseBillNumber?: string;  // Generic for HBL, HAWB, etc.
  bookingNumber?: string;

  executedPlace?: string;
  totalValue?: string;
  descriptionOfGoods?: string; // General description
  shipper?: {
    name?: string;
    address?: {
      street?: string[];
      country?: string;
      contactPhone?: string;
    };
    phone?: string;
  };
  consignee?: {
    name?: string;
    address?: {
      street?: string[];
      country?: string;
      contactPhone?: string;
    };
    phone?: string;
  };
  notifyParty?: {
    name?: string;
    address?: {
      street?: string[];
      country?: string;
      contactPhone?: string;
    };
  };
  destinationAgent?: {
    name?: string;
    address?: {
      street?: string[];
      city?: string;
      country?: string;
      contactPhone?: string;
    };
  };
  routeInfo?: {
    // Generic fields
    originLocation?: string;      // Port, Airport, City
    destinationLocation?: string; // Port, Airport, City
    departureDateTime?: string;   // ETD
    arrivalDateTime?: string;     // ETA
    carrierName?: string;         // Shipping Line, Airline, Trucking Company
    transportId?: string;         // Voyage No., Flight No., Truck No./Probill (e.g., vessel name + voyage, or flight number)

    // Specific identifiers (can be displayed based on shipmentType)
    vesselName?: string;
    voyageNumber?: string; // Explicit voyage number if separate from transportId logic
    flightNumber?: string; // Explicit flight number if separate from transportId logic
    
    placeOfDelivery?: string;
    // exportCarrier can be mapped to carrierName or kept if it's a secondary carrier
    exportCarrier?: {
      name?: string;
      phone?: string;
    };
    // Fields like voyageId, originPort, destinationPort, departureDate, arrivalDate will be mapped to the generic ones.
  };
  cargoInfo?: Array<{
    description?: string; // Specific item description
    pieces?: string;
    packageType?: string;
    dimensions?: string;
    partNumber?: string;
    weight?: string;
    volume?: string;
    invoiceNumber?: string;
    purchaseOrderNumber?: string;
    volumeWeight?: string;
    quantity?: string;
    serialNumber?: string; // e.g., Container number, ULD number, Trailer number
    notes?: string; // e.g., MBOL, HBL, Container #, Seal #
    lotNumber?: string;
    expirationDate?: string;
    status?: string; // Status specific to this cargo item/HBL
    matchKey?: string; // Key to match with event.owner (e.g., HBL number, Container number, ULD number)
    documents?: DocumentInfo[]; // <-- ADD THIS LINE
  }>;
  totals?: {
    pieces?: string;
    weight?: string;
    volume?: string;
  };
  paymentDate?: string; 
  fechaDisponibilidadBodega?: string; 
  pickedUp?: boolean;
  documents?: DocumentInfo[]; // <-- ADD THIS LINE (for root/main shipment documents)
  hasHouseShipments?: boolean; // <-- ADD THIS LINE
}

interface ComponentState {
  rawXml: string | null;
  loading: boolean;
  error: string | null;
  searched: boolean;
  parsedShipmentData: ParsedShipmentData | null;
  attachments: AttachmentInfo[] | null;
  loadingAttachments: boolean;
  countryInfo?: {
    name: string;
    trackingId: string;
  } | null;
}

// ADD THIS FUNCTION to parse attachments XML
const parseAttachments = (xmlData: string): AttachmentInfo[] => {
  try {
    console.log('🔍 PARSING ATTACHMENTS XML:', xmlData.substring(0, 200) + '...');
    
    // Parse the SOAP envelope to get the inner XML
    const soapParser = new DOMParser();
    const soapDoc = soapParser.parseFromString(xmlData, "application/xml");
    
    // First try to get from SOAP response - GetAllAttachments returns attach_list_xml
    const attachListXmlNode = soapDoc.querySelector("attach_list_xml");
    let attachmentsXmlString = attachListXmlNode?.textContent;
    
    console.log('📋 Found attach_list_xml:', !!attachListXmlNode);
    console.log('📋 attach_list_xml content:', attachmentsXmlString?.substring(0, 300));
    
    // Check if attach_list_xml is empty or null (meaning no attachments)
    if (attachListXmlNode && (!attachmentsXmlString || attachmentsXmlString.trim() === '')) {
      console.log('📝 attach_list_xml is empty - no attachments available');
      return [];
    }
    
    // If not found, try direct parsing
    if (!attachmentsXmlString) {
      console.log('📋 No attach_list_xml found, trying direct parsing');
      attachmentsXmlString = xmlData;
    }
    
    // Skip parsing if xmlData indicates "not found"
    if (xmlData.includes('<return>not found</return>') || xmlData.includes('not found')) {
      console.log('� Response indicates not found - no attachments available');
      return [];
    }
    
    console.log('🎯 ATTACHMENTS XML STRING:', attachmentsXmlString?.substring(0, 300) + '...');
    
    // Parse the attachments XML
    const attachmentsParser = new DOMParser();
    const attachmentsDoc = attachmentsParser.parseFromString(attachmentsXmlString, "application/xml");
    
    // Check for parser errors
    const parserErrorNode = attachmentsDoc.querySelector("parsererror");
    if (parserErrorNode) {
      console.error("Error parsing attachments XML:", parserErrorNode.textContent);
      return [];
    }
    
    // Extract attachment elements and process them directly
    const attachmentCount = attachmentsDoc.querySelectorAll('Attachment').length;
    console.log(`📎 Found ${attachmentCount} attachment elements`);
    
    const parsedAttachments = Array.from(attachmentsDoc.querySelectorAll('Attachment')).map((attachmentEl, index) => {
      const name = attachmentEl.querySelector('Name')?.textContent?.trim() || '';
      const extension = attachmentEl.querySelector('Extension')?.textContent?.trim() || '';
      const isImageText = attachmentEl.querySelector('IsImage')?.textContent?.trim() || 'false';
      const ownerType = attachmentEl.querySelector('OwnerType')?.textContent?.trim() || '';
      const ownerGUID = attachmentEl.querySelector('OwnerGUID')?.textContent?.trim() || '';
      const identifier = attachmentEl.querySelector('Identifier')?.textContent?.trim() || '';
      
      const attachment = {
        name,
        extension,
        isImage: isImageText.toLowerCase() === 'true',
        ownerType,
        ownerGUID,
        identifier
      };
      
      console.log(`📎 Parsed attachment ${index}:`, attachment);
      return attachment;
    }).filter(att => {
      const isValid = att.name && att.ownerGUID && att.identifier;
      if (!isValid) {
        console.warn('❌ Filtered out invalid attachment:', att);
      }
      return isValid;
    });
    
    console.log(`✅ Successfully parsed ${parsedAttachments.length} valid attachments`);
    return parsedAttachments;
  } catch (error) {
    console.error('❌ Error parsing attachments:', error);
    return [];
  }
};


const LiveTrack: React.FC = () => {
  const [shipmentGuid, setShipmentGuid] = useState<string>("");
  const [state, setState] = useState<ComponentState>({
    rawXml: null,
    loading: false,
    error: null,
    searched: false,
    parsedShipmentData: null,
    attachments: null,
    loadingAttachments: false,
    countryInfo: null,
  });

  // Nueva función para obtener attachments
const fetchAttachments = useCallback(async (mainGuid: string, hblGuids: string[] = []) => {
  setState(prev => ({ ...prev, loadingAttachments: true }));
  
  const allAttachments: AttachmentInfo[] = [];
  const processedIdentifiers = new Set<string>(); // ADD THIS LINE to track processed attachments
  
  try {
    // Primero obtener attachments del GUID principal
    const url = new URL('/api/livetrack', window.location.origin);
    url.searchParams.append('guid', mainGuid);
    url.searchParams.append('attachments', 'true');
    
    const response = await fetch(url.toString(), {
      cache: 'no-store',
      headers: {
        'Accept': 'application/xml'
      }
    });
    
    if (response.ok) {
      const xmlData = await response.text();
      console.log('Raw main attachments XML:', xmlData);
      
      // Check if response indicates no attachments found
      if (xmlData.includes('<return>not found</return>') || xmlData.includes('not found')) {
        console.log('📝 Main shipment not found or no attachments available');
      } else {
        const attachments = parseAttachments(xmlData);
        console.log('🚀 MAIN SHIPMENT ATTACHMENTS COUNT:', attachments.length);
        
        // MODIFIED: Add only unique attachments
        attachments.forEach(att => {
          const uniqueKey = `${att.ownerGUID}-${att.identifier}`;
          if (!processedIdentifiers.has(uniqueKey)) {
            processedIdentifiers.add(uniqueKey);
            allAttachments.push(att);
            console.log(`✅ Added main attachment: ${att.name} (${uniqueKey})`);
          } else {
            console.log(`🔄 Skipping duplicate attachment: ${att.name} (${uniqueKey})`);
          }
        });
      }
    } else {
      console.log('❌ Main attachments request failed:', response.status, response.statusText);
    }

    // Luego obtener attachments de cada HBL individual
    for (const hblGuid of hblGuids) {
      if (hblGuid && hblGuid !== mainGuid) {
        try {
          console.log(`🔍 Fetching attachments for HBL: ${hblGuid}`);
          
          const hblUrl = new URL('/api/livetrack', window.location.origin);
          hblUrl.searchParams.append('guid', hblGuid);
          hblUrl.searchParams.append('attachments', 'true');
          
          const hblResponse = await fetch(hblUrl.toString(), {
            cache: 'no-store',
            headers: {
              'Accept': 'application/xml'
            }
          });
          
        if (hblResponse.ok) {
          const hblXmlData = await hblResponse.text();
          console.log(`Raw HBL ${hblGuid} attachments XML:`, hblXmlData);
          
          // Check if response indicates no attachments found for this HBL
          if (hblXmlData.includes('<return>not found</return>') || hblXmlData.includes('not found')) {
            console.log(`📝 HBL ${hblGuid} not found or no attachments available`);
          } else {
            const hblAttachments = parseAttachments(hblXmlData);
            console.log(`🚀 HBL ${hblGuid} ATTACHMENTS COUNT:`, hblAttachments.length);
            
            // Log each HBL attachment
            hblAttachments.forEach((att: AttachmentInfo, index: number) => {
              console.log(`📎 HBL ${hblGuid} Attachment ${index}:`, {
                name: att.name,
                ownerGUID: att.ownerGUID,
                ownerType: att.ownerType,
                identifier: att.identifier
              });
            });
            
            // MODIFIED: Add only unique attachments
            hblAttachments.forEach(att => {
              const uniqueKey = `${att.ownerGUID}-${att.identifier}`;
              if (!processedIdentifiers.has(uniqueKey)) {
                processedIdentifiers.add(uniqueKey);
                allAttachments.push(att);
                console.log(`✅ Added unique HBL attachment: ${att.name} (${uniqueKey})`);
              } else {
                console.log(`🔄 Skipping duplicate HBL attachment: ${att.name} (${uniqueKey})`);
              }
            });
          }
        } else {
          console.log(`❌ HBL ${hblGuid} attachments request failed:`, hblResponse.status, hblResponse.statusText);
        }
        } catch (hblError) {
          console.error(`Error fetching attachments for HBL ${hblGuid}:`, hblError);
        }
      }
    }
    
console.log('🚀 TOTAL COMBINED ATTACHMENTS COUNT:', allAttachments.length);
console.log('🚀 ALL COMBINED ATTACHMENTS DETAILS:', allAttachments.map(att => ({
  name: att.name,
  ownerGUID: att.ownerGUID,
  identifier: att.identifier,
  extension: att.extension
})));

setState(prev => ({
  ...prev,
  loadingAttachments: false,
  attachments: allAttachments
}));

// Agregar este log para debugging
console.log('🎯 FINAL STATE ATTACHMENTS SET:', allAttachments.length);
console.log('🎯 FINAL ATTACHMENTS BY ownerGUID:', 
  allAttachments.reduce((acc, att) => {
    acc[att.ownerGUID] = (acc[att.ownerGUID] || 0) + 1;
    return acc;
  }, {} as Record<string, number>)
);
    
  } catch (error) {
    console.error('Error fetching attachments:', error);
    setState(prev => ({
      ...prev,
      loadingAttachments: false,
      attachments: null
    }));
  }
}, []);

// Modifica la función fetchShipmentData completa:

const fetchShipmentData = useCallback(async (guid: string) => {
  setState(prev => ({
    ...prev,
    loading: true,
    error: null,
    rawXml: null,
    searched: true,
    parsedShipmentData: null,
    attachments: null,
    loadingAttachments: false,
    countryInfo: null,
  }));

  try {
      const url = new URL('/api/livetrack', window.location.origin);
      url.searchParams.append('guid', guid);
      
      const response = await fetch(url.toString(), {
        cache: 'no-store',
        headers: {
          'Accept': 'application/xml'
        }
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || `Error HTTP: ${response.status}`);
      }

      const xmlData = await response.text();
      
      // Extract country information from headers
      const countryName = response.headers.get('X-Magaya-Country');
      const trackingId = response.headers.get('X-Magaya-Tracking-ID');
      
      console.log('🌍 Country Info from headers:', { countryName, trackingId });
      
      if (xmlData.includes('<error>') || xmlData.includes('<faultstring>')) {
        if (xmlData.includes("No se pudo obtener el access_key")) {
             throw new Error('Error de autenticación con el servicio de seguimiento. Por favor, contacte al administrador.');
        } else if (xmlData.includes("Falta el número de transacción")) {
            throw new Error('El número de transacción (GUID) es inválido o no fue proporcionado.');
        }
        throw new Error('El servidor de seguimiento respondió con un error. Verifique el GUID e intente nuevamente.');
      }

      // Parse the SOAP envelope to get the inner trans_xml
      const soapParser = new DOMParser();
      const soapDoc = soapParser.parseFromString(xmlData, "application/xml");
      const transXmlNode = soapDoc.querySelector("trans_xml");

      if (!transXmlNode || !transXmlNode.textContent) {
        const returnValue = soapDoc.querySelector("return")?.textContent;
        if (returnValue && returnValue.toLowerCase().includes("not found")) {
             setState(prev => ({
                ...prev,
                loading: false,
                rawXml: xmlData,
                parsedShipmentData: null,
                error: null,
                searched: true,
                countryInfo: null,
            }));
            return;
        }
        throw new Error("No se encontró la información de la transacción en la respuesta del servidor.");
      }
      
      const transXmlString = transXmlNode.textContent;
      
      // Parse the inner XML (shipment data)
      const shipmentParser = new DOMParser();
      const shipmentDoc = shipmentParser.parseFromString(transXmlString, "application/xml");
      const rootElement = shipmentDoc.documentElement;

      const parserErrorNode = shipmentDoc.querySelector("parsererror");
      if (parserErrorNode) {
          console.error("Error parsing inner XML:", parserErrorNode.textContent);
          throw new Error("Error al procesar los detalles de la transacción.");
      }

      const validRootTags = ['OceanShipment', 'AirShipment', 'GroundShipment'];
      if (!rootElement || !validRootTags.includes(rootElement.tagName)) {
        if (transXmlString.trim() === "" || transXmlString.includes("Transaction Not Found") || transXmlString.trim() === "<trans_xml />") {
             setState(prev => ({
                ...prev,
                loading: false,
                rawXml: xmlData,
                parsedShipmentData: null,
                error: null, 
                searched: true,
            }));
            return;
        }
        throw new Error(`Formato de datos de envío no reconocido (tag: ${rootElement?.tagName || 'ninguno'}) o GUID no encontrado.`);
      }

      let shipmentType: ParsedShipmentData['shipmentType'] = 'Unknown';
      const rootTagName = rootElement.tagName;

      if (rootTagName === 'OceanShipment') {
        shipmentType = 'Ocean';
      } else if (rootTagName === 'AirShipment') {
        shipmentType = 'Air';
      } else if (rootTagName === 'GroundShipment') {
        shipmentType = 'Ground';
      }
      
      // CHECK FOR HOUSE SHIPMENTS - ADD THIS CHECK
      const hasHouseShipments = !!(
        rootElement.querySelector('HouseShipments') ||
        rootElement.querySelector('HouseAirWaybills') ||
        rootElement.querySelector('HouseLandShipments')
      );
      
      console.log('🏠 House Shipments Detection:', {
        hasHouseShipments,
        foundHouseShipments: !!rootElement.querySelector('HouseShipments'),
        foundHouseAirWaybills: !!rootElement.querySelector('HouseAirWaybills'),
        foundHouseLandShipments: !!rootElement.querySelector('HouseLandShipments')
      });
      
      // Helper functions for safe data extraction
      const getText = (element: Element | null, selector?: string): string => {
        if (!element && !selector) return '';
        const target = selector ? element?.querySelector(selector) : element;
        return target?.textContent?.trim() || '';
      };
      const getTexts = (element: Element | null, selector: string): string[] => {
        if (!element) return [];
        return Array.from(element.querySelectorAll(selector)).map(el => el.textContent?.trim() || '').filter(Boolean);
      };
      const getAttr = (element: Element | null, selector: string, attribute: string): string => {
        if (!element) return '';
        const target = element.querySelector(selector);
        return target?.getAttribute(attribute)?.trim() || '';
      };

      const parseDocuments = (parentElement: Element): DocumentInfo[] => {
        const documentElements = Array.from(parentElement.querySelectorAll(':scope > Documents > Document'));
        
        
        const allFileElements = [...documentElements];

        return allFileElements.map(fileEl => ({
          name: getText(fileEl, 'Name')?.replace(/^- /, ''),
          ownerGUID: getText(fileEl, 'OwnerGUID'),
          identifier: getText(fileEl, 'Identifier'),
        })).filter(doc => doc.name && doc.ownerGUID && doc.identifier);
      };

      const formatNumberValue = (value: string | null | undefined, decimalPlaces: number = 2): string => {
        if (value === null || value === undefined || value.trim() === '') return (0).toFixed(decimalPlaces);
        const cleanedValue = value.replace(/[^\d.-]/g, '');
        const num = parseFloat(cleanedValue);
        if (isNaN(num)) {
            const potentialNum = parseFloat(value);
            if (!isNaN(potentialNum)) return potentialNum.toFixed(decimalPlaces);
            return value; 
        }
        return num.toFixed(decimalPlaces);
      };

      const formatDate = (dateString?: string | null): string => {
        if (!dateString || dateString === "0001-01-01T00:00:00") return 'N/A';
        try {
          const date = new Date(dateString);
          if (isNaN(date.getTime())) return dateString;
          return date.toLocaleDateString('es-PA', { month: 'short', day: 'numeric', year: 'numeric' }) + ' ' +
                 date.toLocaleTimeString('es-PA', { hour: 'numeric', minute: '2-digit', hour12: true });
        } catch {
          return dateString;
        }
      };

      const extractedData: ParsedShipmentData = {
        shipmentType: shipmentType,
        shipmentNumber: getText(rootElement, 'Number'),
        createdOn: formatDate(getText(rootElement, 'CreatedOn')),
        createdByName: getText(rootElement, 'CreatedByName'),
        status: getText(rootElement, 'Status'),
        direction: getText(rootElement, 'Direction'),
        issuedByName: getText(rootElement, 'IssuedByName'),
        documents: parseDocuments(rootElement),
        hasHouseShipments: hasHouseShipments, // ADD THIS LINE
        issuedByAddress: {
          street: getTexts(rootElement.querySelector('IssuedBy > Address'), 'Street'),
          city: getText(rootElement.querySelector('IssuedBy > Address'), 'City'),
          country: getText(rootElement.querySelector('IssuedBy > Address'), 'Country'),
          contactPhone: getText(rootElement.querySelector('IssuedBy > Address'), 'ContactPhone'),
        },
        events: Array.from(rootElement.querySelectorAll('Events > Event')).map(eventEl => ({
          name: getText(eventEl, 'EventDefinition > Name'),
          date: formatDate(getText(eventEl, 'Date')),
          owner: `${getText(eventEl, 'OwnerType') || ''} : ${getText(eventEl, 'OwnerNumber') || ''}`.replace(/^ : | : $/g, ''),
          ownerType: getText(eventEl, 'OwnerType'),
          ownerNumber: getText(eventEl, 'OwnerNumber'),
          ownerGUID: getText(eventEl, 'OwnerGUID'),
          location: getText(eventEl, 'Location'),
          details: getText(eventEl, 'Details'),
        })).sort((a, b) => {
            const dateAVal = a.date && a.date !== 'N/A' ? new Date(a.date).getTime() : 0;
            const dateBVal = b.date && b.date !== 'N/A' ? new Date(b.date).getTime() : 0;
            if (isNaN(dateAVal) && isNaN(dateBVal)) return 0;
            if (isNaN(dateAVal) || dateAVal === 0) return 1; 
            if (isNaN(dateBVal) || dateBVal === 0) return -1;
            return dateBVal - dateAVal;
        }),
        bookingNumber: getText(rootElement, 'BookingNumber'),
        executedPlace: getText(rootElement, 'ExecutedPlace'),
        totalValue: `${getText(rootElement.querySelector('TotalValue'), '#text')} ${getAttr(rootElement, 'TotalValue', 'Currency') || ''}`.trim(),
        descriptionOfGoods: getText(rootElement, 'DescriptionOfGoods'),
        shipper: {
          name: getText(rootElement, 'ShipperName'),
          address: {
            street: getTexts(rootElement.querySelector('Shipper > Address'), 'Street'),
            country: getText(rootElement.querySelector('Shipper > Address'), 'Country'),
            contactPhone: getText(rootElement.querySelector('Shipper > Address'), 'ContactPhone'),
          },
          phone: getText(rootElement.querySelector('Shipper'), 'Phone'),
        },
        consignee: {
          name: getText(rootElement, 'ConsigneeName'),
          address: {
            street: getTexts(rootElement.querySelector('Consignee > Address'), 'Street'),
            country: getText(rootElement.querySelector('Consignee > Address'), 'Country'),
            contactPhone: getText(rootElement.querySelector('Consignee > Address'), 'ContactPhone'),
          },
          phone: getText(rootElement.querySelector('Consignee'), 'Phone'),
        },
        notifyParty: {
          name: getText(rootElement, 'NotifyPartyName'),
          address: {
            street: getTexts(rootElement.querySelector('NotifyParty > Address'), 'Street'),
            country: getText(rootElement.querySelector('NotifyParty > Address'), 'Country'),
            contactPhone: getText(rootElement.querySelector('NotifyParty > Address'), 'ContactPhone'),
          },
        },
        destinationAgent: {
          name: getText(rootElement, 'DestinationAgentName'),
          address: {
            street: getTexts(rootElement.querySelector('DestinationAgent > Address'), 'Street'),
            city: getText(rootElement.querySelector('DestinationAgent > Address'), 'City'),
            country: getText(rootElement.querySelector('DestinationAgent > Address'), 'Country'),
            contactPhone: getText(rootElement.querySelector('DestinationAgent > Address'), 'ContactPhone'),
          },
        },
        routeInfo: { 
            exportCarrier: {
                name: getText(rootElement, 'CarrierName'),
                phone: getText(rootElement.querySelector('Carrier'), 'Phone'),
            }
        },
      };

      // ...existing code for layoutType, routeInfo, customFields, etc...
      const layoutType = getText(rootElement, 'LayoutType');
      if (layoutType === 'House') {
        extractedData.houseBillNumber = extractedData.shipmentNumber;
        if (shipmentType === 'Ocean') {
            extractedData.masterBillNumber = getText(rootElement, 'MasterWayBillNumber') || getText(rootElement, 'MasterBillLink > Number');
        } else if (shipmentType === 'Air') {
            extractedData.masterBillNumber = getText(rootElement, 'MasterAirWaybillNumber');
        } else if (shipmentType === 'Ground') {
            extractedData.masterBillNumber = getText(rootElement, 'MasterProbillNumber') || getText(rootElement, 'MasterBillLink > Number');
        }
      } else {
        if (shipmentType === 'Ocean') {
            extractedData.masterBillNumber = getText(rootElement, 'MasterWayBillNumber');
            if (!extractedData.masterBillNumber && getText(rootElement, 'OceanShipmentInfo > BillOfLadingNumber')) {
                 extractedData.masterBillNumber = getText(rootElement, 'OceanShipmentInfo > BillOfLadingNumber');
            }
            if (!extractedData.masterBillNumber && layoutType === 'Master') {
                extractedData.masterBillNumber = extractedData.shipmentNumber;
            }
        } else if (shipmentType === 'Air') {
            extractedData.masterBillNumber = getText(rootElement, 'MasterAirWaybillNumber') || extractedData.shipmentNumber;
        } else if (shipmentType === 'Ground') {
            extractedData.masterBillNumber = getText(rootElement, 'ProbillNumber') || extractedData.shipmentNumber;
        }
      }
      
      if (shipmentType === 'Ocean') {
        extractedData.routeInfo = {
          ...extractedData.routeInfo,
          originLocation: getText(rootElement, 'OriginPort > Name'),
          destinationLocation: getText(rootElement, 'DestinationPort > Name'),
          departureDateTime: formatDate(getText(rootElement, 'EstimatedDepartureDate')),
          arrivalDateTime: formatDate(getText(rootElement, 'EstimatedArrivalDate')),
          vesselName: getText(rootElement, 'OceanShipmentInfo > VesselName'),
          voyageNumber: getText(rootElement, 'OceanShipmentInfo > VoyageIdentification'),
          placeOfDelivery: getText(rootElement, 'OceanShipmentInfo > PlaceOfDeliveryByOnCarrier') || getText(rootElement, 'DeliveryPort > Name'),
          carrierName: extractedData.routeInfo?.exportCarrier?.name || getText(rootElement, 'OceanShipmentInfo > ShippingLineName'),
        };
        if (extractedData.routeInfo.vesselName && extractedData.routeInfo.voyageNumber) {
          extractedData.routeInfo.transportId = `${extractedData.routeInfo.vesselName} / ${extractedData.routeInfo.voyageNumber}`;
        } else if (extractedData.routeInfo.vesselName) {
          extractedData.routeInfo.transportId = extractedData.routeInfo.vesselName;
        }
      } else if (shipmentType === 'Air') {
        extractedData.routeInfo = {
          ...extractedData.routeInfo,
          originLocation: getText(rootElement, 'DepartureAirport > Name'),
          destinationLocation: getText(rootElement, 'ArrivalAirport > Name'),
          departureDateTime: formatDate(getText(rootElement, 'EstimatedDepartureDateTime')),
          arrivalDateTime: formatDate(getText(rootElement, 'EstimatedArrivalDateTime')),
          flightNumber: getText(rootElement, 'FlightNumber'),
          carrierName: getText(rootElement, 'Airline > Name') || extractedData.routeInfo?.exportCarrier?.name,
        };
        if (extractedData.routeInfo.flightNumber) {
            extractedData.routeInfo.transportId = extractedData.routeInfo.flightNumber;
        }
        const legs = Array.from(rootElement.querySelectorAll('Legs > Leg'));
        if (legs.length > 0) {
            const firstLeg = legs[0];
            const lastLeg = legs[legs.length - 1];
            if (!extractedData.routeInfo.flightNumber) extractedData.routeInfo.flightNumber = getText(firstLeg, 'FlightNumber');
            if (!extractedData.routeInfo.transportId && extractedData.routeInfo.flightNumber) extractedData.routeInfo.transportId = extractedData.routeInfo.flightNumber;
            if (!extractedData.routeInfo.originLocation) extractedData.routeInfo.originLocation = getText(firstLeg, 'DepartureAirport > Name');
            if (!extractedData.routeInfo.departureDateTime || extractedData.routeInfo.departureDateTime === 'N/A') extractedData.routeInfo.departureDateTime = formatDate(getText(firstLeg, 'DepartureDateTime'));
            if (!extractedData.routeInfo.destinationLocation) extractedData.routeInfo.destinationLocation = getText(lastLeg, 'ArrivalAirport > Name');
            if (!extractedData.routeInfo.arrivalDateTime || extractedData.routeInfo.arrivalDateTime === 'N/A') extractedData.routeInfo.arrivalDateTime = formatDate(getText(lastLeg, 'ArrivalDateTime'));
            if (!extractedData.routeInfo.carrierName) extractedData.routeInfo.carrierName = getText(firstLeg, 'Airline > Name');
        }
      } else if (shipmentType === 'Ground') {
        extractedData.routeInfo = {
          ...extractedData.routeInfo,
          originLocation: getText(rootElement, 'OriginLocation > Name') || getText(rootElement, 'OriginCity > Name'),
          destinationLocation: getText(rootElement, 'DestinationLocation > Name') || getText(rootElement, 'DestinationCity > Name'),
          departureDateTime: formatDate(getText(rootElement, 'EstimatedPickupDateTime') || getText(rootElement, 'ScheduledPickupDate')),
          arrivalDateTime: formatDate(getText(rootElement, 'EstimatedDeliveryDateTime') || getText(rootElement, 'ScheduledDeliveryDate')),
          carrierName: extractedData.routeInfo?.exportCarrier?.name,
          transportId: getText(rootElement, 'ProbillNumber') || getText(rootElement, 'EquipmentInformation > TrailerNumber') || getText(rootElement, 'EquipmentInformation > TruckNumber'),
        };
      }

      const customFieldsElements = Array.from(rootElement.querySelectorAll('CustomFields > CustomField'));
      customFieldsElements.forEach(cfElement => {
        const displayNameElement = cfElement.querySelector('CustomFieldDefinition > DisplayName');
        const valueElement = cfElement.querySelector(':scope > Value'); 
        
        if (displayNameElement && valueElement) {
          const displayName = displayNameElement.textContent?.trim();
          const value = valueElement.textContent?.trim(); 
          if (value) {
            if (displayName === 'PAYMENT DATE') {
              const dateOnly = value.substring(0, 10);
              extractedData.paymentDate = dateOnly === "0001-01-01" ? 'N/A' : dateOnly;
            } else if (displayName === 'FECHA DISPONIBILIDAD BODEGA') {
              const dateOnly = value.substring(0, 10);
              extractedData.fechaDisponibilidadBodega = dateOnly === "0001-01-01" ? 'N/A' : dateOnly;
            } else if (displayName === 'PICKED UP') {
              extractedData.pickedUp = value.toLowerCase() === 'true';
            }
          }
        }
      });
      
      // ...existing code for cargo processing...
      const allCargoInfo: NonNullable<ParsedShipmentData['cargoInfo']> = [];
      const processedItems = new Set<string>();
      const primaryBillForNotes = extractedData.masterBillNumber || extractedData.houseBillNumber || extractedData.shipmentNumber || '';
      const billTypeForNotes = shipmentType === 'Air' ? (extractedData.masterBillNumber ? 'MAWB' : 'HAWB') : 
                               shipmentType === 'Ground' ? (extractedData.masterBillNumber ? 'MProbill' : 'HProbill') :
                               (extractedData.masterBillNumber ? 'MBOL' : 'HBL');
      
      // Pre-scan for detailed house bills to prevent duplicating them from summary items
      const detailedHouseBillNumbers = new Set<string>();
      if (layoutType === 'Master') {
          let houseShipmentSelectorForPrescan = '';
          let houseBillNumberFieldForPrescan = 'Number';

          if (shipmentType === 'Ocean') {
              houseShipmentSelectorForPrescan = 'HouseShipments > OceanShipment';
          } else if (shipmentType === 'Air') {
              houseShipmentSelectorForPrescan = 'HouseAirWaybills > AirShipment';
              houseBillNumberFieldForPrescan = 'AirWaybillNumber';
          } else if (shipmentType === 'Ground') {
              houseShipmentSelectorForPrescan = 'HouseLandShipments > LandShipment';
              houseBillNumberFieldForPrescan = 'ProbillNumber';
          }

          if (houseShipmentSelectorForPrescan) {
              const houseShipmentsForPrescan = Array.from(rootElement.querySelectorAll(houseShipmentSelectorForPrescan));
              houseShipmentsForPrescan.forEach(houseEl => {
                  const houseNumber = getText(houseEl, houseBillNumberFieldForPrescan) || getText(houseEl, 'Number');
                  if (houseNumber) {
                      detailedHouseBillNumbers.add(houseNumber);
                  }
              });
          }
      }

      // 1. Process direct items/commodities of the root document (Master or House)
      let masterItemSelector = '';
      if (shipmentType === 'Ocean') masterItemSelector = ':scope > Commodities > Commodity, :scope > Items > Item';
      else if (shipmentType === 'Air') masterItemSelector = ':scope > Items > Item';
      else if (shipmentType === 'Ground') masterItemSelector = ':scope > Items > Item';
      
      const rootDocumentItems = Array.from(rootElement.querySelectorAll(masterItemSelector));
      if (rootDocumentItems.length > 0) {
        rootDocumentItems.forEach(itemEl => {
          const outHouseWayBillNumberCheck = getText(itemEl, 'OutHouseWayBillNumber');
          if (outHouseWayBillNumberCheck && detailedHouseBillNumbers.has(outHouseWayBillNumberCheck)) {
              return;
          }

          let serialNum = '';
          let itemDescription = getText(itemEl, 'Description');
          let packageType = getText(itemEl, 'PackageType') || getAttr(itemEl, 'Package', 'Type') || '';
          const notesArr = [];
          
          const warehouseReceiptNumber = getText(itemEl, 'WarehouseReceiptNumber');
          const outMasterWayBillNumber = getText(itemEl, 'OutMasterWayBillNumber');
          const outHouseWayBillNumber = getText(itemEl, 'OutHouseWayBillNumber');

          const noteParts = [];
          if (warehouseReceiptNumber) noteParts.push(`RA: ${warehouseReceiptNumber}`);
          if (outMasterWayBillNumber) noteParts.push(`MBOL: ${outMasterWayBillNumber}`);
          if (outHouseWayBillNumber) noteParts.push(`HBOL: ${outHouseWayBillNumber}`);
          
          if (noteParts.length > 0) {
            notesArr.push(noteParts.join(' '));
          } else if (primaryBillForNotes) {
            notesArr.push(`${billTypeForNotes}: ${primaryBillForNotes}`);
          }

          const itemDocuments = parseDocuments(itemEl);

          if (shipmentType === 'Ocean') {
            serialNum = getText(itemEl, 'SerialNumber');
            const sealNum = getText(itemEl, 'PartNumber');
            if (serialNum) notesArr.push(`Container #: ${serialNum}`);
            if (sealNum) notesArr.push(`Seal #1: ${sealNum}`);
            if (!itemDescription && serialNum) itemDescription = `Container ${serialNum}`;
          } else if (shipmentType === 'Air') {
            serialNum = getText(itemEl, 'ULDNumber') || getText(itemEl, 'SerialNumber');
            if (serialNum) notesArr.push(`ULD/Serial #: ${serialNum}`);
            if (!itemDescription && serialNum) itemDescription = `ULD ${serialNum}`;
            if (!packageType && serialNum && getText(itemEl, 'ULDNumber')) packageType = 'ULD';
          } else if (shipmentType === 'Ground') {
            serialNum = getText(itemEl, 'SerialNumber');
            if (serialNum) notesArr.push(`Serial/Trailer #: ${serialNum}`);
            if (!itemDescription && serialNum) itemDescription = `Item ${serialNum}`;
          }
          if (!itemDescription) itemDescription = 'Cargo Item';

          const itemKey = `root_${serialNum || itemDescription}_${getText(itemEl, 'Pieces')}_${notesArr.join('')}`;
          if (!processedItems.has(itemKey)) {
            processedItems.add(itemKey);
            
            allCargoInfo.push({
              description: itemDescription,
              pieces: getText(itemEl, 'Pieces'),
              packageType: packageType,
              dimensions:
                `${formatNumberValue(getText(itemEl, 'Length'), 2)}x` +
                `${formatNumberValue(getText(itemEl, 'Width'), 2)}x` +
                `${formatNumberValue(getText(itemEl, 'Height'), 2)}` +
                `${getText(itemEl, 'MeasurementUnit') || getAttr(itemEl, 'Dimensions', 'Unit') || (shipmentType === 'Ocean' ? 'm' : 'cm')}`,
              partNumber: shipmentType === 'Ocean' ? getText(itemEl, 'PartNumber') : undefined,
              weight: `${formatNumberValue(getText(itemEl.querySelector('Weight'), '#text') || getText(itemEl, 'Weight'))} ${getAttr(itemEl, 'Weight', 'Unit') || 'kg'}`,
              volume: `${formatNumberValue(getText(itemEl.querySelector('Volume'), '#text') || getText(itemEl, 'Volume'), 2)} ${getAttr(itemEl, 'Volume', 'Unit') || (shipmentType === 'Ocean' ? 'm3' : 'cm3')}`,
              status: getText(itemEl, 'Status') || getText(rootElement, 'Status'),
              serialNumber: serialNum,
              notes: notesArr.join(' '),
              matchKey: serialNum || primaryBillForNotes,
              invoiceNumber: getText(itemEl, 'InvoiceNumber'),
              purchaseOrderNumber: getText(itemEl, 'PurchaseOrderNumber'),
              volumeWeight: `${formatNumberValue(getText(itemEl.querySelector('VolumeWeight'), '#text') || getText(itemEl, 'VolumeWeight'), 2)} ${getAttr(itemEl, 'VolumeWeight', 'Unit') || 'vkg'}`,
              quantity: getText(itemEl, 'Quantity') || getText(itemEl, 'Pieces'),
              lotNumber: getText(itemEl, 'LotNumber'),
              expirationDate: formatDate(getText(itemEl, 'ExpirationDate')),
              documents: itemDocuments.length > 0 ? itemDocuments : undefined,
            });
          }
        });
      } else if (layoutType === 'Master' || (!rootDocumentItems.length && !rootElement.querySelector('HouseShipments, HouseAirWaybills, HouseLandShipments'))) {
        allCargoInfo.push({
          description: getText(rootElement, 'DescriptionOfGoods') || `${shipmentType} Shipment ${primaryBillForNotes}`,
          pieces: getText(rootElement, 'TotalPieces'),
          packageType: getText(rootElement, 'ModeOfTransportation > Description') || 'Consolidation',
          dimensions: 'N/A',
          weight: `${formatNumberValue(getText(rootElement.querySelector('TotalWeight'), '#text'))} ${getAttr(rootElement, 'TotalWeight', 'Unit') || 'kg'}`,
          volume: `${formatNumberValue(getText(rootElement.querySelector('TotalVolume'), '#text'), 2)} ${getAttr(rootElement, 'TotalVolume', 'Unit') || (shipmentType === 'Ocean' ? 'm3' : 'cm3')}`,
          status: getText(rootElement, 'Status'),
          notes: `${billTypeForNotes}: ${primaryBillForNotes}`,
          matchKey: primaryBillForNotes,
          quantity: getText(rootElement, 'TotalPieces'),
          volumeWeight: `${formatNumberValue(getText(rootElement.querySelector('TotalVolumeWeight'), '#text'), 2)} ${getAttr(rootElement, 'TotalVolumeWeight', 'Unit') || 'vkg'}`,
        });
      }

      // 2. Process House Shipments (if the root document is a Master containing them)
      let houseShipmentSelector = '';
      let houseBillNumberField = 'Number';
      let houseBillTypeForNotes = '';

      if (shipmentType === 'Ocean') {
        houseShipmentSelector = 'HouseShipments > OceanShipment';
        houseBillNumberField = 'Number';
        houseBillTypeForNotes = 'HBL';
      } else if (shipmentType === 'Air') {
        houseShipmentSelector = 'HouseAirWaybills > AirShipment';
        houseBillNumberField = 'AirWaybillNumber';
        houseBillTypeForNotes = 'HAWB';
      } else if (shipmentType === 'Ground') {
        houseShipmentSelector = 'HouseLandShipments > LandShipment';
        houseBillNumberField = 'ProbillNumber';
        houseBillTypeForNotes = 'HProbill';
      }

      if (houseShipmentSelector && layoutType === 'Master') {
        const houseShipments = Array.from(rootElement.querySelectorAll(houseShipmentSelector));
        houseShipments.forEach(houseEl => {
          const houseNumber = getText(houseEl, houseBillNumberField) || getText(houseEl, 'Number');
          const houseNotesArr: string[] = [];
          if (extractedData.masterBillNumber) {
            const masterBillType = shipmentType === 'Air' ? 'MAWB' : shipmentType === 'Ground' ? 'MProbill' : 'MBOL';
            houseNotesArr.push(`${masterBillType}: ${extractedData.masterBillNumber}`);
          }
          if (houseNumber) houseNotesArr.push(`${houseBillTypeForNotes}: ${houseNumber}`);

          const houseLevelDocuments = parseDocuments(houseEl);
          const houseItemsSelector = shipmentType === 'Ocean' ? ':scope > Commodities > Commodity, :scope > Items > Item' : ':scope > Items > Item';
          const itemsInHouse = Array.from(houseEl.querySelectorAll(houseItemsSelector));

          if (itemsInHouse.length > 0) {
            itemsInHouse.forEach(itemInHouseEl => {
                let itemSerialNum = '';
                let itemDesc = getText(itemInHouseEl, 'Description');
                const itemPkgType = getText(itemInHouseEl, 'PackageType') || getAttr(itemInHouseEl, 'Package', 'Type') || '';
                const currentItemNotes = [...houseNotesArr];

                const warehouseReceiptNumber = getText(itemInHouseEl, 'WarehouseReceiptNumber');
                const outMasterWayBillNumber = getText(itemInHouseEl, 'OutMasterWayBillNumber');
                const outHouseWayBillNumber = getText(itemInHouseEl, 'OutHouseWayBillNumber');

                const noteParts = [];
                if (warehouseReceiptNumber) noteParts.push(`RA: ${warehouseReceiptNumber}`);
                if (outMasterWayBillNumber) noteParts.push(`MBOL: ${outMasterWayBillNumber}`);
                if (outHouseWayBillNumber) noteParts.push(`HBOL: ${outHouseWayBillNumber}`);
                
                if (noteParts.length > 0) {
                  if (currentItemNotes.length > 0) {
                    currentItemNotes.push(noteParts.join(' '));
                  } else {
                    currentItemNotes.push(noteParts.join(' '));
                  }
                }

                const itemSpecificDocuments = parseDocuments(itemInHouseEl);

                if (shipmentType === 'Ocean') {
                    itemSerialNum = getText(itemInHouseEl, 'SerialNumber');
                    if(itemSerialNum) currentItemNotes.push(`Container #: ${itemSerialNum}`);
                    if(!itemDesc && itemSerialNum) itemDesc = `Container ${itemSerialNum}`;
                } else if (shipmentType === 'Air') {
                    itemSerialNum = getText(itemInHouseEl, 'ULDNumber') || getText(itemInHouseEl, 'SerialNumber');
                    if(itemSerialNum) currentItemNotes.push(`ULD/Serial #: ${itemSerialNum}`);
                    if(!itemDesc && itemSerialNum) itemDesc = `ULD ${itemSerialNum}`;
                } else {
                    itemSerialNum = getText(itemInHouseEl, 'SerialNumber');
                    if(itemSerialNum) currentItemNotes.push(`Serial #: ${itemSerialNum}`);
                    if(!itemDesc && itemSerialNum) itemDesc = `Item ${itemSerialNum}`;
                }
                if(!itemDesc) itemDesc = 'Cargo Item in House Shipment';
                const uniqueKey = `house_${houseNumber}_${itemSerialNum || itemDesc}_${getText(itemInHouseEl, 'Pieces')}_${currentItemNotes.join(' ')}`;
                if (processedItems.has(uniqueKey)) {
                  return;
                }
                processedItems.add(uniqueKey);

                allCargoInfo.push({
                    description: itemDesc,
                    pieces: getText(itemInHouseEl, 'Pieces'),
                    packageType: itemPkgType,
                    dimensions:
                      `${formatNumberValue(getText(itemInHouseEl, 'Length'), 2)}x` +
                      `${formatNumberValue(getText(itemInHouseEl, 'Width'), 2)}x` +
                      `${formatNumberValue(getText(itemInHouseEl, 'Height'), 2)}` +
                      `${getText(itemInHouseEl, 'MeasurementUnit') || getAttr(itemInHouseEl, 'Dimensions', 'Unit') || (shipmentType === 'Ocean' ? 'm' : 'cm')}`,
                    weight: `${formatNumberValue(getText(itemInHouseEl.querySelector('Weight'), '#text') || getText(itemInHouseEl, 'Weight'))} ${getAttr(itemInHouseEl, 'Weight', 'Unit') || 'kg'}`,
                    volume: `${formatNumberValue(getText(itemInHouseEl.querySelector('Volume'), '#text') || getText(itemInHouseEl, 'Volume'), 2)} ${getAttr(itemInHouseEl, 'Volume', 'Unit') || (shipmentType === 'Ocean' ? 'm3' : 'cm3')}`,
                    status: getText(houseEl, 'Status'),
                    serialNumber: itemSerialNum,
                    notes: currentItemNotes.join(' '),
                    matchKey: itemSerialNum || houseNumber,
                    invoiceNumber: getText(itemInHouseEl, 'InvoiceNumber'),
                    purchaseOrderNumber: getText(itemInHouseEl, 'PurchaseOrderNumber'),
                    quantity: getText(itemInHouseEl, 'Quantity') || getText(itemInHouseEl, 'Pieces'),
                    documents: itemSpecificDocuments.length > 0 ? itemSpecificDocuments : (houseLevelDocuments.length > 0 ? houseLevelDocuments : undefined),
                });
            });
          } else {
            const description = getText(houseEl, 'DescriptionOfGoods') || `${houseBillTypeForNotes} ${houseNumber}`;
            const pieces = getText(houseEl, 'TotalPieces');
            const notes = houseNotesArr.join(' ');
            
            const uniqueKey = `house_summary_${houseNumber}_${description}_${pieces}_${notes}`;
            if (!processedItems.has(uniqueKey)) {
              processedItems.add(uniqueKey);
                allCargoInfo.push({
                description: description,
                pieces: pieces,
                packageType: 'Paquete',
                dimensions: 'N/A',
                weight: `${formatNumberValue(getText(houseEl.querySelector('TotalWeight'), '#text'))} ${getAttr(houseEl, 'TotalWeight', 'Unit') || 'kg'}`,
                volume: `${formatNumberValue(getText(houseEl.querySelector('TotalVolume'), '#text'), 2)} ${getAttr(houseEl, 'TotalVolume', 'Unit') || (shipmentType === 'Ocean' ? 'm3' : 'cm3')}`,
                status: getText(houseEl, 'Status'),
                notes: notes,
                matchKey: houseNumber,
                invoiceNumber: getText(houseEl, 'InvoiceNumber'),
                purchaseOrderNumber: getText(houseEl, 'PurchaseOrderNumber'),
                volumeWeight: `${formatNumberValue(getText(houseEl.querySelector('TotalVolumeWeight'), '#text'), 2)} ${getAttr(houseEl, 'TotalVolumeWeight', 'Unit') || 'vkg'}`,
                quantity: getText(houseEl, 'TotalPieces'),
                documents: houseLevelDocuments.length > 0 ? houseLevelDocuments : undefined,
              });
            }
          }
        });
      }
      
      // Agregar cargoInfo al extractedData
      extractedData.cargoInfo = allCargoInfo;
      
      // Agregar totals si están disponibles
      extractedData.totals = {
        pieces: getText(rootElement, 'TotalPieces'),
        weight: `${formatNumberValue(getText(rootElement.querySelector('TotalWeight'), '#text'))} ${getAttr(rootElement, 'TotalWeight', 'Unit') || 'kg'}`,
        volume: `${formatNumberValue(getText(rootElement.querySelector('TotalVolume'), '#text'), 2)} ${getAttr(rootElement, 'TotalVolume', 'Unit') || (shipmentType === 'Ocean' ? 'm3' : 'cm3')}`,
      };
    
    const hblGuids: string[] = [];
    
    // Buscar en cargoInfo los ownerGUIDs de documentos que probablemente sean HBLs
    if (extractedData.cargoInfo) {
      extractedData.cargoInfo.forEach(item => {
        if (item.documents) {
          item.documents.forEach(doc => {
            if (doc.ownerGUID && !hblGuids.includes(doc.ownerGUID)) {
              hblGuids.push(doc.ownerGUID);
            }
          });
        }
      });
    }
    
    // También buscar en documentos principales
    if (extractedData.documents) {
      extractedData.documents.forEach(doc => {
        if (doc.ownerGUID && !hblGuids.includes(doc.ownerGUID)) {
          hblGuids.push(doc.ownerGUID);
        }
      });
    }
    
    console.log('📋 Extracted HBL GUIDs for attachment fetching:', hblGuids);
    
    setState(prev => ({
      ...prev,
      rawXml: xmlData,
      loading: false,
      parsedShipmentData: extractedData,
      countryInfo: countryName && trackingId ? {
        name: countryName,
        trackingId: trackingId
      } : null,
    }));

    // Llamar fetchAttachments con el GUID principal y todos los GUIDs de HBLs
    await fetchAttachments(guid, hblGuids);

  } catch (err: unknown) {
    setState(prev => ({
      ...prev,
      loading: false,
      error: err instanceof Error ? err.message : "Error desconocido al obtener datos",
      parsedShipmentData: null,
    }));
  }
}, [fetchAttachments]);

  
  const handleDownload = async (attachment: AttachmentInfo) => {
    try {
      console.log('🔽 Iniciando descarga de:', {
        name: attachment.name,
        identifier: attachment.identifier,
        ownerGUID: attachment.ownerGUID,
        ownerType: attachment.ownerType
      });
      
      // CAMBIO CRÍTICO: Usar el ownerGUID del attachment específico, no el shipmentGuid principal
      const url = new URL('/api/livetrack', window.location.origin);
      url.searchParams.append('guid', attachment.ownerGUID); // <-- USAR OWNER GUID
      url.searchParams.append('download', attachment.identifier);
      
      console.log('🔗 URL de descarga:', url.toString());
      
      const response = await fetch(url.toString(), {
        cache: 'no-store',
      });
      
      if (!response.ok) {
        console.error('❌ Error en respuesta:', {
          status: response.status,
          statusText: response.statusText,
          url: url.toString()
        });
        throw new Error(`Error al descargar: ${response.status}`);
      }
  
      const blob = await response.blob();
      console.log('📦 Blob recibido:', blob.size, 'bytes');
      
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      
      const contentDisposition = response.headers.get('Content-Disposition');
      let filename = attachment.name;
      
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="(.+)"/);
        if (filenameMatch) {
          filename = filenameMatch[1];
        }
      }
      
      if (!filename.includes('.') && attachment.extension) {
        filename += `.${attachment.extension}`;
      }
      
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
      
      console.log('✅ Descarga completada:', filename);
      
    } catch (error) {
      console.error('❌ Error en descarga:', error);
      alert(`Error al descargar el archivo: ${error instanceof Error ? error.message : 'Error desconocido'}`);
    }
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedGuid = shipmentGuid.trim();
    if (!trimmedGuid) {
      setState(prev => ({ ...prev, error: "Por favor ingrese un GUID válido", searched: true, parsedShipmentData: null, rawXml: null }));
      return;
    }
    fetchShipmentData(trimmedGuid);
  };

  const handleRetry = () => {
    if (shipmentGuid.trim()) {
      fetchShipmentData(shipmentGuid.trim());
    }
  };
  

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 dark:from-gray-900 dark:to-slate-800 font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="mb-8 text-center">
          <FiAnchor className="mx-auto h-12 w-12 text-blue-600 dark:text-blue-400 mb-3" />
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
            Shipment Tracking
          </h1>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
            Enter the tracking number (GUID) exactly as you received it.
          </p>
        </div>

        <form onSubmit={handleSearch} className="mb-8">
          <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="text"
              value={shipmentGuid}
              onChange={(e) => setShipmentGuid(e.target.value)}
              placeholder="Ejemplo: ABC123-456-DEF"
              className="flex-grow px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
              aria-label="Número de seguimiento"
              required
            />
            <button
              type="submit"
              disabled={state.loading}
              className="inline-flex items-center justify-center px-5 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <FiSearch className="-ml-1 mr-2 h-5 w-5" />
              {state.loading ? "Buscando..." : "Buscar"}
            </button>
          </div>
        </form>

        {state.error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md dark:bg-red-900/50 dark:border-red-700 dark:text-red-300 flex items-center justify-between max-w-lg mx-auto">
            <div className="flex items-center">
              <FiXCircle className="h-5 w-5 mr-3 flex-shrink-0" />
              <span className="break-words">{state.error}</span>
            </div>
            <button onClick={handleRetry} className="ml-4 text-sm font-medium text-red-800 hover:text-red-600 dark:text-red-300 dark:hover:text-red-200 flex items-center">
              <FiRefreshCw className="h-4 w-4 mr-1" /> Reintentar
            </button>
          </div>
        )}

        {state.loading ? (
          <div className="flex justify-center items-center py-10 text-center">
            <svg className="animate-spin h-6 w-6 text-blue-600 dark:text-blue-400 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="text-gray-600 dark:text-gray-400 text-base font-medium">Consultando estado del envío...</span>
          </div>
            ) : state.parsedShipmentData ? (
              <>
                <ShipmentDisplay 
                  data={state.parsedShipmentData} 
                  attachments={state.attachments || undefined} // <-- CAMBIO: Pasar TODOS los attachments
                  onDownload={handleDownload}
                  countryInfo={state.countryInfo}
                />
                <div className="mt-6">
                  <AttachmentsDisplay 
                    attachments={state.attachments?.filter(att => 
                      // Solo mostrar en la sección general los que NO están asociados a HBLs
                      !state.parsedShipmentData?.cargoInfo?.some(item => 
                        item.documents?.some(doc => doc.ownerGUID === att.ownerGUID)
                      )
                    ) || null}
                    loading={state.loadingAttachments}
                    onDownload={handleDownload}
                  />
                </div>
              </>
        ) : state.searched && !state.loading && !state.error && !state.rawXml && !state.parsedShipmentData ? (
          <div className="text-center py-10 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 max-w-lg mx-auto">
            <FiInfo className="mx-auto h-10 w-10 text-gray-400 dark:text-gray-500" />
            <h3 className="mt-2 text-base font-medium text-gray-900 dark:text-gray-100">No se encontraron resultados para el GUID proporcionado.</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Verifique que el GUID sea correcto e inténtelo de nuevo.
            </p>
          </div>
        ) : state.searched && state.rawXml && !state.parsedShipmentData && !state.error ? (
           <div className="text-center py-10 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 max-w-lg mx-auto">
            <FiInfo className="mx-auto h-10 w-10 text-gray-400 dark:text-gray-500" />
            <h3 className="mt-2 text-base font-medium text-gray-900 dark:text-gray-100">No se encontraron resultados detallados.</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              El GUID podría no existir o no tener información detallada disponible.
            </p>
          </div>
        ) : null}
      </div>
    </main>
  );
};

export default LiveTrack;