"use server"

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const verifiedFromAddress = "forms@ankerlogistica.com"; // Assuming you want to translate this as well

export async function sendShippingQuoteEmail(formData: {
    origin: string;
    destination: string;
    totalPieces: string | number;
    totalWeight: string | number;
    totalVolume: string | number;
    commodityGroup: string;
    description: string;
    serviceType: string;
    userEmail?: string; // Add userEmail field
}) {
  const emailHtmlBody = `
    <h1>New Quotation Request</h1>
    <p>A quotation request has been received with the following information:</p>
    <ul>
      <li><strong>Origin:</strong> ${formData.origin}</li>
      <li><strong>Destination:</strong> ${formData.destination}</li>
      <li><strong>Total Pieces:</strong> ${formData.totalPieces}</li>
      <li><strong>Total Weight:</strong> ${formData.totalWeight}</li>
      <li><strong>Total Volume:</strong> ${formData.totalVolume}</li>
      <li><strong>Commodity Group:</strong> ${formData.commodityGroup}</li>
      <li><strong>Description:</strong> ${formData.description}</li>
      <li><strong>Service:</strong> ${formData.serviceType}</li>
      ${formData.userEmail ? `<li><strong>Requester's Email:</strong> ${formData.userEmail}</li>` : ''}
    </ul>
  `;

  const recipients = ["ds.ramosv@globusscreen.com"]; // Consider if this email should remain or be a placeholder
  if (formData.userEmail && formData.userEmail.trim() !== "") {
    // Basic validation to ensure userEmail is not empty
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Simple email regex
    if (emailRegex.test(formData.userEmail)) {
      recipients.push(formData.userEmail);
    } else {
      console.warn(`Invalid user email format provided: ${formData.userEmail}. Not adding to recipients.`);
    }
  }

  try {
    const { data, error } = await resend.emails.send({
      from: verifiedFromAddress,
      to: recipients, // Use the dynamic recipients array
      subject: `New Quote: ${formData.origin} to ${formData.destination}`,
      html: emailHtmlBody,
    });

    if (error) {
      console.error("Error sending quotation email:", error);
      return { success: false, error: error.message };
    }
    console.log("Quotation email sent. ID:", data?.id);
    return { success: true, id: data?.id };
  } catch (err) {
    console.error("Exception when sending quotation email:", err);
    return { success: false, error: err instanceof Error ? err.message : "Error" };
  }
}