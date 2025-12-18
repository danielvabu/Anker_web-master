export const runtime = 'edge';

import { NextResponse } from 'next/server';

async function soapFetch(
  action: string,
  body: string
): Promise<string> {
  const alias = process.env.MAGAYA_ALIAS;
  if (!alias) throw new Error('MAGAYA_ALIAS no está definido');

  const res = await fetch(alias, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/xml; charset=utf-8',
      'SOAPAction': action
    },
    body
  });

  if (!res.ok) {
    // Attempt to read the error response body for more details
    const errorText = await res.text();
    console.error("SOAP Fetch Error:", res.status, res.statusText, errorText);
    throw new Error(`SOAP request failed with status ${res.status}: ${res.statusText}. Response: ${errorText}`);
  }
  return res.text();
}

export async function GET(
  request: Request // Only request parameter
): Promise<Response> {
  try {
    // Get 'guid' from URL query parameters
    const { searchParams } = new URL(request.url);
    const guid = searchParams.get('guid');

    // Add a check if guid is missing or empty
    if (!guid) {
      return NextResponse.json({ error: 'GUID parameter is missing' }, { status: 400 });
    }

    // 1) StartSession
    const startXml = `<?xml version="1.0" encoding="utf-8"?>
    <soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
      <soap:Body>
        <StartSession xmlns="http://magaya.com/webservices">
          <username>${process.env.MAGAYA_USER}</username>
          <password>${process.env.MAGAYA_PASS}</password>
        </StartSession>
      </soap:Body>
    </soap:Envelope>`;

    const startResp = await soapFetch(
      "http://magaya.com/webservices/StartSession",
      startXml
    );

    // 2) Parsear sessionId con DOMParser (Edge runtime doesn't have DOMParser, need alternative)
    // Simple string parsing for sessionId (less robust but works for edge)
    const sessionIdMatch = startResp.match(/<sessionId>(.*?)<\/sessionId>/);
    const sessionId = sessionIdMatch ? sessionIdMatch[1] : null;

    if (!sessionId) {
      console.error("Failed to parse sessionId from response:", startResp);
      return NextResponse.json({ error: 'Failed to start session or parse sessionId' }, { status: 500 });
    }

    // 3) GetTransaction
    const getTxXml = `<?xml version="1.0" encoding="utf-8"?>
    <soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
      <soap:Body>
        <GetTransaction xmlns="http://magaya.com/webservices">
          <sessionId>${sessionId}</sessionId>
          <transactionId>${guid}</transactionId> {/* Use guid from searchParams */}
          <transactionFlags>2</transactionFlags>
        </GetTransaction>
      </soap:Body>
    </soap:Envelope>`;

    const getTxResp = await soapFetch(
      "http://magaya.com/webservices/GetTransaction",
      getTxXml
    );

    // 4) Extraer datos del envío (Simple string parsing for edge)
    const guidMatch = getTxResp.match(/<GUID>(.*?)<\/GUID>/);
    const statusMatch = getTxResp.match(/<Status>(.*?)<\/Status>/);

    // Check if the transaction was found or if there was an error in the response
    const faultMatch = getTxResp.match(/<faultstring>(.*?)<\/faultstring>/i);
    if (faultMatch) {
        console.error("Magaya API Error:", faultMatch[1]);
        // Attempt to end session even if GetTransaction failed
        try {
            const endXml = `<?xml version="1.0" encoding="utf-8"?>
            <soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
              <soap:Body>
                <EndSession xmlns="http://magaya.com/webservices">
                  <sessionId>${sessionId}</sessionId>
                </EndSession>
              </soap:Body>
            </soap:Envelope>`;
            await soapFetch("http://magaya.com/webservices/EndSession", endXml);
        } catch (endSessionError) {
            console.error("Error ending session after GetTransaction fault:", endSessionError);
        }
        // Return a specific error if the transaction wasn't found
        if (faultMatch[1].toLowerCase().includes('not found') || faultMatch[1].toLowerCase().includes('no encontrado')) {
             return NextResponse.json({ error: 'Shipment not found' }, { status: 404 });
        }
        return NextResponse.json({ error: `Magaya API Error: ${faultMatch[1]}` }, { status: 500 });
    }

    // If no fault, proceed to extract data
    const shipment = {
      guid: guidMatch ? guidMatch[1] : null,
      status: statusMatch ? statusMatch[1] : null,
    };

    // Check if essential shipment data was found
    if (!shipment.guid || !shipment.status) {
        console.warn("Could not parse shipment details from response:", getTxResp);
        // Consider returning a 404 or 500 depending on whether the transaction existed but lacked data
        // For now, let's assume if no fault, but no data, it's likely not found or malformed
         // Attempt to end session
        try {
            const endXml = `<?xml version="1.0" encoding="utf-8"?>
            <soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
              <soap:Body>
                <EndSession xmlns="http://magaya.com/webservices">
                  <sessionId>${sessionId}</sessionId>
                </EndSession>
              </soap:Body>
            </soap:Envelope>`;
            await soapFetch("http://magaya.com/webservices/EndSession", endXml);
        } catch (endSessionError) {
            console.error("Error ending session after parsing failure:", endSessionError);
        }
        return NextResponse.json({ error: 'Shipment data could not be parsed' }, { status: 404 }); // Or 500
    }


    // 5) EndSession
    const endXml = `<?xml version="1.0" encoding="utf-8"?>
    <soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
      <soap:Body>
        <EndSession xmlns="http://magaya.com/webservices">
          <sessionId>${sessionId}</sessionId>
        </EndSession>
      </soap:Body>
    </soap:Envelope>`;

    // We don't necessarily need to wait for EndSession to return the response
    // Fire and forget, but handle potential errors during the call
    soapFetch("http://magaya.com/webservices/EndSession", endXml).catch(endSessionError => {
        console.error("Error ending session:", endSessionError);
        // Log the error, but don't block the response to the client
    });

    return NextResponse.json({ shipment });

  } catch (error: unknown) {
    console.error("API Route Error:", error);
    const message = error instanceof Error ? error.message : "An unknown error occurred";
    // Ensure sessionId is handled if the error occurs after it's obtained
    // This part is tricky in edge runtime without broader scope variable persistence easily
    // Best effort: Log the error thoroughly.
    return NextResponse.json({ error: `Server error: ${message}` }, { status: 500 });
  }
}