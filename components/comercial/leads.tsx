"use client";
import React, { useState, useEffect } from 'react';
import {FiFilter, FiCheckCircle, FiClock, FiUser, FiMail, FiMessageSquare, FiCalendar, FiPhone, FiGlobe} from "react-icons/fi";

// Interfaz para el tipo de datos de Lead
interface Lead {
  id: string;
  name: string;
  email: string;
  country: string;
  message: string;
  created_at: Date;
  formType: 'logistica-maritima' | 'logistica-aerea' | 'logistica-terrestre' | 'carga-proyecto' | 'almacenamiento';
  status: 'new' | 'contacted' | 'closed';
  phone: string;
}

const formTypes: { [key in 'logistica-maritima' | 'logistica-aerea' | 'logistica-terrestre' | 'carga-proyecto' | 'almacenamiento']: string } = {
  "logistica-maritima": "Logística Marítima",
  "logistica-aerea": "Logística Aérea",
  "logistica-terrestre": "Logística Terrestre",
  "carga-proyecto": "Carga Proyecto",
  "almacenamiento": "Almacenamiento",
}

const Leads: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [filter, setFilter] = useState<string>('todos');
  
  useEffect(() => {
    // Simular carga de datos
     getLeads().then( data => {
       setLeads(data);
       setLoading(false);
     });
  }, []);

  async function getLeads () {
    const response = await fetch('/api/leads', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      },
    });

    const result = await response.json();

    if (!result.success) {
      console.error("Error getting to Supabase:", result.error);
    } else {
      return result.data;
    }
  }

    const updateStatusLead = async (id: string, status: string) => {
        const response = await fetch(`/api/leads?id=${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status })
        });

        const result = await response.json();

        if (!result.success) {
        console.error("Error updating lead status:", result.error);
        } else {
          setLeads(await getLeads());
        }
    };

  const filteredLeads = filter === 'todos' 
    ? leads 
    : leads.filter(lead => lead.status === filter);

  const formatDate = (dateString: Date) => {
    const date = new Date(dateString);
    return date.toLocaleString('es-CO', { year: 'numeric', month: '2-digit', day: '2-digit', hour: 'numeric', minute: 'numeric', hour12: true,  });
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans dark:bg-gradient-to-br dark:from-slate-800 dark:to-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-2 text-gray-800 dark:text-gray-100">Leads de Contacto</h1>
        <p className="mb-6 text-gray-600 dark:text-gray-400">Gestiona los mensajes recibidos desde tu página web</p>
        
        <div className="bg-white dark:bg-slate-700 rounded-lg shadow-md overflow-hidden">
          <div className="p-4 border-b flex justify-between items-center bg-gray-50 dark:bg-slate-800 dark:border-slate-600">
            <div className="flex items-center">
              <FiFilter className="text-blue-500 mr-2" />
              <span className="text-gray-700 font-medium dark:text-gray-300">Filtrar por estado:</span>
            </div>
            
            <div className="flex space-x-2">
              <button 
                onClick={() => setFilter('todos')}
                className={`px-4 py-2 rounded-md transition-colors ${
                  filter === 'todos' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-slate-600 dark:text-gray-300 dark:hover:bg-slate-500'
                }`}
              >
                Todos
              </button>
              <button 
                onClick={() => setFilter('new')}
                className={`px-4 py-2 rounded-md flex items-center transition-colors ${
                  filter === 'new' 
                    ? 'bg-yellow-500 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-slate-600 dark:text-gray-300 dark:hover:bg-slate-500'
                }`}
              >
                <FiUser className="mr-1" />
                Nuevos
              </button>
              <button 
                onClick={() => setFilter('contacted')}
                className={`px-4 py-2 rounded-md flex items-center transition-colors ${
                  filter === 'contacted' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-slate-600 dark:text-gray-300 dark:hover:bg-slate-500'
                }`}
              >
                <FiClock className="mr-1" />
                Contactados
              </button>
              <button 
                onClick={() => setFilter('closed')}
                className={`px-4 py-2 rounded-md flex items-center transition-colors ${
                  filter === 'closed' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-slate-600 dark:text-gray-300 dark:hover:bg-slate-500'
                }`}
              >
                <FiCheckCircle className="mr-1" />
                Cerrados
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <svg className="animate-spin h-10 w-10 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>
          ) : (
            <div className="overflow-x-auto">
              {filteredLeads.length === 0 ? (
                <div className="text-center py-16">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-300 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                  <p className="mt-4 text-xl font-medium text-gray-500 dark:text-gray-400">No se encontraron leads</p>
                </div>
              ) : (
                <div className="grid gap-4 p-6">
                  {filteredLeads.map(lead => (
                    <div key={lead.id} className="border rounded-lg overflow-hidden bg-white dark:bg-slate-800 hover:shadow-md transition-shadow dark:border-slate-700">
                      <div className={`px-4 py-2 border-l-4 ${
                        lead.status === 'new' ? 'border-yellow-400 bg-yellow-50 dark:bg-yellow-900' :
                        lead.status === 'contacted' ? 'border-blue-400 bg-blue-50 dark:bg-blue-900' :
                        'border-green-400 bg-green-50 dark:bg-green-900'
                      }`}>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              lead.status === 'new' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100' :
                              lead.status === 'contacted' ? 'bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100' :
                              'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100'
                            }`}>
                              {lead.status === "new"? "Nuevo" : lead.status === "contacted" ? "Contactado" : "Cerrado"}
                            </span>
                            <span className="ml-2 text-sm text-gray-500 flex items-center dark:text-gray-400">
                              <FiCalendar className="mr-1" />
                              { lead.created_at ? formatDate(lead.created_at) : "Fecha no disponible" }
                            </span>
                            <span className="ml-2 text-sm text-gray-900 dark:text-gray-200">
                              {lead.formType ? formTypes[lead.formType] : "Tipo de formulario no disponible"}
                            </span>
                          </div>
                          
                          <div className="flex space-x-2">
                            <button 
                              onClick={() => updateStatusLead(lead.id, 'contacted')}
                              className="text-sm bg-blue-500 hover:bg-blue-600 text-white py-1 px-3 rounded-md transition-colors disabled:opacity-50 dark:bg-blue-700 dark:hover:bg-blue-800"
                              disabled={lead.status === 'contacted' || lead.status === 'closed'}
                              style={{ display: lead.status === 'new' ? 'block' : 'none' }}
                            >
                              Marcar contactado
                            </button>
                            <button 
                              onClick={() => updateStatusLead(lead.id, 'closed')}
                              className="text-sm bg-green-500 hover:bg-green-600 text-white py-1 px-3 rounded-md transition-colors disabled:opacity-50 dark:bg-green-700 dark:hover:bg-green-800"
                              disabled={lead.status === 'closed'}
                              style={{ display: lead.status === 'contacted' ? 'block' : 'none' }}
                            >
                              Cerrar
                            </button>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4">
                        <div className="flex flex-col md:flex-row md:items-center mb-2">
                          <div className="flex items-center mr-6 mb-2 md:mb-0">
                            <FiUser className="text-gray-400 mr-2" />
                            <h3 className="font-medium text-gray-900 dark:text-gray-200">{lead.name}</h3>
                          </div>
                          <div className="flex items-center mr-6 mb-2 md:mb-0">
                            <FiMail className="text-gray-400 mr-2" />
                            <a href={`mailto:${lead.email}`} className="text-blue-600 hover:underline dark:text-blue-400">
                              {lead.email}
                            </a>
                          </div>
                          <div className="flex items-center mr-6 mb-2 md:mb-0">
                            <FiPhone className="text-gray-400 mr-2" />
                            <h3 className="font-medium text-gray-900 dark:text-gray-200">
                              {lead.phone}
                            </h3>
                          </div>
                          {lead.country && (
                            <div className="flex items-center">
                              <FiGlobe className="text-gray-400 mr-2" />
                              <span className="text-gray-700 dark:text-gray-300 font-medium">
                                {lead.country}
                              </span>
                            </div>
                          )}
                        </div>
                        
                        <div className="mt-3 flex items-end">
                          <FiMessageSquare className="text-gray-400 mr-2 mt-0.5 flex-shrink-0" />
                          <p className="text-gray-700 dark:text-gray-300">{lead.message}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default Leads;
