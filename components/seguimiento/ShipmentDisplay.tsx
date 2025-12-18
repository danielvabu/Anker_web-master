import React, { useState } from 'react'; // Import useState
import { FiChevronDown, FiChevronUp } from 'react-icons/fi'; // For expand/collapse icons
import AttachmentsDisplay from './AttachmentsDisplay';

// ... (keep existing ParsedShipmentData interface and other interfaces)

interface DocumentInfo { 
  name?: string;
  ownerGUID?: string;
  identifier?: string;
}

interface CargoItem {
  description?: string;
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
  serialNumber?: string;
  notes?: string;
  lotNumber?: string;
  expirationDate?: string;
  status?: string;
  matchKey?: string;
  documents?: DocumentInfo[];
}

interface ParsedShipmentData {
  shipmentNumber?: string;
  shipmentType?: 'Ocean' | 'Air' | 'Ground' | 'Unknown';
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
    owner?: string; // e.g., "SH : GLNL25044072"
    ownerType?: string; // e.g., "SH"
    ownerNumber?: string; // e.g., "HBL 2", "GLNL25044072"
    ownerGUID?: string; // e.g., "a693ee47-ed5a-47e1-aca6-7e3fa973464b"
    location?: string;
    details?: string;
  }>;
  masterBillNumber?: string;
  houseBillNumber?: string; // This can be MBOL or HBL depending on context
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
    originLocation?: string;
    destinationLocation?: string;
    departureDateTime?: string;
    arrivalDateTime?: string;
    carrierName?: string;
    transportId?: string; // Generic: Vessel/Voyage, Flight No, Truck No/Probill
    vesselName?: string; // Specific to Ocean
    voyageNumber?: string; // Specific to Ocean
    flightNumber?: string; // Specific to Air
    placeOfDelivery?: string;
    exportCarrier?: {
      name?: string;
      phone?: string;
    };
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
    serialNumber?: string; // e.g., Container number
    notes?: string; // e.g., MBOL, HBL, Container #, Seal #
    lotNumber?: string;
    expirationDate?: string;
    status?: string; // Status specific to this cargo item/HBL
    matchKey?: string; // Key to match with event.owner (e.g., HBL number, Container number)
    documents?: DocumentInfo[]; // <-- ADD THIS LINE
  }>;
  totals?: {
    pieces?: string;
    weight?: string;
    volume?: string;
  };
  paymentDate?: string;
  fechaDisponibilidadBodega?: string;
  pickedUp?: boolean; // Add this line
  documents?: DocumentInfo[]; // <-- ADD THIS LINE (for root/main shipment documents)
  hasHouseShipments?: boolean; // <-- new flag to hide general events when house shipments exist
}

interface ShipmentDisplayProps {
  data: ParsedShipmentData;
  attachments?: AttachmentInfo[]; // Add this prop
  onDownload?: (attachment: AttachmentInfo) => void; // Add this prop
  countryInfo?: {
    name: string;
    trackingId: string;
  } | null;
}

// Add AttachmentInfo interface if not already imported
interface AttachmentInfo {
  name: string;
  extension: string;
  isImage: boolean;
  ownerType: string;
  ownerGUID: string;
  identifier: string;
}

const Section: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({ title, children, className }) => (
  <div className={`mb-6 p-4 sm:p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 ${className}`}>
    <h2 className="text-xl sm:text-2xl font-semibold text-blue-700 dark:text-blue-400 mb-4 pb-2 border-b border-gray-300 dark:border-gray-600">{title}</h2>
    {children}
  </div>
);

const DetailItem: React.FC<{ label: string; value?: string | string[] | null | React.ReactNode; className?: string }> = ({ label, value, className }) => {
  if (value === undefined || value === null || value === '' || (Array.isArray(value) && value.length === 0)) {
    return null;
  }
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-2 items-start ${className}`}>
      <span className="font-semibold text-gray-700 dark:text-gray-300">{label}:</span>
      <div className="sm:col-span-2 text-gray-600 dark:text-gray-400">
        {Array.isArray(value) ?
          value.map((v, i) => <div key={i}>{typeof v === 'string' && v.includes('\n') ? v.split('\n').map((line, j) => <span key={j} className="block">{line}</span>) : v}</div>) :
          (typeof value === 'string' && value.includes('\n') ? value.split('\n').map((line, j) => <span key={j} className="block">{line}</span>) : value)
        }
      </div>
    </div>
  );
};

const AddressDisplay: React.FC<{ data?: { name?: string; address?: { street?: string[]; city?: string; country?: string; contactPhone?: string; }; phone?: string; }; title?: string }> = ({ data, title }) => {
  if (!data || (!data.name && !data.address && !data.phone)) return null;

  const { name, address, phone } = data;
  const hasContent = name || (address && (address.street?.length || address.city || address.country || address.contactPhone)) || phone;

  if (!hasContent) return null;

  return (
    <div className="py-2">
      {title && <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-1">{title}</h3>}
      {name && <p className="font-medium text-gray-800 dark:text-gray-200">{name}</p>}
      {address?.street?.map((line, index) => <p key={index} className="text-gray-600 dark:text-gray-400">{line}</p>)}
      {(address?.city || address?.country) && (
        <p className="text-gray-600 dark:text-gray-400">
          {address.city}{address.city && address.country ? ', ' : ''}{address.country}
        </p>
      )}
      {(address?.contactPhone || phone) && <p className="text-gray-600 dark:text-gray-400">Tel.: {address?.contactPhone || phone}</p>}
    </div>
  );
};

const MAGAYA_DOC_BASE_URL = "https://transtrack.magaya.net/TransTracking/";

const DocumentLink: React.FC<{ doc: DocumentInfo; trackingId?: string }> = ({ doc, trackingId }) => {
  if (!doc.ownerGUID || !doc.identifier || !trackingId) return null;
  // Construct the URL using the dynamic tracking ID
  const url = `${MAGAYA_DOC_BASE_URL}?ID=${trackingId}&SH=${doc.ownerGUID}&TYPE=DOC&SDID=${doc.identifier}`;
  
  console.log('🔗 Generated document URL:', url);
  
  return (
    <li className="py-1">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 hover:underline"
        title={`Open document: ${doc.name}`}
      >
        {doc.name || 'View Document'}
      </a>
    </li>
  );
};

const DocumentList: React.FC<{ documents?: DocumentInfo[]; listTitle?: string; className?: string; trackingId?: string }> = ({ documents, listTitle, className, trackingId }) => {
  if (!documents || documents.length === 0) {
    return null;
  }
  return (
    <div className={`mt-3 ${className}`}>
      {listTitle && <h5 className="font-medium text-md text-gray-700 dark:text-gray-300 mb-1">{listTitle}</h5>}
      <ul className="list-disc list-inside pl-2">
        {documents.map((doc, index) => (
          <DocumentLink key={`${doc.identifier}-${index}-${doc.ownerGUID}`} doc={doc} trackingId={trackingId} />
        ))}
      </ul>
    </div>
  );
};

const ShipmentDisplay: React.FC<ShipmentDisplayProps> = ({ data, attachments, onDownload, countryInfo }) => {
  const [openItems, setOpenItems] = useState<Record<number, boolean>>({});
  if (!data) return null;

  const trackingId = countryInfo?.trackingId;
  
  console.log('🌍 ShipmentDisplay Country Info:', countryInfo);
  console.log('🔗 Using Tracking ID for document links:', trackingId);

  const allEvents = data.events || [];

  // Debug: Log all attachments when component loads
  console.log('=== ALL ATTACHMENTS ===');
  attachments?.forEach((att, index) => {
    console.log(`Attachment ${index}:`, {
      name: att.name,
      ownerGUID: att.ownerGUID,
      ownerType: att.ownerType,
      identifier: att.identifier
    });
  });
  console.log('======================');

  // Helper function to get attachments for a specific HBL by ownerGUID
const getAttachmentsForHBL = (ownerGUID?: string): AttachmentInfo[] => {
  if (!attachments || !ownerGUID) {
    console.log('No attachments or ownerGUID provided:', { attachments: !!attachments, ownerGUID });
    return [];
  }
  
  console.log(`=== FILTERING ATTACHMENTS FOR ownerGUID: ${ownerGUID} ===`);
  console.log('All available attachments:', attachments.map(att => ({
    name: att.name,
    ownerGUID: att.ownerGUID,
    identifier: att.identifier
  })));
  
  const filtered = attachments.filter(att => {
    const matches = att.ownerGUID === ownerGUID;
    console.log(`Attachment "${att.name}" (${att.ownerGUID}) matches ${ownerGUID}: ${matches}`);
    return matches;
  });
  
  console.log(`Found ${filtered.length} attachments for ownerGUID: ${ownerGUID}`);
  console.log('Filtered attachments:', filtered.map(att => att.name));
  console.log('=======================================================');
  
  return filtered;
};

  // Enhanced function to find ownerGUID for HBL
  const findOwnerGUIDForHBL = (item: CargoItem, itemIndex?: number): string | undefined => {
    console.log(`\n=== FINDING OWNER GUID FOR ITEM ${itemIndex !== undefined ? itemIndex + 1 : 'UNKNOWN'} ===`);
    console.log('Item details:', {
      notes: item.notes,
      matchKey: item.matchKey,
      documents: item.documents?.map((d: DocumentInfo) => ({ name: d.name, ownerGUID: d.ownerGUID }))
    });

    // Method 1: Direct from item documents
    if (item.documents?.[0]?.ownerGUID) {
      console.log(`✅ Found ownerGUID from item documents: ${item.documents[0].ownerGUID}`);
      return item.documents[0].ownerGUID;
    }

    // Method 1.5: Sequential HBL mapping - NEW CRITICAL METHOD
    // Create mapping between HBL sequential numbers and their actual GUIDs
    if (itemIndex !== undefined && data.events) {
      const sequentialLabel = `HBL ${itemIndex + 1}`;
      console.log(`🔍 Looking for sequential HBL label: ${sequentialLabel}`);
      
      // Find event that has this sequential ownerNumber
      const matchingEvent = data.events.find(event => 
        event.ownerNumber === sequentialLabel
      );
      
      if (matchingEvent?.ownerGUID) {
        console.log(`✅ Found ownerGUID from sequential HBL mapping "${sequentialLabel}": ${matchingEvent.ownerGUID}`);
        return matchingEvent.ownerGUID;
      } else {
        console.log(`❌ No event found for sequential label "${sequentialLabel}"`);
      }

      // Also try variations like "HBL15465465" pattern (might be HBL + some ID)
      const hblPatternEvents = data.events.filter(event => 
        event.ownerNumber?.startsWith('HBL') && 
        event.ownerNumber !== sequentialLabel
      );
      
      if (hblPatternEvents.length > 0) {
        // Sort by ownerNumber to get consistent ordering
        hblPatternEvents.sort((a, b) => (a.ownerNumber || '').localeCompare(b.ownerNumber || ''));
        
        // Try to match by position - if this is the first item, take the first HBL pattern
        if (itemIndex < hblPatternEvents.length) {
          const mappedEvent = hblPatternEvents[itemIndex];
          console.log(`✅ Found ownerGUID from HBL pattern mapping (position ${itemIndex}): ${mappedEvent.ownerGUID} for ownerNumber "${mappedEvent.ownerNumber}"`);
          return mappedEvent.ownerGUID;
        }
      }
    }

    // Method 2: Extract HBL number from notes and find in attachments
    if (item.notes) {
      const hblMatch = item.notes.match(/HBL:\s*([^\s|]+)/);
      if (hblMatch) {
        const hblNumber = hblMatch[1].trim();
        console.log(`📝 Extracted HBL number: ${hblNumber}`);
        
        // Find attachment with matching ownerType that might be associated with this HBL
        const matchingAttachment = attachments?.find(att => {
          // Check if attachment name or ownerType contains the HBL number
          const nameMatches = att.name?.includes(hblNumber);
          const ownerTypeMatches = att.ownerType?.includes(hblNumber);
          console.log(`Checking attachment "${att.name}" for HBL ${hblNumber}:`, {
            nameMatches,
            ownerTypeMatches,
            attName: att.name,
            attOwnerType: att.ownerType
          });
          return nameMatches || ownerTypeMatches;
        });
        
        if (matchingAttachment) {
          console.log(`✅ Found matching attachment for HBL ${hblNumber}: ${matchingAttachment.ownerGUID}`);
          return matchingAttachment.ownerGUID;
        } else {
          console.log(`❌ No matching attachment found for HBL ${hblNumber}`);
        }
      }

      // Also check for other bill types
      const otherBillMatch = item.notes.match(/(MBOL|HAWB|MAWB|HBOL):\s*([^\s|]+)/);
      if (otherBillMatch) {
        const billNumber = otherBillMatch[2].trim();
        console.log(`📝 Extracted other bill number: ${billNumber}`);
        
        const matchingAttachment = attachments?.find(att => {
          const nameMatches = att.name?.includes(billNumber);
          const ownerTypeMatches = att.ownerType?.includes(billNumber);
          console.log(`Checking attachment "${att.name}" for bill ${billNumber}:`, {
            nameMatches,
            ownerTypeMatches
          });
          return nameMatches || ownerTypeMatches;
        });
        
        if (matchingAttachment) {
          console.log(`✅ Found matching attachment for bill ${billNumber}: ${matchingAttachment.ownerGUID}`);
          return matchingAttachment.ownerGUID;
        } else {
          console.log(`❌ No matching attachment found for bill ${billNumber}`);
        }
      }
    }

    // Method 3: Use matchKey to find in attachments
    if (item.matchKey && attachments) {
      console.log(`🔑 Looking for matchKey: ${item.matchKey}`);
      
      const matchingAttachment = attachments.find(att => {
        const nameMatches = att.name?.includes(item.matchKey!);
        const ownerTypeMatches = att.ownerType?.includes(item.matchKey!);
        console.log(`Checking attachment "${att.name}" for matchKey ${item.matchKey}:`, {
          nameMatches,
          ownerTypeMatches
        });
        return nameMatches || ownerTypeMatches;
      });
      
      if (matchingAttachment) {
        console.log(`✅ Found matching attachment for matchKey ${item.matchKey}: ${matchingAttachment.ownerGUID}`);
        return matchingAttachment.ownerGUID;
      } else {
        console.log(`❌ No matching attachment found for matchKey ${item.matchKey}`);
      }
    }

    // Method 4: Try to find in main shipment documents by name matching
    if (item.matchKey && data.documents) {
      console.log(`📋 Checking main shipment documents for matchKey: ${item.matchKey}`);
      const matchingDoc = data.documents.find(doc => 
        doc.name?.includes(item.matchKey!) || 
        item.matchKey!.includes(doc.name || '')
      );
      if (matchingDoc?.ownerGUID) {
        console.log(`✅ Found ownerGUID from main documents: ${matchingDoc.ownerGUID}`);
        return matchingDoc.ownerGUID;
      } else {
        console.log(`❌ No matching document found in main shipment documents`);
      }
    }

    // Method 5: Search by OwnerNumber in events
    if (item.matchKey && data.events) {
      console.log(`🎯 Searching events by OwnerNumber for matchKey: ${item.matchKey}`);
      
      const matchingEvent = data.events.find(event => {
        const ownerNumberMatches = event.ownerNumber === item.matchKey;
        const ownerNumberContains = event.ownerNumber?.includes(item.matchKey!) || item.matchKey!.includes(event.ownerNumber || '');
        
        console.log(`Checking event with ownerNumber "${event.ownerNumber}" for matchKey ${item.matchKey}:`, {
          ownerNumberMatches,
          ownerNumberContains,
          eventOwnerGUID: event.ownerGUID
        });
        
        return ownerNumberMatches || ownerNumberContains;
      });
      
      if (matchingEvent?.ownerGUID) {
        console.log(`✅ Found ownerGUID from events by OwnerNumber: ${matchingEvent.ownerGUID}`);
        return matchingEvent.ownerGUID;
      } else {
        console.log(`❌ No matching event found by OwnerNumber`);
      }
    }

    // Method 6: Search by notes content in events
    if (item.notes && data.events) {
      console.log(`📝 Searching events by notes content: ${item.notes}`);
      
      // Extract potential identifiers from notes
      const noteIdentifiers = [];
      
      // Look for HBL, MBOL, etc.
      const billMatches = item.notes.match(/(HBL|MBOL|HAWB|MAWB|HBOL):\s*([^\s|,]+)/g);
      if (billMatches) {
        billMatches.forEach(match => {
          const parts = match.split(':');
          if (parts.length > 1) {
            noteIdentifiers.push(parts[1].trim());
          }
        });
      }
      
      // Look for standalone identifiers (alphanumeric strings)
      const standaloneMatches = item.notes.match(/\b[A-Z0-9]{3,}\b/g);
      if (standaloneMatches) {
        noteIdentifiers.push(...standaloneMatches);
      }
      
      console.log(`Extracted identifiers from notes:`, noteIdentifiers);
      
      for (const identifier of noteIdentifiers) {
        const matchingEvent = data.events.find(event => {
          const ownerNumberMatches = event.ownerNumber === identifier;
          const ownerNumberContains = event.ownerNumber?.includes(identifier) || identifier.includes(event.ownerNumber || '');
          
          return ownerNumberMatches || ownerNumberContains;
        });
        
        if (matchingEvent?.ownerGUID) {
          console.log(`✅ Found ownerGUID from events by notes identifier "${identifier}": ${matchingEvent.ownerGUID}`);
          return matchingEvent.ownerGUID;
        }
      }
      
      console.log(`❌ No matching events found by notes identifiers`);
    }

    console.log(`❌ No ownerGUID found for item`);
    console.log('===================================\n');
    return undefined;
  };

  const toggleItem = (index: number) => {
    setOpenItems(prev => ({ ...prev, [index]: !prev[index] }));
  };

  // Helper to get shipment type specific labels
  const getShipmentTypeLabel = (type: ParsedShipmentData['shipmentType']) => {
    switch (type) {
      case 'Ocean': return 'Ocean Shipment';
      case 'Air': return 'Air Shipment';
      case 'Ground': return 'Ground Shipment';
      default: return 'Shipment';
    }
  };

  const getMasterBillLabel = (type: ParsedShipmentData['shipmentType']) => {
    switch (type) {
      case 'Ocean': return 'MBOL';
      case 'Air': return 'MAWB';
      case 'Ground': return 'Master Probill';
      default: return 'Master Document';
    }
  };

  const getHouseBillLabel = (type: ParsedShipmentData['shipmentType']) => {
    switch (type) {
      case 'Ocean': return 'HBL (Main)';
      case 'Air': return 'HAWB (Main)';
      case 'Ground': return 'House Probill (Main)';
      default: return 'House Document (Main)';
    }
  };

  return (
    <div className="space-y-6">
      <Section title="Main Shipment Information">
        <DetailItem label={getShipmentTypeLabel(data.shipmentType)} value={data.shipmentNumber} />
        <DetailItem label="Creation Date" value={data.createdOn} />
        <DetailItem label="Created By" value={data.createdByName} />
        <DetailItem label="Overall Status" value={data.status} />
        <DetailItem label="Direction (Flow)" value={data.direction} />
        <AddressDisplay data={{ name: data.issuedByName, address: data.issuedByAddress }} title="Issued By" />
      </Section>

      {data.routeInfo && (
        <Section title="Route Information">
          <DetailItem label={data.shipmentType === 'Air' ? "Origin Airport" : data.shipmentType === 'Ground' ? "Place of Origin" : "Port of Loading"} value={data.routeInfo.originLocation} />
          <DetailItem label="Estimated Departure Date/Time" value={data.routeInfo.departureDateTime} />
          
          {data.shipmentType === 'Ocean' && data.routeInfo.vesselName && <DetailItem label="Vessel Name" value={data.routeInfo.vesselName} />}
          {data.shipmentType === 'Ocean' && data.routeInfo.voyageNumber && <DetailItem label="Voyage Number" value={data.routeInfo.voyageNumber} />}
          {data.shipmentType === 'Air' && data.routeInfo.flightNumber && <DetailItem label="Flight Number" value={data.routeInfo.flightNumber} />}
          {data.routeInfo.transportId && 
           (data.shipmentType === 'Ground' || (data.shipmentType === 'Ocean' && !data.routeInfo.vesselName && !data.routeInfo.voyageNumber) || (data.shipmentType === 'Air' && !data.routeInfo.flightNumber)) &&
           <DetailItem label={data.shipmentType === 'Ground' ? "Transport ID (Probill/Truck)" : "Transport ID"} value={data.routeInfo.transportId} />
          }
          
          <DetailItem label={data.shipmentType === 'Air' ? "Destination Airport" : data.shipmentType === 'Ground' ? "Place of Destination" : "Port of Discharge"} value={data.routeInfo.destinationLocation} />
          <DetailItem label="Estimated Arrival Date/Time" value={data.routeInfo.arrivalDateTime} />
          
          <DetailItem label="Final Place of Delivery" value={data.routeInfo.placeOfDelivery} />
          <AddressDisplay data={{ name: data.routeInfo.carrierName || data.routeInfo.exportCarrier?.name, phone: data.routeInfo.exportCarrier?.phone }} title={data.shipmentType === 'Air' ? "Airline" : data.shipmentType === 'Ground' ? "Ground Carrier" : "Shipping Line / Carrier"} />
        </Section>
      )}

      <Section title="Additional General Information">
        {/* Display masterBillNumber if it exists and is different from shipmentNumber OR if it's a House layout */}
        {(data.masterBillNumber && (data.masterBillNumber !== data.shipmentNumber || (data.cargoInfo && data.cargoInfo.some(ci => ci.matchKey && ci.matchKey !== data.masterBillNumber)))) &&
          <DetailItem label={getMasterBillLabel(data.shipmentType)} value={data.masterBillNumber} />
        }
        {/* Display houseBillNumber if it exists and is different from shipmentNumber */}
        {(data.houseBillNumber && data.houseBillNumber !== data.shipmentNumber) && 
          <DetailItem label={getHouseBillLabel(data.shipmentType)} value={data.houseBillNumber} />
        }
        <DetailItem label="Booking Number" value={data.bookingNumber} />
        <DetailItem label="Place of Execution" value={data.executedPlace} />
        <DetailItem label="Declared Value" value={data.totalValue} />
        <DetailItem label="General Goods Description" value={data.descriptionOfGoods} />
      </Section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Section title="Shipper Information" className="md:col-span-1">
          <AddressDisplay data={data.shipper} />
        </Section>
        <Section title="Consignee Information" className="md:col-span-1">
          <AddressDisplay data={data.consignee} />
        </Section>
        <Section title="Notify Party Information" className="md:col-span-1">
          <AddressDisplay data={data.notifyParty} />
        </Section>
        <Section title="Destination Agent Information" className="md:col-span-1">
          <AddressDisplay data={data.destinationAgent} />
        </Section>
      </div>

      {/* MODIFIED COMBINED SECTION FOR CARGO AND TRACKING */}
      <Section title="Cargo & Tracking Information">
        {data.cargoInfo && data.cargoInfo.length > 0 ? (
          (() => {
            // First pass: generate all titles and track duplicates
            const itemData: Array<{
              item: typeof data.cargoInfo[0];
              index: number;
              title: string;
              ownerGUID?: string;
              attachments: AttachmentInfo[];
              events: typeof allEvents;
            }> = [];
            
            const titleCounts: Record<string, number> = {};
            
            // Process each cargo item
            data.cargoInfo.forEach((item, index) => {
              const itemMatchKey = item.matchKey;
              
              // Get attachments for this specific HBL item using enhanced function
              const itemOwnerGUID = findOwnerGUIDForHBL(item, index);
              const itemAttachments = getAttachmentsForHBL(itemOwnerGUID);
              
              // Enhanced event filtering using ownerGUID
              const associatedEvents = itemOwnerGUID 
                ? allEvents.filter(event => event.ownerGUID === itemOwnerGUID)
                : (itemMatchKey 
                    ? allEvents.filter(event => {
                        const ownerNumber = event.owner?.split(' : ')[1]?.trim();
                        return ownerNumber && ownerNumber === itemMatchKey;
                      })
                    : []);
              
              console.log(`Item ${index}:`, {
                notes: item.notes,
                matchKey: item.matchKey,
                ownerGUID: itemOwnerGUID,
                attachmentsCount: itemAttachments.length,
                attachments: itemAttachments.map(att => ({ name: att.name, ownerGUID: att.ownerGUID })),
                associatedEventsCount: associatedEvents.length,
                eventOwners: associatedEvents.map(e => e.owner)
              });
              
              // Generate item title with enhanced priority logic
              let itemTitle = '';
              
              // Priority 1: Use OwnerNumber from associated events (e.g., "HBL 1", "HBL 2", custom codes)
              if (associatedEvents.length > 0) {
                const eventWithOwnerNumber = associatedEvents.find(event => event.owner);
                if (eventWithOwnerNumber && eventWithOwnerNumber.owner) {
                  const ownerNumber = eventWithOwnerNumber.owner.split(' : ')[1]?.trim();
                  if (ownerNumber) {
                    itemTitle = ownerNumber;
                  }
                }
              }
              
              // Priority 2: Use notes if they contain shipment numbers (HBL, MBOL, etc.) - fallback
              if (!itemTitle && item.notes && (item.notes.includes('HBL:') || item.notes.includes('MBOL:') || item.notes.includes('HAWB:') || item.notes.includes('MAWB:') || item.notes.includes('HBOL:'))) {
                // Extract specific shipment number based on priority
                let shipmentNumber = '';
                // Priority order: HBOL > HBL > HAWB > MBOL > MAWB > RA
                if (item.notes.includes('HBOL:')) {
                  const match = item.notes.match(/HBOL:\s*([^\s|]+)/);
                  if (match) shipmentNumber = `HBOL: ${match[1]}`;
                } else if (item.notes.includes('HBL:')) {
                  const match = item.notes.match(/HBL:\s*([^\s|]+)/);
                  if (match) shipmentNumber = `HBL: ${match[1]}`;
                } else if (item.notes.includes('HAWB:')) {
                  const match = item.notes.match(/HAWB:\s*([^\s|]+)/);
                  if (match) shipmentNumber = `HAWB: ${match[1]}`;
                } else if (item.notes.includes('MBOL:')) {
                  const match = item.notes.match(/MBOL:\s*([^\s|]+)/);
                  if (match) shipmentNumber = `MBOL: ${match[1]}`;
                } else if (item.notes.includes('MAWB:')) {
                  const match = item.notes.match(/MAWB:\s*([^\s|]+)/);
                  if (match) shipmentNumber = `MAWB: ${match[1]}`;
                }
                
                if (shipmentNumber) {
                  itemTitle = shipmentNumber;
                }
              }
              // Priority 3: Use serial number (Container, ULD, Trailer)
              else if (!itemTitle && item.serialNumber) {
                let serialLabel = 'Serial/Container';
                if (data.shipmentType === 'Ocean') serialLabel = 'Container';
                else if (data.shipmentType === 'Air') serialLabel = 'ULD/Serial';
                else if (data.shipmentType === 'Ground') serialLabel = 'Trailer/Serial';
                itemTitle = `${serialLabel} ${item.serialNumber}`;
              }
              // Priority 4: Use matchKey if available
              else if (!itemTitle && item.matchKey) {
                itemTitle = item.matchKey;
              }
              // Priority 5: If no identifying info, show a simplified description (first few words)
              else if (!itemTitle && item.description && item.description !== 'Master Cargo Item' && !item.description.startsWith('Master Shipment') && !item.description.startsWith('Ocean Shipment') && !item.description.startsWith('Air Shipment') && !item.description.startsWith('Land Shipment')) {
                // Show only first 3-4 words of description to keep it concise
                const shortDescription = item.description.split(/[,\s]+/).slice(0, 3).join(' ');
                itemTitle = `${shortDescription}${item.description.split(/[,\s]+/).length > 3 ? '...' : ''}`;
              }
              
              // Final fallback if no title was generated
              if (!itemTitle) {
                itemTitle = `Cargo Item ${index + 1}`;
              }
              
              // Check if we already have an item with the same ownerGUID
              const existingItemIndex = itemData.findIndex(existing => 
                existing.ownerGUID && itemOwnerGUID && existing.ownerGUID === itemOwnerGUID
              );
              
              if (existingItemIndex !== -1 && itemOwnerGUID) {
                // Merge with existing item instead of creating duplicate
                const existingItem = itemData[existingItemIndex];
                console.log(`🔄 Merging item ${index} with existing item at index ${existingItemIndex} (same ownerGUID: ${itemOwnerGUID})`);
                
                // Combine pieces, weight, volume, quantity if they are numeric
                const combinePieces = (existing: string | undefined, current: string | undefined) => {
                  const existingNum = parseFloat(existing || '0');
                  const currentNum = parseFloat(current || '0');
                  if (!isNaN(existingNum) && !isNaN(currentNum)) {
                    return (existingNum + currentNum).toString();
                  }
                  return existing || current;
                };
                
                // Create merged item
                const mergedItem = {
                  ...existingItem.item,
                  pieces: combinePieces(existingItem.item.pieces, item.pieces),
                  weight: combinePieces(existingItem.item.weight?.replace(/[^\d.-]/g, ''), item.weight?.replace(/[^\d.-]/g, ''))?.concat(' kg'),
                  volume: combinePieces(existingItem.item.volume?.replace(/[^\d.-]/g, ''), item.volume?.replace(/[^\d.-]/g, ''))?.concat(' m3'),
                  quantity: combinePieces(existingItem.item.quantity, item.quantity),
                  // Combine descriptions if different
                  description: existingItem.item.description === item.description 
                    ? existingItem.item.description 
                    : `${existingItem.item.description} | ${item.description}`,
                  // Combine notes if different
                  notes: existingItem.item.notes === item.notes 
                    ? existingItem.item.notes 
                    : `${existingItem.item.notes} | ${item.notes}`,
                  // Combine documents
                  documents: [
                    ...(existingItem.item.documents || []),
                    ...(item.documents || [])
                  ]
                };
                
                // Update the existing item
                itemData[existingItemIndex] = {
                  ...existingItem,
                  item: mergedItem,
                  // Merge attachments and remove duplicates by identifier + ownerGUID
                  attachments: [
                    ...existingItem.attachments,
                    ...itemAttachments.filter(newAtt => 
                      !existingItem.attachments.some(existingAtt => 
                        existingAtt.identifier === newAtt.identifier && 
                        existingAtt.ownerGUID === newAtt.ownerGUID
                      )
                    )
                  ]
                };
                
                console.log(`✅ Merged item. New pieces: ${mergedItem.pieces}, New weight: ${mergedItem.weight}`);
              } else {
                // No duplicate found, proceed normally
                // Handle duplicate titles
                const originalTitle = itemTitle;
                if (titleCounts[originalTitle]) {
                  titleCounts[originalTitle]++;
                  itemTitle = `${originalTitle} (${titleCounts[originalTitle]})`;
                } else {
                  titleCounts[originalTitle] = 1;
                }
                
                console.log(`Item ${index} generated title:`, itemTitle);
                
                itemData.push({
                  item,
                  index,
                  title: itemTitle,
                  ownerGUID: itemOwnerGUID,
                  attachments: itemAttachments,
                  events: associatedEvents
                });
              }
            });
            
            // Render all items
            return itemData.map(({ item, index, title, attachments: itemAttachments, events: associatedEvents }) => {
              const isOpen = openItems[index] || false;
              
              return (
                <div key={index} className="mb-4 pb-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0 last:pb-0">
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full flex justify-between items-center text-left py-3 px-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md focus:outline-none focus-visible:ring focus-visible:ring-blue-500 focus-visible:ring-opacity-75"
                    aria-expanded={isOpen}
                    aria-controls={`cargo-item-details-${index}`}
                  >
                    <h4 className="font-semibold text-lg text-gray-800 dark:text-gray-200">
                      {title}
                    </h4>
                    {isOpen ? <FiChevronUp className="h-5 w-5 text-gray-600 dark:text-gray-400" /> : <FiChevronDown className="h-5 w-5 text-gray-600 dark:text-gray-400" />}
                  </button>

                  {isOpen && (
                    <div id={`cargo-item-details-${index}`} className="mt-3 pl-2 pr-1">
                      {/* ...existing DetailItem components... */}
                      <DetailItem label="Specific Description" value={item.description} />
                      <DetailItem label="Pieces" value={item.pieces} />
                      <DetailItem label="Package" value={item.packageType} />
                      <DetailItem label="Dimensions" value={item.dimensions !== '0.00x0.00x0.00m' && item.dimensions !== '0.00x0.00x0.00cm' && item.dimensions !== 'N/A' ? item.dimensions : undefined} />
                      <DetailItem label="Part Number" value={item.partNumber} />
                      <DetailItem label="Weight" value={item.weight} />
                      <DetailItem label="Volume" value={item.volume} />
                      <DetailItem label="Volume Weight" value={item.volumeWeight} />
                      <DetailItem label="Quantity" value={item.quantity} />
                      <DetailItem label="Item Status" value={item.status} />
                      <DetailItem label="Invoice Number" value={item.invoiceNumber} />
                      <DetailItem label="Purchase Order No." value={item.purchaseOrderNumber} />
                      <DetailItem label={data.shipmentType === 'Ocean' ? "Container Number" : data.shipmentType === 'Air' ? "ULD/Serial Number" : "Serial/Trailer Number"} value={item.serialNumber} />
                      <DetailItem label="Additional Notes" value={item.notes} />
                      <DetailItem label="Lot Number" value={item.lotNumber} />
                      <DetailItem label="Expiration Date" value={item.expirationDate} />
                      
                      {/* Document Links */}
                      {item.documents && item.documents.length > 0 && (
                        <DocumentList documents={item.documents} listTitle="Document Links:" className="py-2" trackingId={trackingId} />
                      )}
                      
                      {/* AttachmentsDisplay for downloadable files */}
                      {itemAttachments.length > 0 && (
                        <div className="mt-4">
                          <AttachmentsDisplay 
                            attachments={itemAttachments}
                            loading={false}
                            onDownload={onDownload}
                          />
                        </div>
                      )}

                      {/* ...existing associated events logic... */}
                      {associatedEvents.length > 0 && (
                        <div className="mt-4">
                          <h5 className="font-medium text-md text-gray-700 dark:text-gray-300 mb-2">Item-Specific Tracking:</h5>
                          <div className="overflow-x-auto rounded-md border border-gray-200 dark:border-gray-700">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                              <thead className="bg-gray-100 dark:bg-gray-750">
                                <tr>
                                  {['Event', 'Date/Time', 'Operation (Ref.)', 'Location', 'Details'].map(header => (
                                    <th key={header} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">{header}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:border-gray-700">
                                {associatedEvents.map((event, eventIdx) => (
                                  <tr key={eventIdx} className={eventIdx % 2 === 0 ? 'bg-white dark:bg-gray-800' : 'bg-gray-50 dark:bg-gray-800/50'}>
                                    <td className="px-3 py-2.5 whitespace-normal break-words text-sm text-gray-700 dark:text-gray-300">{event.name || 'N/A'}</td>
                                    <td className="px-3 py-2.5 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">{event.date || 'N/A'}</td>
                                    <td className="px-3 py-2.5 whitespace-normal break-words text-sm text-gray-600 dark:text-gray-400">{event.owner || 'N/A'}</td>
                                    <td className="px-3 py-2.5 whitespace-normal break-words text-sm text-gray-600 dark:text-gray-400">{event.location || 'N/A'}</td>
                                    <td className="px-3 py-2.5 whitespace-normal break-words text-sm text-gray-600 dark:text-gray-400">{event.details || 'N/A'}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            });
          })()
        ) : (
          <p className="text-gray-500 dark:text-gray-400">No cargo information available.</p>
        )}

        {/* Display unassociated events (events not matched to any specific cargo item) */}
        {!data.hasHouseShipments && (() => {
          // Enhanced filtering that considers ownerGUID matching
          const filteredEvents = allEvents.filter(event => {
            // First check if this event is associated with any HBL via ownerGUID
            const isAssociatedViaGUID = data.cargoInfo?.some((item, index) => {
              const itemOwnerGUID = findOwnerGUIDForHBL(item, index);
              return itemOwnerGUID && event.ownerGUID === itemOwnerGUID;
            });
            
            if (isAssociatedViaGUID) {
              return false; // This event is associated with a specific HBL, don't show in general events
            }
            
            // Fallback to original logic for backwards compatibility
            const ownerNumber = event.owner?.split(' : ')[1]?.trim();
            if (!ownerNumber && event.owner) {
              const isPotentiallyGeneral = !data.cargoInfo?.some(item =>
                item.matchKey && event.owner?.includes(item.matchKey)
              );
              if (isPotentiallyGeneral) return true;
            }
            if (!ownerNumber) return true;
            return !data.cargoInfo?.some(item => item.matchKey && ownerNumber === item.matchKey);
          });

          // Helper function to normalize strings for comparison
          const normalize = (str?: string) => str ? str.trim().toLowerCase() : '';

          // Deduplicate using all key properties
          const trulyUnassociatedEvents = filteredEvents.filter((event, index, self) =>
            index === self.findIndex(e =>
              normalize(e.name) === normalize(event.name) &&
              normalize(e.date) === normalize(event.date) &&
              normalize(e.owner) === normalize(event.owner) &&
              normalize(e.location) === normalize(event.location) &&
              normalize(e.details) === normalize(event.details)
            )
          );

          if (trulyUnassociatedEvents.length > 0) {
            return (
              <div className="mt-6 pt-4 border-t border-gray-300 dark:border-gray-600">
                <h4 className="font-semibold text-lg text-gray-800 dark:text-gray-200 mb-3">General Shipment Events:</h4>
                <div className="overflow-x-auto rounded-md border border-gray-200 dark:border-gray-700">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-100 dark:bg-gray-750">
                      <tr>
                        {['Event', 'Date/Time', 'Operation (Ref.)', 'Location', 'Details'].map(header => (
                          <th key={header} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                      {trulyUnassociatedEvents.map((event, eventIdx) => (
                        <tr key={eventIdx} className={eventIdx % 2 === 0 ? 'bg-white dark:bg-gray-800' : 'bg-gray-50 dark:bg-gray-800/50'}>
                          <td className="px-3 py-2.5 whitespace-normal break-words text-sm text-gray-700 dark:text-gray-300">{event.name || 'N/A'}</td>
                          <td className="px-3 py-2.5 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">{event.date || 'N/A'}</td>
                          <td className="px-3 py-2.5 whitespace-normal break-words text-sm text-gray-600 dark:text-gray-400">{event.owner || 'N/A'}</td>
                          <td className="px-3 py-2.5 whitespace-normal break-words text-sm text-gray-600 dark:text-gray-400">{event.location || 'N/A'}</td>
                          <td className="px-3 py-2.5 whitespace-normal break-words text-sm text-gray-600 dark:text-gray-400">{event.details || 'N/A'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          }
          return null;
        })()}

        {/* Display Totals */}
        {data.totals && (
          <div className="mt-6 pt-4 border-t border-gray-300 dark:border-gray-600">
            <h4 className="font-bold text-lg text-gray-800 dark:text-gray-200 mb-2">OVERALL TOTALS</h4>
            <DetailItem label="Total Pieces" value={data.totals.pieces} />
            <DetailItem label="Total Weight" value={data.totals.weight} />
            <DetailItem label="Total Volume" value={data.totals.volume} />
          </div>
        )}
      </Section>

      {/* Display Custom Fields if available */}
      {(data.paymentDate || data.fechaDisponibilidadBodega || data.pickedUp !== undefined) && (
        <Section title="Additional Fields">
          <DetailItem label="Payment Date" value={data.paymentDate} />
          <DetailItem label="Warehouse Availability Date" value={data.fechaDisponibilidadBodega} />
          {data.pickedUp !== undefined && (
            <DetailItem label="Picked Up" value={data.pickedUp ? 'Yes' : 'No'} />
          )}
        </Section>
      )}

      {/* New location for General Shipment Documents */}
      {data.documents && data.documents.length > 0 && (
        <Section title="General Shipment Documents" className="mb-12">
          <DocumentList documents={data.documents} trackingId={trackingId} />
        </Section>
      )}
    </div>
  );
};

export default ShipmentDisplay;