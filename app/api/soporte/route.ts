import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

// Configuración del Edge Runtime para mejor rendimiento
export const runtime = 'edge'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, priority, subject, message, language } = body

    // Validación básica
    if (!name || !email || !subject || !message || !priority) {
      return NextResponse.json(
        { error: 'Faltan campos requeridos' },
        { status: 400 }
      )
    }

    // Configurar el color según la prioridad
    const priorityColors = {
      low: '#22c55e',      // Verde
      medium: '#f59e0b',   // Amarillo
      high: '#ef4444',     // Rojo
      critical: '#dc2626'  // Rojo oscuro
    }

    const priorityLabels = {
      low: language === 'en' ? 'Low' : 'Baja',
      medium: language === 'en' ? 'Medium' : 'Media',
      high: language === 'en' ? 'High' : 'Alta',
      critical: language === 'en' ? 'Critical' : 'Crítica'
    }

    // Template HTML para el email
    const emailHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Nueva Solicitud de Soporte</title>
    </head>
    <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      
      <!-- Header -->
      <div style="background: linear-gradient(135deg, #0F4B66 0%, #1C89BB 100%); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 28px; font-weight: bold;">
          ${language === 'en' ? '🎧 New Support Request' : '🎧 Nueva Solicitud de Soporte'}
        </h1>
        <p style="color: #7FC9EC; margin: 10px 0 0 0; font-size: 16px;">
          ${language === 'en' ? 'Technical Support - Anker Logística y Carga' : 'Soporte Técnico - Anker Logística y Carga'}
        </p>
      </div>

      <!-- Content -->
      <div style="background: #ffffff; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
        
        <!-- Priority Badge -->
        <div style="margin-bottom: 25px;">
          <span style="background-color: ${priorityColors[priority as keyof typeof priorityColors]}; color: white; padding: 8px 16px; border-radius: 20px; font-size: 14px; font-weight: bold; text-transform: uppercase;">
            🚨 ${language === 'en' ? 'Priority' : 'Prioridad'}: ${priorityLabels[priority as keyof typeof priorityLabels]}
          </span>
        </div>

        <!-- Client Information -->
        <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 25px; border-left: 4px solid #1C89BB;">
          <h2 style="color: #0F4B66; margin: 0 0 15px 0; font-size: 20px;">
            👤 ${language === 'en' ? 'Client Information' : 'Información del Cliente'}
          </h2>
          <div style="display: grid; gap: 10px;">
            <div><strong style="color: #0F4B66;">${language === 'en' ? 'Name' : 'Nombre'}:</strong> ${name}</div>
            <div><strong style="color: #0F4B66;">${language === 'en' ? 'Email' : 'Correo'}:</strong> <a href="mailto:${email}" style="color: #1C89BB;">${email}</a></div>
            ${phone ? `<div><strong style="color: #0F4B66;">${language === 'en' ? 'Phone' : 'Teléfono'}:</strong> <a href="tel:${phone}" style="color: #1C89BB;">${phone}</a></div>` : ''}
          </div>
        </div>

        <!-- Issue Details -->
        <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 25px; border-left: 4px solid #FF6B35;">
          <h2 style="color: #0F4B66; margin: 0 0 15px 0; font-size: 20px;">
            🔧 ${language === 'en' ? 'Issue Details' : 'Detalles del Problema'}
          </h2>
          <div style="margin-bottom: 15px;">
            <strong style="color: #0F4B66;">${language === 'en' ? 'Subject' : 'Asunto'}:</strong>
            <div style="background: white; padding: 10px; border-radius: 5px; margin-top: 5px; border: 1px solid #e2e8f0;">
              ${subject}
            </div>
          </div>
          <div>
            <strong style="color: #0F4B66;">${language === 'en' ? 'Message' : 'Mensaje'}:</strong>
            <div style="background: white; padding: 15px; border-radius: 5px; margin-top: 5px; border: 1px solid #e2e8f0; white-space: pre-wrap;">
              ${message}
            </div>
          </div>
        </div>

        <!-- Action Required -->
        <div style="background: linear-gradient(135deg, #1C89BB 0%, #0F4B66 100%); color: white; padding: 20px; border-radius: 8px; text-align: center;">
          <h3 style="margin: 0 0 10px 0; font-size: 18px;">
            ⚡ ${language === 'en' ? 'Action Required' : 'Acción Requerida'}
          </h3>
          <p style="margin: 0; font-size: 14px; opacity: 0.9;">
            ${language === 'en' 
              ? 'Please respond to this support request as soon as possible according to the priority level.'
              : 'Por favor responde a esta solicitud de soporte lo antes posible según el nivel de prioridad.'}
          </p>
        </div>

        <!-- Footer -->
        <div style="margin-top: 30px; padding-top: 20px; border-top: 2px solid #e2e8f0; text-align: center; color: #6b7280; font-size: 12px;">
          <p style="margin: 5px 0;">
            <strong>Anker Logística y Carga S.A.S</strong><br>
            📍 Cra. 74 #55-66, Bogotá, Colombia<br>
            📞 +57 (5) 385-8500 | 📧 sistemas@ankerlogistica.com
          </p>
          <p style="margin: 15px 0 0 0; font-style: italic;">
            ${language === 'en' 
              ? 'This email was automatically generated from the technical support form.'
              : 'Este correo fue generado automáticamente desde el formulario de soporte técnico.'}
          </p>
        </div>
      </div>
    </body>
    </html>
    `

    // Enviar email al equipo de soporte
    const { data, error } = await resend.emails.send({
      from: 'Soporte Anker <noreply@ankerlogistica.com>',
      to: ['ds.ramosv@gmail.com'],
      cc: ['sistemas@ankerlogistica.com'],
      subject: `🎧 ${language === 'en' ? 'New Support Request' : 'Nueva Solicitud de Soporte'} - ${priorityLabels[priority as keyof typeof priorityLabels]} - ${subject}`,
      html: emailHtml,
      replyTo: email
    })

    if (error) {
      console.error('Error enviando email:', error)
      return NextResponse.json(
        { error: 'Error enviando el email' },
        { status: 500 }
      )
    }

    // Email de confirmación para el cliente
    const confirmationHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Confirmación de Solicitud de Soporte</title>
    </head>
    <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      
      <!-- Header -->
      <div style="background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 28px; font-weight: bold;">
          ✅ ${language === 'en' ? 'Support Request Received' : 'Solicitud de Soporte Recibida'}
        </h1>
        <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 16px;">
          ${language === 'en' ? 'We have received your request' : 'Hemos recibido tu solicitud'}
        </p>
      </div>

      <!-- Content -->
      <div style="background: #ffffff; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
        
        <p style="font-size: 16px; margin-bottom: 20px;">
          ${language === 'en' ? `Hello ${name},` : `Hola ${name},`}
        </p>
        
        <p style="font-size: 16px; margin-bottom: 20px;">
          ${language === 'en' 
            ? 'Thank you for contacting our technical support team. We have received your request and will get back to you as soon as possible.'
            : 'Gracias por contactar a nuestro equipo de soporte técnico. Hemos recibido tu solicitud y te responderemos lo antes posible.'}
        </p>

        <!-- Request Summary -->
        <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #1C89BB;">
          <h3 style="color: #0F4B66; margin: 0 0 15px 0; font-size: 18px;">
            📋 ${language === 'en' ? 'Request Summary' : 'Resumen de la Solicitud'}
          </h3>
          <div style="display: grid; gap: 10px;">
            <div><strong>${language === 'en' ? 'Subject' : 'Asunto'}:</strong> ${subject}</div>
            <div><strong>${language === 'en' ? 'Priority' : 'Prioridad'}:</strong> 
              <span style="background-color: ${priorityColors[priority as keyof typeof priorityColors]}; color: white; padding: 4px 8px; border-radius: 10px; font-size: 12px;">
                ${priorityLabels[priority as keyof typeof priorityLabels]}
              </span>
            </div>
            <div><strong>${language === 'en' ? 'Date' : 'Fecha'}:</strong> ${new Date().toLocaleString(language === 'en' ? 'en-US' : 'es-ES')}</div>
          </div>
        </div>

        <!-- Expected Response Time -->
        <div style="background: #fef3c7; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #f59e0b;">
          <h4 style="color: #92400e; margin: 0 0 10px 0;">
            ⏰ ${language === 'en' ? 'Expected Response Time' : 'Tiempo de Respuesta Esperado'}
          </h4>
          <p style="margin: 0; color: #92400e;">
            ${priority === 'critical' 
              ? (language === 'en' ? 'Within 2 hours' : 'En 2 horas')
              : priority === 'high'
              ? (language === 'en' ? 'Within 4 hours' : 'En 4 horas')
              : priority === 'medium'
              ? (language === 'en' ? 'Within 8 hours' : 'En 8 horas')
              : (language === 'en' ? 'Within 24 hours' : 'En 24 horas')
            }
          </p>
        </div>

        <p style="font-size: 16px; margin: 20px 0;">
          ${language === 'en' 
            ? 'If you need immediate assistance, please call our support line at <strong>+57 (5) 385-8500</strong>.'
            : 'Si necesitas asistencia inmediata, por favor llama a nuestra línea de soporte al <strong>+57 (5) 385-8500</strong>.'}
        </p>

        <!-- Footer -->
        <div style="margin-top: 30px; padding-top: 20px; border-top: 2px solid #e2e8f0; text-align: center; color: #6b7280; font-size: 12px;">
          <p style="margin: 5px 0;">
            <strong>Anker Logística y Carga S.A.S</strong><br>
            📍 Cra. 74 #55-66, Bogotá, Colombia<br>
            📞 +57 (5) 385-8500 | 📧 sistemas@ankerlogistica.com
          </p>
        </div>
      </div>
    </body>
    </html>
    `

    // Enviar confirmación al cliente
    await resend.emails.send({
      from: 'Soporte Anker <noreply@ankerlogistica.com>',
      to: [email],
      subject: `✅ ${language === 'en' ? 'Support Request Received' : 'Solicitud de Soporte Recibida'} - ${subject}`,
      html: confirmationHtml
    })

    return NextResponse.json({ 
      success: true, 
      message: language === 'en' 
        ? 'Support request sent successfully'
        : 'Solicitud de soporte enviada exitosamente',
      emailId: data?.id
    })

  } catch (error) {
    console.error('Error en API de soporte:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
