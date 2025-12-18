"use client";
import React, { useState, useEffect } from 'react';
import { FormularioData } from '@/app/actions/visor_formulario';

const VisorFormulario: React.FC = () => {
  const [formularios, setFormularios] = useState<FormularioData[]>([]);
  const [selectedFormulario, setSelectedFormulario] = useState<FormularioData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchFormularios() {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch('/api/formulario', {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
        });
        const result = await response.json();
        if (result.success && Array.isArray(result.data)) {
          setFormularios(result.data);
        } else {
          setError(result.error || 'Error al cargar los formularios');
          setFormularios([]);
        }
      } catch (err) {
        console.error('Error cargando formularios:', err);
        setError('Error de red al cargar los formularios');
        setFormularios([]);
      } finally {
        setIsLoading(false);
      }
    }
    fetchFormularios();
  }, []);

  const displayArray = (arr: string[] | undefined | null) => {
    if (Array.isArray(arr)) return arr.join(', ') || 'N/A';
    return arr || 'N/A';
  };

  return (
    <div className="p-4 md:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-6 text-gray-900 dark:text-gray-100">
        Visor de Formularios Comerciales
      </h1>

      {isLoading ? (
        <div className="flex justify-center items-center h-40">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 dark:border-blue-300" />
        </div>
      ) : error ? (
        <div className="text-center text-red-600 dark:text-red-400 p-4 bg-red-100 dark:bg-red-900/50 rounded-lg shadow">
          Error: {error}
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Lista de Formularios */}
          <div className="lg:w-1/3">
            <h2 className="text-xl md:text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
              Registros ({formularios.length})
            </h2>
            {formularios.length === 0 ? (
              <div className="text-center p-4 text-gray-600 dark:text-gray-400">
                No hay formularios registrados.
              </div>
            ) : (
              <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-3 pb-3">
                {formularios.map((f) => (
                  <div 
                    key={f.created_at + f.company_name} 
                    className="transform transition duration-200 hover:scale-[1.01]"
                  >
                    <button
                      onClick={() => setSelectedFormulario(f)}
                      className={`w-full text-left p-4 bg-white dark:bg-gray-800 rounded-lg shadow transition-all duration-200 ${
                        selectedFormulario === f
                          ? 'box-shadow-[0_0_0_3px_rgba(59,130,246,0.5)] dark:box-shadow-[0_0_0_3px_rgba(96,165,250,0.5)] border-blue-500 dark:border-blue-400 border-2'
                          : 'border-transparent border-2 hover:shadow-md'
                      }`}
                    >
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 truncate">
                        {f.company_name || 'Sin Nombre Empresa'}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {f.contact_name || 'Sin Contacto'}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        Creado: {f.created_at ? new Date(f.created_at).toLocaleDateString() : 'N/A'}
                      </p>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Detalle del Formulario */}
          <div className="lg:w-2/3 bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h2 className="text-xl md:text-2xl font-semibold mb-4 pb-3 border-b border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200">
              Detalle del Registro
            </h2>
            {selectedFormulario ? (
              <div className="space-y-3 text-sm md:text-base text-gray-700 dark:text-gray-300 max-h-[70vh] overflow-y-auto pr-2">
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Creado:</strong>{' '}
                  {selectedFormulario.created_at
                    ? new Date(selectedFormulario.created_at).toLocaleString()
                    : 'N/A'}
                </p>
                <hr className="my-3 border-gray-200 dark:border-gray-700" />

                <h3 className="text-lg font-semibold mt-4 text-gray-800 dark:text-gray-200">
                  Datos Cliente
                </h3>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Empresa:</strong>{' '}
                  {selectedFormulario.company_name || 'N/A'}
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Contacto:</strong>{' '}
                  {selectedFormulario.contact_name || 'N/A'}
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Industria:</strong>{' '}
                  {selectedFormulario.industry_sector || 'N/A'}
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Volumen Carga:</strong>{' '}
                  {selectedFormulario.cargo_volume || 'N/A'}
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Categoría Cliente:</strong>{' '}
                  {selectedFormulario.client_category || 'N/A'}
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Solicita Crédito:</strong>{' '}
                  {selectedFormulario.credit_requested || 'N/A'}
                </p>
                {selectedFormulario.credit_requested === 'SI' && (
                  <p>
                    <strong className="text-gray-900 dark:text-gray-100">Días Crédito:</strong>{' '}
                    {selectedFormulario.credit_days ?? 'N/A'}
                  </p>
                )}
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Modos Transporte:</strong>{' '}
                  {displayArray(selectedFormulario.transport_modes)}
                </p>

                <h3 className="text-lg font-semibold mt-4 text-gray-800 dark:text-gray-200">
                  Logística Actual
                </h3>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Puerto Origen:</strong>{' '}
                  {selectedFormulario.origin_port || 'N/A'}
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Puerto Destino:</strong>{' '}
                  {selectedFormulario.destination_port || 'N/A'}
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Tipos Carga:</strong>{' '}
                  {displayArray(selectedFormulario.load_types)}
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Modo Servicio:</strong>{' '}
                  {selectedFormulario.service_mode || 'N/A'}
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Frecuencia Envíos:</strong>{' '}
                  {selectedFormulario.shipping_frequency || 'N/A'}
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Retos Logísticos:</strong>{' '}
                  {selectedFormulario.logistic_challenges || 'N/A'}
                </p>

                <h3 className="text-lg font-semibold mt-4 text-gray-800 dark:text-gray-200">
                  Servicios Adicionales
                </h3>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Servicios Requeridos:</strong>{' '}
                  {displayArray(selectedFormulario.additional_services)}
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Observaciones:</strong>{' '}
                  {selectedFormulario.additional_services_observation || 'N/A'}
                </p>

                <h3 className="text-lg font-semibold mt-4 text-gray-800 dark:text-gray-200">
                  Expectativas
                </h3>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Tiempo Tránsito:</strong>{' '}
                  {selectedFormulario.transit_time || 'N/A'}
                </p>

                <h3 className="text-lg font-semibold mt-4 text-gray-800 dark:text-gray-200">
                  Conclusiones
                </h3>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Plan Seguimiento:</strong>{' '}
                  {selectedFormulario.follow_up_plan || 'N/A'}
                </p>

                <h3 className="text-lg font-semibold mt-4 text-gray-800 dark:text-gray-200">
                  Competencia
                </h3>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Empresas Actuales:</strong>{' '}
                  {selectedFormulario.competitor_companies || 'N/A'}
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Puntos Fuertes:</strong>{' '}
                  {selectedFormulario.competitor_strengths || 'N/A'}
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Diferenciales:</strong>{' '}
                  {selectedFormulario.competitor_differentials || 'N/A'}
                </p>

                <h3 className="text-lg font-semibold mt-4 text-gray-800 dark:text-gray-200">
                  Próximas Acciones
                </h3>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Próximo Seguimiento:</strong>{' '}
                  {selectedFormulario.next_follow_up_date
                    ? new Date(selectedFormulario.next_follow_up_date).toLocaleDateString()
                    : 'N/A'}
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Comercial Asignado:</strong>{' '}
                  {selectedFormulario.commercial_responsible || 'N/A'}
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Inside Sales Asignado:</strong>{' '}
                  {selectedFormulario.inside_sales_responsible || 'N/A'}
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">Estrategia Cierre:</strong>{' '}
                  {selectedFormulario.closing_strategy || 'N/A'}
                </p>
              </div>
            ) : (
              <p className="text-gray-600 dark:text-gray-400 italic">
                Seleccione un registro de la lista para ver sus detalles.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default VisorFormulario;