"use client";
    import React, { FormEvent, useState } from 'react';
  
    // Lista de Inside Sales con nombres y correos
    const insideSalesOptions = [
      { name: "Steven Gonzalez", email: "customer.med@ankerlogistica.com" },
      { name: "Ricardo Valderrama", email: "customer1.med@ankerlogistica.com" },
      { name: "Alexandra Cely", email: "customer11@ankerlogistica.com" },
      { name: "Marisol Nuñez", email: "customer1@ankerlogistica.com" },
      { name: "Natalia Peralta", email: "customer2@ankerlogistica.com" },
      { name: "Tatiana Arenas", email: "customer3@ankerlogistica.com" },
      { name: "Julian Lopez", email: "customer5@ankerlogistica.com" },
      { name: "Nancy Lorena Lopez Monroy", email: "customer6@ankerlogistica.com" },
      { name: "Edwin Arevalo", email: "customer7@ankerlogistica.com" },
      { name: "Yulieth Alejandra Huertas Ortiz", email: "customer8@ankerlogistica.com" },
      { name: "Sofia Torres Estupiñan", email: "customer9@ankerlogistica.com" },
      { name: "Eliana Nayeli Caycedo Castaño", email: "customer13@ankerlogistica.com" },
      { name: "Paula Rueda", email: "customer14@ankerlogistica.com" },
      { name: "Adrian Felipe Mendez", email: "customer15@ankerlogistica.com" },
      { name: "Santiago Ramos", email: "davidramosamerica@gmail.com" },
      { name: "Carolina Rueda", email: "dircomercial@ankerlogistica.com" },
    ];
  
    // Lista de Comerciales con nombres y correos
    const commercialOptions = [
      { name: "Oscar Ivan Agudelo Hernandez", email: "comercial2@ankerlogistica.com" },
      { name: "Yohana Rodriguez Sandoval", email: "comercial3@ankerlogistica.com" },
      { name: "Sofia Cely", email: "comercial7@ankerlogistica.com" },
      { name: "Katherine Esguerra", email: "comercial6@ankerlogistica.com" },
      { name: "William Moreno", email: "comercial9@ankerlogistica.com" },
      { name: "Andrea Segura", email: "comercial11@ankerlogistica.com" },
      { name: "Gizelle Bonilla", email: "comercial10@ankerlogistica.com" },
      { name: "Sandra Gomez", email: "dirmedellin@ankerlogistica.com" },
      { name: "Stevens Ruiz", email: "comercialmed1@ankerlogistica.com" },
      { name: "Carolina Rueda", email: "dircomercial@ankerlogistica.com" },
      { name: "Natalia Peralta", email: "customer2@ankerlogistica.com" },
      { name: "Julian Lopez", email: "customer5@ankerlogistica.com" },
      { name: "Tatiana Arenas", email: "customer3@ankerlogistica.com" },
    ];
  
    const FormularioVisitaComercial: React.FC = () => {
      // Estados de "Datos del Cliente"
      const [companyName, setCompanyName] = useState("");
      const [contactName, setContactName] = useState("");
      const [industrySector, setIndustrySector] = useState("");
      const [cargoVolume, setCargoVolume] = useState("");
      const [transportModes, setTransportModes] = useState<string[]>([]);
      const [clientCategory, setClientCategory] = useState(""); // Added: Categoría del cliente
      const [creditRequested, setCreditRequested] = useState(""); // Added: Crédito (SI/NO)
      const [creditDays, setCreditDays] = useState(""); // Added: Días de crédito
  
      // Estados de "Detalles de la Logística Actual"
      // const [originDestinations, setOriginDestinations] = useState(""); // Removed
      const [originPort, setOriginPort] = useState(""); // Added: Puerto de Origen
      const [destinationPort, setDestinationPort] = useState(""); // Added: Puerto de Destino
      const [loadTypes, setLoadTypes] = useState<string[]>([]);
      const [serviceMode, setServiceMode] = useState("");
      const [shippingFrequency, setShippingFrequency] = useState("");
      const [logisticChallenges, setLogisticChallenges] = useState("");
      const [additionalServices, setAdditionalServices] = useState<string[]>([]); // Added: Servicios adicionales
      const [additionalServicesObservation, setAdditionalServicesObservation] = useState(""); // Added: Observación servicios adicionales
  
      // Estados de "Expectativas y Requisitos del Cliente"
      const [transitTime, setTransitTime] = useState("");
      // const [specialRequirements, setSpecialRequirements] = useState(""); // Removed
      // const [expectedServiceLevel, setExpectedServiceLevel] = useState(""); // Removed
  
      // Estados de "Conclusiones y Próximos Pasos"
      // const [detectedOpportunities, setDetectedOpportunities] = useState(""); // Removed
      // const [offeredServices, setOfferedServices] = useState(""); // Removed
      const [followUpPlan, setFollowUpPlan] = useState("");
  
      // Estados de "Análisis de la Competencia"
      const [competitorCompanies, setCompetitorCompanies] = useState("");
      // const [competitorRelationshipTime, setCompetitorRelationshipTime] = useState(""); // Removed
      const [competitorStrengths, setCompetitorStrengths] = useState("");
      // const [competitorWeaknesses, setCompetitorWeaknesses] = useState(""); // Removed
      const [competitorDifferentials, setCompetitorDifferentials] = useState("");
  
      // Estados de "Nuestra Propuesta de Valor"
      // const [valueProposition, setValueProposition] = useState(""); // Removed
      // const [competitiveServices, setCompetitiveServices] = useState(""); // Removed
      // const [commercialProposal, setCommercialProposal] = useState(""); // Removed
  
      // Estados de "Próximas Acciones"
      const [nextFollowUpDate, setNextFollowUpDate] = useState("");
      const [closingStrategy, setClosingStrategy] = useState("");
      const [insideSalesResponsible, setInsideSalesResponsible] = useState(""); // <-- Nuevo estado para Inside Sales
      const [commercialResponsible, setCommercialResponsible] = useState(""); // <-- Nuevo estado para Comercial
  
      // Clase base para inputs y labels - Mejorado para modo oscuro
      const inputClass =
        "w-full p-3 border rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-800/80 dark:border-slate-600 dark:focus:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400 backdrop-blur-sm shadow-sm hover:shadow-md dark:hover:shadow-slate-900/30";
      const labelClass = "block font-medium text-slate-700 dark:text-slate-300 mb-2 text-sm tracking-wide";
      const sectionTitleClass =
        "text-xl font-bold text-slate-800 dark:text-slate-100 mt-8 mb-6 pb-2 border-b border-slate-200 dark:border-slate-600 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent";
  
      // Clase para checkbox, se aumenta el tamaño para facilitar la selección en celular
      const checkboxInputClass = "h-5 w-5 text-blue-600 dark:text-blue-400 border-slate-300 dark:border-slate-600 rounded focus:ring-blue-500 dark:focus:ring-blue-400 dark:bg-slate-800";
  
      // Función para manejar el cambio en checkboxes
      const handleCheckboxChange = (
        value: string,
        state: string[],
        setState: React.Dispatch<React.SetStateAction<string[]>>
      ) => {
        if (state.includes(value)) {
          setState(state.filter(item => item !== value));
        } else {
          setState([...state, value]);
        }
      };
      // Add these state definitions near the top of your component:
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  
      // Maneja el envío del formulario
    const handleSubmit = async (e: FormEvent) => {
      e.preventDefault();
  
      // Construir objeto JSON con todos los datos
      const formData = {
        // Datos del Cliente
        companyName,
        contactName,
        industrySector,
        cargoVolume,
        transportModes,
        clientCategory, // Added
        creditRequested, // Added
        creditDays: creditRequested === "SI" ? creditDays : null, // Added (conditional)
        // Detalles de la Logística Actual
        // originDestinations, // Removed
        originPort, // Added
        destinationPort, // Added
        loadTypes,
        serviceMode,
        shippingFrequency,
        logisticChallenges,
        additionalServices, // Added
        additionalServicesObservation, // Added
        // Expectativas y Requisitos del Cliente
        transitTime,
        // specialRequirements, // Removed
        // expectedServiceLevel, // Removed
        // Conclusiones y Próximos Pasos
        // detectedOpportunities, // Removed
        // offeredServices, // Removed
        followUpPlan,
        // Análisis de la Competencia
        competitorCompanies,
        // competitorRelationshipTime, // Removed
        competitorStrengths,
        // competitorWeaknesses, // Removed
        competitorDifferentials,
        // Nuestra Propuesta de Valor
        // valueProposition, // Removed
        // competitiveServices, // Removed
        // commercialProposal, // Removed
        // Próximas Acciones
        nextFollowUpDate,
        closingStrategy,
        insideSalesResponsible, // <-- Añadir el Inside Sales seleccionado
        commercialResponsible, // <-- Añadir el Comercial seleccionado
      };
  
      // Muestra el JSON en consola
      console.log("JSON enviado:", formData);
  
      try {
        setIsSubmitting(true);
        setSubmitMessage(null);
  
        const response = await fetch('/api/formulario', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
  
        if (response.ok) {
          setSubmitMessage({ type: 'success', text: "Formulario enviado correctamente" });
          // Optionally reset form fields here
          // Resetear campos si es necesario después del envío exitoso
          // setCompanyName("");
          // setContactName("");
          // ...otros campos...
          // setInsideSalesResponsible(""); // Resetear también el select
        } else {
          const errorData = await response.json().catch(() => ({ message: "Error desconocido" }));
          setSubmitMessage({ type: 'error', text: `Error al enviar el formulario: ${errorData.message || response.statusText}` });
        }
      } catch (error) {
        console.error("Fetch error:", error);
        setSubmitMessage({ type: 'error', text: "Error de red al enviar el formulario" });
      } finally {
        setIsSubmitting(false);
      }
    };
  
      return (
        <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 font-sans p-4 transition-colors duration-300">
          <div className="max-w-4xl mx-auto bg-white/95 dark:bg-slate-800/95 backdrop-blur-lg rounded-2xl shadow-2xl dark:shadow-slate-950/50 border border-white/20 dark:border-slate-700/50 p-8 transition-all duration-300">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                Formulario de Visita Comercial
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 mx-auto rounded-full"></div>
            </div>
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Datos del Cliente */}
              <section className="bg-slate-50/50 dark:bg-slate-700/30 rounded-xl p-6 border border-slate-200/50 dark:border-slate-600/30 backdrop-blur-sm">
                <h2 className={sectionTitleClass}>Datos del Cliente</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="companyName" className={labelClass}>Nombre de la Empresa:</label>
                    <input
                      id="companyName"
                      type="text"
                      className={inputClass}
                      placeholder="Nombre de la Empresa"
                      value={companyName}
                      onChange={e => setCompanyName(e.target.value)}
                      required // Example: Make field required
                    />
                  </div>
                  <div>
                    <label htmlFor="contactName" className={labelClass}>Contacto Principal:</label>
                    <input
                      id="contactName"
                      type="text"
                      className={inputClass}
                      placeholder="Contacto Principal"
                      value={contactName}
                      onChange={e => setContactName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="industrySector" className={labelClass}>Industria/Sector:</label>
                    <input
                      id="industrySector"
                      type="text"
                      className={inputClass}
                      placeholder="Industria o Sector"
                      value={industrySector}
                      onChange={e => setIndustrySector(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="cargoVolume" className={labelClass}>
                      Volumen de carga mensual/anual:
                    </label>
                    <input
                      id="cargoVolume"
                      type="text"
                      className={inputClass}
                      placeholder="Volumen de carga"
                      value={cargoVolume}
                      onChange={e => setCargoVolume(e.target.value)}
                    />
                  </div>
                  {/* Added: Categoría del cliente */}
                  <div>
                    <label htmlFor="clientCategory" className={labelClass}>Categoría del cliente:</label>
                    <select
                      id="clientCategory"
                      className={inputClass}
                      value={clientCategory}
                      onChange={e => setClientCategory(e.target.value)}
                      required
                    >
                      <option value="" disabled>Seleccione una categoría</option>
                      <option value="VIP-CORP">VIP-CORP</option>
                      <option value="VIP">VIP</option>
                      <option value="A">A</option>
                      <option value="B">B</option>
                      <option value="C">C</option>
                    </select>
                  </div>
                  {/* Added: Crédito */}
                  <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                    <div>
                        <label className={labelClass}>Crédito:</label>
                        <div className="flex space-x-3">
                          {["SI", "NO"].map((option) => (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setCreditRequested(option)}
                              className={`px-6 py-3 rounded-lg transition-all duration-200 border font-medium ${
                                creditRequested === option
                                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-600 shadow-lg dark:shadow-blue-900/30 transform scale-105"
                                  : "bg-white/80 text-slate-700 border-slate-300 dark:bg-slate-700/80 dark:text-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600/80 hover:border-slate-400 dark:hover:border-slate-500"
                              }`}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                    </div>
                    {creditRequested === "SI" && (
                        <div className="md:col-span-2">
                          <label htmlFor="creditDays" className={labelClass}>Días de crédito solicitados:</label>
                          <input
                            id="creditDays"
                            type="number"
                            className={inputClass}
                            placeholder="Días"
                            value={creditDays}
                            onChange={e => setCreditDays(e.target.value)}
                            min="0"
                          />
                        </div>
                      )}
                  </div>
                  {/* Moved: Modos de transporte */}
                  <div className="md:col-span-2">
                    <label className={labelClass}>
                      Modos de transporte utilizados (Marítimo, Aéreo, Terrestre, Multimodal):
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {["Marítimo", "Aéreo", "Terrestre", "Multimodal"].map((mode) => (
                        <label key={mode} className="flex items-center space-x-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            className={`${checkboxInputClass}`}
                            checked={transportModes.includes(mode)}
                            onChange={() =>
                              handleCheckboxChange(mode, transportModes, setTransportModes)
                            }
                          />
                          <span className="text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 font-medium">{mode}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
  
              {/* Detalles de la Logística Actual */}
              <section className="bg-slate-50/50 dark:bg-slate-700/30 rounded-xl p-6 border border-slate-200/50 dark:border-slate-600/30 backdrop-blur-sm">
                <h2 className={sectionTitleClass}>Detalles de la Logística Actual</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Changed: Países de origen y destino principales */}
                  <div>
                    <label htmlFor="originPort" className={labelClass}>
                      1. Puerto de Origen:
                    </label>
                    <input
                      id="originPort"
                      type="text"
                      className={inputClass}
                      placeholder="Puerto de Origen"
                      value={originPort}
                      onChange={e => setOriginPort(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="destinationPort" className={labelClass}>
                      2. Puerto de Destino:
                    </label>
                    <input
                      id="destinationPort"
                      type="text"
                      className={inputClass}
                      placeholder="Puerto de Destino"
                      value={destinationPort}
                      onChange={e => setDestinationPort(e.target.value)}
                    />
                  </div>
                  {/* ... existing fields ... */}
                  <div>
                    <label className={labelClass}>
                      3. Tipos de carga (FCL, LCL, AIR):
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {["FCL", "LCL", "AIR"].map((type) => (
                        <label key={type} className="flex items-center space-x-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            className={`${checkboxInputClass}`}
                            checked={loadTypes.includes(type)}
                            onChange={() =>
                              handleCheckboxChange(type, loadTypes, setLoadTypes)
                            }
                          />
                          <span className="text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 font-medium">{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>
                      4. Modo de servicio:
                    </label>
                    <div className="flex space-x-3">
                      {["Importación", "Exportación"].map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setServiceMode(option)}
                          className={`px-6 py-3 rounded-lg transition-all duration-200 border font-medium ${
                            serviceMode === option
                              ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-600 shadow-lg dark:shadow-blue-900/30 transform scale-105"
                              : "bg-white/80 text-slate-700 border-slate-300 dark:bg-slate-700/80 dark:text-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600/80 hover:border-slate-400 dark:hover:border-slate-500"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="shippingFrequency" className={labelClass}>
                      5. Frecuencia de envíos:
                    </label>
                    <input
                      id="shippingFrequency"
                      type="text"
                      className={inputClass}
                      placeholder="Frecuencia de envíos"
                      value={shippingFrequency}
                      onChange={e => setShippingFrequency(e.target.value)}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="logisticChallenges" className={labelClass}>
                      6. Principales retos logísticos que enfrenta:
                    </label>
                    <textarea
                      id="logisticChallenges"
                      className={`${inputClass} h-20`}
                      placeholder="Retos logísticos"
                      value={logisticChallenges}
                      onChange={e => setLogisticChallenges(e.target.value)}
                    ></textarea>
                  </div>
                </div>
              </section>
  
              {/* Added: Servicios adicionales requeridos */}
              <section className="bg-slate-50/50 dark:bg-slate-700/30 rounded-xl p-6 border border-slate-200/50 dark:border-slate-600/30 backdrop-blur-sm">
                <h2 className={sectionTitleClass}>Servicios Adicionales Requeridos</h2>
                <div className="grid gap-6">
                  <div>
                    <label className={labelClass}>
                      Seleccione los servicios requeridos:
                    </label>
                    <div className="flex flex-wrap gap-3 mb-4">
                      {["ADUANA", "SEGURO", "OTM", "NACIONAL", "DEPÓSITO"].map((service) => (
                        <label key={service} className="flex items-center space-x-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            className={`${checkboxInputClass}`}
                            checked={additionalServices.includes(service)}
                            onChange={() =>
                              handleCheckboxChange(service, additionalServices, setAdditionalServices)
                            }
                          />
                          <span className="text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 font-medium">{service}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="additionalServicesObservation" className={labelClass}>
                      Observaciones sobre servicios adicionales:
                    </label>
                    <textarea
                      id="additionalServicesObservation"
                      className={`${inputClass} h-20`}
                      placeholder="Observaciones"
                      value={additionalServicesObservation}
                      onChange={e => setAdditionalServicesObservation(e.target.value)}
                    ></textarea>
                  </div>
                </div>
              </section>
  
  
              {/* Expectativas y Requisitos del Cliente */}
              <section className="bg-slate-50/50 dark:bg-slate-700/30 rounded-xl p-6 border border-slate-200/50 dark:border-slate-600/30 backdrop-blur-sm">
                <h2 className={sectionTitleClass}>
                  Expectativas y Requisitos del Cliente
                </h2>
                <div className="grid gap-6">
                  <div>
                    <label htmlFor="transitTime" className={labelClass}>
                      Tiempo de tránsito esperado:
                    </label>
                    <input
                      id="transitTime"
                      type="text"
                      className={inputClass}
                      placeholder="Tiempo de tránsito"
                      value={transitTime}
                      onChange={e => setTransitTime(e.target.value)}
                    />
                  </div>
                  {/* Removed Requerimientos especiales */}
                  {/* Removed Nivel de servicio esperado */}
                </div>
              </section>
  
              {/* Conclusiones y Próximos Pasos */}
              <section className="bg-slate-50/50 dark:bg-slate-700/30 rounded-xl p-6 border border-slate-200/50 dark:border-slate-600/30 backdrop-blur-sm">
                <h2 className={sectionTitleClass}>
                  Conclusiones y Próximos Pasos
                </h2>
                <div className="grid gap-6">
                  {/* Removed Oportunidades detectadas */}
                  {/* Removed Servicios que podemos ofrecerle */}
                  <div>
                    <label htmlFor="followUpPlan" className={labelClass}>
                      Plan de acción para seguimiento:
                    </label>
                    <textarea
                      id="followUpPlan"
                      className={`${inputClass} h-20`}
                      placeholder="Plan de acción"
                      value={followUpPlan}
                      onChange={e => setFollowUpPlan(e.target.value)}
                    ></textarea>
                  </div>
                </div>
              </section>
  
              {/* Análisis de la Competencia */}
              <section className="bg-slate-50/50 dark:bg-slate-700/30 rounded-xl p-6 border border-slate-200/50 dark:border-slate-600/30 backdrop-blur-sm">
                <h2 className={sectionTitleClass}>
                  Análisis de la Competencia
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="competitorCompanies" className={labelClass}>
                      1. ¿Qué empresas de logística utiliza actualmente?
                    </label>
                    <input
                      id="competitorCompanies"
                      type="text"
                      className={inputClass}
                      placeholder="Empresas de logística"
                      value={competitorCompanies}
                      onChange={e => setCompetitorCompanies(e.target.value)}
                    />
                  </div>
                  {/* Removed Desde cuándo trabaja con ellas */}
                  <div className="md:col-span-2">
                    <label htmlFor="competitorStrengths" className={labelClass}>
                      3. ¿Cuáles son sus puntos fuertes?
                    </label>
                    <textarea
                      id="competitorStrengths"
                      className={`${inputClass} h-20`}
                      placeholder="Puntos fuertes"
                      value={competitorStrengths}
                      onChange={e => setCompetitorStrengths(e.target.value)}
                    ></textarea>
                  </div>
                  {/* Removed Cuales son sus puntos debiles o insatisfacciones */}
                  <div className="md:col-span-2">
                    <label htmlFor="competitorDifferentials" className={labelClass}>
                      5. ¿Qué diferenciales les han ofrecido?
                    </label>
                    <textarea
                      id="competitorDifferentials"
                      className={`${inputClass} h-20`}
                      placeholder="Diferenciales"
                      value={competitorDifferentials}
                      onChange={e => setCompetitorDifferentials(e.target.value)}
                    ></textarea>
                  </div>
                </div>
              </section>
  
              {/* Nuestra Propuesta de Valor */}
              {/* Removed entire section */}
              {/*
              <section>
                <h2 className={sectionTitleClass}>
                  Nuestra Propuesta de Valor
                </h2>
                <div className="grid gap-4">
                  // Removed Como podemos diferenciarnos
                  // Removed Servicios que podriamos ofrecer con ventajas competitivas
                  // Removed Estrategia de acercamiento y propuesta comercial
                </div>
              </section>
              */}
  
              {/* Próximas Acciones */}
              <section className="bg-slate-50/50 dark:bg-slate-700/30 rounded-xl p-6 border border-slate-200/50 dark:border-slate-600/30 backdrop-blur-sm">
                <h2 className={sectionTitleClass}>Próximas Acciones</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="nextFollowUpDate" className={labelClass}>
                      Fecha de próximo seguimiento:
                    </label>
                    <input
                      id="nextFollowUpDate"
                      type="date"
                      className={inputClass}
                      value={nextFollowUpDate}
                      onChange={e => setNextFollowUpDate(e.target.value)}
                      required
                    />
                  </div>
                   {/* Nuevo campo para Comercial */}
                   <div>
                    <label htmlFor="commercial" className={labelClass}>
                      Comercial a Cargo:
                    </label>
                    <select
                      id="commercial"
                      className={inputClass}
                      value={commercialResponsible}
                      onChange={e => setCommercialResponsible(e.target.value)}
                      required // Make required if needed
                    >
                      <option value="" disabled>Seleccione un Comercial</option>
                      {commercialOptions.map((person) => (
                        // Use name as value
                        <option key={person.email} value={person.name}>
                          {person.name}
                        </option>
                      ))}
                    </select>
                  </div>
                   {/* Campo existente para Inside Sales */}
                   <div>
                    <label htmlFor="insideSales" className={labelClass}>
                      Inside Sales a Cargo:
                    </label>
                    <select
                      id="insideSales"
                      className={inputClass}
                      value={insideSalesResponsible}
                      onChange={e => setInsideSalesResponsible(e.target.value)}
                      required // Make required if needed
                    >
                      <option value="" disabled>Seleccione un Inside Sales</option>
                      {insideSalesOptions.map((person) => (
                        // Use name as value
                        <option key={person.email} value={person.name}>
                          {person.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="closingStrategy" className={labelClass}>
                      Estrategia de cierre:
                    </label>
                    <textarea
                      id="closingStrategy"
                      className={`${inputClass} h-20`}
                      placeholder="Estrategia de cierre"
                      value={closingStrategy}
                      onChange={e => setClosingStrategy(e.target.value)}
                    ></textarea>
                  </div>
                </div>
              </section>
  
              <div className="pt-8">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl dark:shadow-blue-900/30 border border-blue-500/20"
                >
                    <span className="flex items-center justify-center space-x-2">
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" className="opacity-25"></circle>
                            <path fill="currentColor" className="opacity-75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span>Enviando...</span>
                        </>
                      ) : (
                        <>
                          <span>Enviar Formulario</span>
                          <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                          </svg>
                        </>
                      )}
                    </span>
                </button>
                {submitMessage && (
                    <div className={`mt-6 p-4 rounded-xl text-center transition-all duration-300 border ${submitMessage.type === 'success' 
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-700/50' 
                      : 'bg-red-50 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-700/50'
                    } backdrop-blur-sm`}>
                      <div className="flex items-center justify-center space-x-2">
                        {submitMessage.type === 'success' ? (
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        ) : (
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                        )}
                        <span className="font-medium">{submitMessage.text}</span>
                      </div>
                    </div>
                )}
                </div>
            </form>
          </div>
        </main>
      );
    };
  
    export default FormularioVisitaComercial;