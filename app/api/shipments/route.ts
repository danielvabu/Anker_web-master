import {getClientCode} from "@/app/actions/clientes";

export const runtime = 'edge';

import { NextResponse } from "next/server";

export async function POST() {
    // Updated URL for SeaJob endpoint
    const url = "https://admin.ankerlogistica.com/api/SeaJob/GetJobList";
    const { code } = await getClientCode();
    // Updated payload based on the new curl command for SeaJob
    const payload = {
        SearchPara: code, // Updated SearchPara
        SearchTypeId: 12, // Updated SearchTypeId
        StatusId: 7,
        MilestoneGroup: "",
        NoOfRecords: 100,
        NoOfPages: 1,
        DataPaginations: [
            {
                recordType: "SEAJOB" // Updated recordType
            }
        ],
        jobType: "",
        cargoType: "",
        SearchParams: [
            {
                id: 12, // Updated id
                name: "Customer",
                Key: "CUSTOMERID", // Updated Key
                displayType: "auto",
                config: {
                    IsOwnValue: false,
                    searchType: "api",
                    minChar: 2,
                    type: "text",
                    style: false,
                    isShowSecDisplay: false,
                    IsFreeText: false,
                    dataSource: [ // Updated dataSource
                        {
                            id: code, // Updated id
                            salesRepId: 700,
                            salesRep: "",
                            fullName: "", // Updated fullName
                            commodityName: ""
                        }
                    ],
                    SecondaryDisplayField: "",
                    Key: "CUSTOMERID", // Updated Key   
                    DisplayField: "fullName",
                    ValueField: "id"
                },
                searchValue: code // Updated searchValue
            }
        ],
        PageNo: 1
    };

    // Headers mostly the same, updated Referer
    const headers = {
        "Accept": "application/json, text/plain, */*",
        "Accept-Language": "en-US,en;q=0.9",
        "Access-Control-Allow-Origin": "*", // Note: This header is typically set by the server, not the client.
        "Authorization": "bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6IkFMQy1zYW50aWFnbyIsIlRlbmFudElkIjoiNDgiLCJDdXN0b21lcklkIjoiIiwiVXNlcklkIjoiQUxDLXNhbnRpYWdvIiwiUm9sZUlkIjoiMyIsIk92ZXJzZWFzQWdlbnRJZCI6IiIsIkxpbmtQYXJ0eUlkIjoiIiwiRW1wbG95ZWVJZCI6IiIsIm5iZiI6MTc1NjczODcwNiwiZXhwIjoxNzU3NzM4NzA1LCJpYXQiOjE3NTY3Mzg3MDZ9.vkt-zSX4VWkg4YroEzO5EI-tH114DoMHLNPB_rv2HLM",
        "Connection": "keep-alive",
        "Content-Type": "application/json",
        "IsTP": "true",
        "Origin": "https://admin.ankerlogistica.com",
        "Referer": "https://admin.ankerlogistica.com/sea/sea-shipment", // Updated Referer
        "Sec-Fetch-Dest": "empty",
        "Sec-Fetch-Mode": "cors",
        "Sec-Fetch-Site": "same-origin",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36",
        "X-KL-saas-Ajax-Request": "Ajax_Request",
        "sec-ch-ua": `"Google Chrome";v="135", "Not-A.Brand";v="8", "Chromium";v="135"`,
        "sec-ch-ua-mobile": "?0",
        "sec-ch-ua-platform": `"Windows"`
    };

    try {
        if (!code || code < 10000) {
            return NextResponse.json({ error: 'No hay codigo asignado para la consulta' }, { status: 500 });
        }
        const response = await fetch(url, {
            method: "POST",
            headers,
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errorBody = await response.text();
            console.error("API Error Response:", errorBody);
            // Consider parsing errorBody if it's JSON for more structured logging
            throw new Error(`Error en la petición a ${url}: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        // Log the structure of the successful response to understand its keys
        // console.log("API Success Response Structure:", data);
        return NextResponse.json(data);
    } catch (error: unknown) {
        const errorMsg = error instanceof Error ? error.message : "Error desconocido";
        console.error("Fetch Error:", errorMsg);
        // Return a more informative error structure if possible
        return NextResponse.json({ error: `Error al contactar la API de SeaJob: ${errorMsg}` }, { status: 500 });
    }
}

// Note: This route handler now fetches data from the SeaJob endpoint.
// If you need separate endpoints for SeaBooking and SeaJob, you should create a new route file
// (e.g., app/api/jobs/route.ts) for this logic.
