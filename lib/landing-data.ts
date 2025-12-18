import {
  Ship,
  Plane,
  Truck,
  FileText,
} from "lucide-react"

// Declaraciones de tipos para traducciones
export type Lang = "en" | "es"
export interface OfficeMapping {
  [key: string]: string
}
export interface Service {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement> & { size: number }>
  title: string
  description: string
}
export interface Translations {
  heroTitle: string
  heroSubtitle: string
  buttonCotiza: string
  buttonItineraries: string
  // Add form translations
  formTitle: string;
  formNameLabel: string;
  formCompanyLabel: string;
  formEmailLabel: string;
  formPhoneLabel: string;
  formCountryLabel: string;
  formMessageLabel: string;
  formPolicyText: string;
  formPolicyLinkText: string;
  formPrivacyText1: string;
  formPrivacyLink: string;
  formSubmitButton: string;
  formSubmittingButton: string;
  formSuccessMessage: string;
  secondTitle: string
  secondSubTitle: string
  secondDescription: string
  buttonCompany: string
  buttonDirectory: string
  thirdTitle: string
  thirdSubtitle: string
  offices: OfficeMapping
  services: Service[]
}

// Traducciones para inglés y español
export const translations: Record<Lang, Translations> = {
  en: {
    heroTitle: "International Cargo Agent NVOCC",
    heroSubtitle: "We ship from and to every continent.",
    buttonCotiza: "Get a Quote",
    buttonItineraries: "Itineraries",
    // Add English form translations
    formTitle: "Get a Quick Quote!",
    formNameLabel: "Full Name",
    formCompanyLabel: "Company Name",
    formEmailLabel: "Email",
    formPhoneLabel: "Phone",
    formCountryLabel: "Country",
    formMessageLabel: "Tell us about your shipment",
    formPolicyText: "By submitting this form you authorize the processing of your data according to the",
    formPolicyLinkText: "Personal Data Processing Policy",
    formPrivacyText1: "We also recommend you review our ",
    formPrivacyLink: "Privacy Policy",
    formSubmitButton: "Send Quote Request",
    formSubmittingButton: "Sending...",
    formSuccessMessage: "Thank you! We'll contact you soon.",
    secondTitle: "Over 18 years of proven excellence",
    secondSubTitle: "We started operations in 2007",
    secondDescription:
      "We are leaders in the logistics sector with robust experience spanning over 18 years in international cargo transport. Our extensive network of global agents and our highly efficient, reliable coverage system empower us to offer the best service.",
    buttonCompany: "Learn about our company",
    buttonDirectory: "Anker Directory",
    thirdTitle: "ANKER: INTERNATIONAL LOGISTICS AND CARGO",
    thirdSubtitle: "Our offices around the world",
    offices: {
      "PANAMÁ": "PANAMA",
      "MÉXICO": "MEXICO",
      "COSTA RICA": "COSTA RICA",
      "GUATEMALA": "GUATEMALA",
    },
    services: [
      { icon: Ship, title: "NVOCC", description: "Maritime consolidation for import & export" },
      { icon: Plane, title: "AIR", description: "Air consolidation for import & export" },
      { icon: Truck, title: "TRUCK", description: "OTM - DTA cargo movement" },
      { icon: FileText, title: "SERVICE", description: "All additional services in the logistic chain" },
    ],
  },
  es: {
    heroTitle: "Agente de Carga Internacional NVOCC",
    heroSubtitle: "Embarcamos desde y hacia todos los continentes.",
    buttonCotiza: "Cotiza tu carga",
    buttonItineraries: "Itinerarios",
    // Add Spanish form translations
    formTitle: "¡Obtén una Cotización Rápida!",
    formNameLabel: "Nombres y apellidos",
    formCompanyLabel: "Nombre de la empresa",
    formEmailLabel: "Correo electrónico",
    formPhoneLabel: "Teléfono",
    formCountryLabel: "País",
    formMessageLabel: "Cuéntanos sobre tu embarque",
    formPolicyText: "Al contestar este formulario autorizas el tratamiento de tus datos de acuerdo con la",
    formPolicyLinkText: "Política de tratamiento de datos personales",
    formPrivacyText1: "También te recomendamos revisar nuestra ",
    formPrivacyLink: "Política de Privacidad",     
    formSubmitButton: "Enviar Solicitud de Cotización",
    formSubmittingButton: "Enviando...",
    formSuccessMessage: "¡Gracias! Nos pondremos en contacto pronto.",
    secondTitle: "Más de 18 años de trayectoria nos avalan",
    secondSubTitle: "Iniciamos operaciones en el 2007",
    secondDescription:
      "Somos líderes en el sector logístico, con una sólida experiencia de más de 18 años en el transporte internacional de carga. Contamos con una extensa red de agentes internacionales y un sistema de cobertura global altamente eficiente y confiable que nos permite brindar el mejor servicio.",
    buttonCompany: "Conoce nuestra compañía",
    buttonDirectory: "Directorio Anker",
    thirdTitle: "ANKER: LOGÍSTICA Y CARGA INTERNACIONAL",
    thirdSubtitle: "Nuestras oficinas en el mundo",
    offices: {
      "PANAMÁ": "PANAMÁ",
      "MÉXICO": "MÉXICO",
      "COSTA RICA": "COSTA RICA",
      "GUATEMALA": "GUATEMALA",
    },
    services: [
      { icon: Ship, title: "NVOCC", description: "Consolidación Marítima de Importación y Exportación" },
      { icon: Plane, title: "AIR", description: "Consolidación Aérea de Importación y exportación" },
      { icon: Truck, title: "TRUCK", description: "Movimiento de Mercancías para Carga de Viaje OTM - DTA" },
      { icon: FileText, title: "SERVICE", description: "Todos los Servicios Adicionales en la Cadena Logística" },
    ],
  },
}

// Mapeo de imágenes de oficinas
export const officeImages: Record<string, string> = {
  "PANAMÁ": "https://ankerweb.s3.us-east-1.amazonaws.com/panama+(2).webp?auto=compress&cs=tinysrgb&w=640&h=360&dpr=1",
  "MÉXICO": "https://ankerweb.s3.us-east-1.amazonaws.com/mexico+(1).webp?auto=compress&cs=tinysrgb&w=640&h=360&dpr=1",
  "COSTA RICA": "https://ankerweb.s3.us-east-1.amazonaws.com/costarica.webp?auto=compress&cs=tinysrgb&w=640&h=360&dpr=1",
  "GUATEMALA": "https://ankerweb.s3.us-east-1.amazonaws.com/guatemala+(1).webp?auto=compress&cs=tinysrgb&w=640&h=360&dpr=1",
}

export const officeLinks: Record<string, string> = {
    "PANAMÁ": "/panama",
    "MÉXICO": "/mexico",
    "COSTA RICA": "/costa_rica",
    "GUATEMALA": "/guatemala",
}
