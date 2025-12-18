export const runtime = "edge";

import { NextResponse } from "next/server";
import { getLeads, submitContactForm, updateStatusLead } from "@/app/actions/contact";

const RECAPTCHA_V3_THRESHOLD = 0.5; // Define tu umbral de puntuación

export async function POST(request: Request) {
  try {
    const formData = await request.json();
    const { captchaToken, action: formAction, ...leadData } = formData;

    if (!captchaToken) {
      console.log("CAPTCHA token is missing from request body:", formData);
      return NextResponse.json(
        { success: false, error: "CAPTCHA token is missing." },
        { status: 400 }
      );
    }

    const secretKey = process.env.RECAPTCHA_SECRET_KEY;
    if (!secretKey) {
      console.error("RECAPTCHA_SECRET_KEY is not set in environment variables.");
      return NextResponse.json(
        { success: false, error: "Server configuration error for CAPTCHA." },
        { status: 500 }
      );
    }

    const verificationUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${captchaToken}`;

    let recaptchaResponseData;
    try {
      const recaptchaServerResponse = await fetch(verificationUrl, { method: "POST" });
      recaptchaResponseData = await recaptchaServerResponse.json();
      console.log("Full reCAPTCHA verification response from Google:", JSON.stringify(recaptchaResponseData, null, 2));
    } catch (e) {
      console.error("Error fetching reCAPTCHA verification:", e);
      return NextResponse.json(
        { success: false, error: "Failed to verify CAPTCHA with Google." },
        { status: 500 }
      );
    }

    if (!recaptchaResponseData.success) {
      console.error("CAPTCHA verification failed (request to Google):", recaptchaResponseData["error-codes"]);
      return NextResponse.json(
        { success: false, error: "CAPTCHA verification failed.", details: recaptchaResponseData["error-codes"] },
        { status: 400 }
      );
    }

    if (typeof recaptchaResponseData.score === 'undefined') {
        console.error("CAPTCHA v3 score is missing in Google's response. This is unexpected if success is true.");
        // Consider if this should be a hard fail or if you trust the 'success' flag alone in this edge case.
        // For now, maintaining the check.
        return NextResponse.json(
            { success: false, error: "CAPTCHA score not found despite success. Ensure v3 keys and setup." },
            { status: 400 }
        );
    }
    
    if (recaptchaResponseData.score < RECAPTCHA_V3_THRESHOLD) {
      console.warn(`Low reCAPTCHA score: ${recaptchaResponseData.score}. Possible bot. Action from Google: ${recaptchaResponseData.action}`);
      return NextResponse.json(
        { success: false, error: "Low CAPTCHA score. Submission rejected." },
        { status: 400 } 
      );
    }

    const actionFromGoogle = recaptchaResponseData.action; // Puede ser undefined si Google no la devuelve
    const actionSentByFrontend = formAction; 

    console.log(`Action Check Details - Sent by Frontend: '${actionSentByFrontend}', Got from Google: '${actionFromGoogle}'`);

    // Modificación de la lógica de verificación de acción:
    // Solo falla si Google devuelve una acción Y el frontend envió una Y no coinciden.
    // Si Google no devuelve una acción (actionFromGoogle es undefined), esta condición no causará un error.
    if (actionFromGoogle && actionSentByFrontend && actionFromGoogle !== actionSentByFrontend) {
      console.warn(`reCAPTCHA action mismatch. Frontend Sent: '${actionSentByFrontend}', Google Returned: '${actionFromGoogle}'`);
      return NextResponse.json(
        { success: false, error: "CAPTCHA action mismatch." },
        { status: 400 }
      );
    } else if (actionFromGoogle === undefined && actionSentByFrontend) {
      // Opcional: Log para informar que Google no devolvió una acción, pero el frontend sí la envió.
      // En este caso, procederemos si el score es bueno, ya que Google no proporcionó una acción para comparar.
      console.log(`FYI: Google did not return a reCAPTCHA action. Frontend sent '${actionSentByFrontend}'. Proceeding based on score.`);
    }


    const dataToSave = {
      ...leadData,
    };
    
    const result = await submitContactForm(dataToSave);
    
    if (!result.success) {
      console.error("Error saving to Supabase:", result.error);
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 400 }
      );
    }
    
    return NextResponse.json({ success: true, data: result.data, score: recaptchaResponseData.score }); 
  } catch (error) {
    console.error("Error in leads API route:", error);
    if (error instanceof SyntaxError && error.message.includes("JSON")) {
        return NextResponse.json(
            { success: false, error: "Invalid JSON in request body." },
            { status: 400 }
        );
    }
    return NextResponse.json(
      { success: false, error: "Server error processing form." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const leads = await getLeads();
    return NextResponse.json({ success: true, data: leads });
  } catch (error) {
    console.error("Error fetching leads:", error);
    return NextResponse.json(
      { success: false, error: "Server error fetching leads" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { success: false, error: "ID parameter is missing" },
        { status: 400 }
      );
    }
    
    const { status } = await request.json();
    const result = await updateStatusLead(Number(id), status);

    if (!result.success) {
      console.error("Error updating lead status:", result.error);
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true, data: result.data });
  } catch (error) {
    console.error("Error in leads API route:", error);
    return NextResponse.json(
      { success: false, error: "Server error updating lead status" },
      { status: 500 }
    );
  }
}