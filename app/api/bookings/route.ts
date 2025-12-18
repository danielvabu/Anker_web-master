import {getClientCode} from "@/app/actions/clientes";

export const runtime = 'edge';

import { NextResponse } from "next/server";

export async function POST() { // Changed to POST as curl command includes --data
    const url = "https://admin.ankerlogistica.com/api/SeaBooking/GetBookingList";
    const { code } = await getClientCode();
    const payload = {
        NoOfRecords: 10,
        NoOfPages: 1,
        SearchPara: code,
        SearchTypeId: 9,
        filterby: 1,
        sortby: 5,
        StatusId: 1,
        DataPaginations: [
            {
                lastRecordId: 25935,
                recordType: "SEABOOKING"
            }
        ],
        jobType: "",
        cargoType: "",
        SearchParams: [
            {
                id: 9,
                config: {
                    IsOwnValue: false,
                    searchType: "api",
                    minChar: 2,
                    type: "text",
                    style: false,
                    isShowSecDisplay: false,
                    IsFreeText: false,
                    Key: "consigneeSearch",
                    dataSource: [
                        {
                            id: 1116539,
                            salesRepId: 700,
                            salesRep: "",
                            fullName: "",
                            commodityName: ""
                        }
                    ],
                    DisplayField: "fullName",
                    ValueField: "id",
                    SecondaryDisplayField: "",
                    helpText: "Type letters to Search",
                    filterDataSource: [
                        {
                            id: 1116539,
                            salesRepId: 700,
                            salesRep: "CAROLINA RUEDA GARCIA",
                            fullName: "ILKO ARCOASEO SAS",
                            commodityName: ""
                        }
                    ]
                },
                name: "Customer",
                displayType: "auto",
                Key: "customerId",
                searchValue: 1116539
            }
        ],
        PageNo: 1
    };

    const headers = {
        "Accept": "application/json, text/plain, */*",
        "Accept-Language": "en-US,en;q=0.9",
        "Access-Control-Allow-Origin": "*", // Note: This header is typically set by the server, not the client. Including it might not be necessary or effective.
        "Authorization": "bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6IkFMQy1zYW50aWFnbyIsIlRlbmFudElkIjoiNDgiLCJDdXN0b21lcklkIjoiIiwiVXNlcklkIjoiQUxDLXNhbnRpYWdvIiwiUm9sZUlkIjoiMyIsIk92ZXJzZWFzQWdlbnRJZCI6IiIsIkxpbmtQYXJ0eUlkIjoiIiwiRW1wbG95ZWVJZCI6IiIsIm5iZiI6MTc1NjczODcwNiwiZXhwIjoxNzU3NzM4NzA1LCJpYXQiOjE3NTY3Mzg3MDZ9.vkt-zSX4VWkg4YroEzO5EI-tH114DoMHLNPB_rv2HLM",
        "Connection": "keep-alive",
        "Content-Type": "application/json",
        "IsTP": "true",
        "Origin": "https://admin.ankerlogistica.com",
        "Referer": "https://admin.ankerlogistica.com/sea/sea-booking",
        "Sec-Fetch-Dest": "empty",
        "Sec-Fetch-Mode": "cors",
        "Sec-Fetch-Site": "same-origin",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36",
        "X-KL-saas-Ajax-Request": "Ajax_Request",
        "sec-ch-ua": `"Google Chrome";v="135", "Not-A.Brand";v="8", "Chromium";v="135"`,
        "sec-ch-ua-mobile": "?0",
        "sec-ch-ua-platform": `"Windows"`
        // Removed Cookie header as Authorization is likely used for session management in this API
    };

    try {
        if (!code || code < 10000) {
            return NextResponse.json({ error: 'No hay codigo asignado para la consulta' }, { status: 500 });
        }
        const response = await fetch(url, {
            method: "POST", // Explicitly set method to POST
            headers,
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errorBody = await response.text();
            console.error("API Error Response:", errorBody);
            throw new Error(`Error en la petición: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error: unknown) {
        const errorMsg = error instanceof Error ? error.message : "Error desconocido";
        console.error("Fetch Error:", errorMsg);
        return NextResponse.json({ error: errorMsg }, { status: 500 });
    }
}

// Removed the previous GET function as the curl command implies a POST request with data.
// If you need both GET and POST, you can rename this function or add the GET back separately.
