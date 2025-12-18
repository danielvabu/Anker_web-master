"use client"

import React, { useState, useRef, useEffect } from 'react';
import { MapPin, ChevronDown } from 'lucide-react';

interface CountrySelectorProps {
  value: string;
  onChange: (value: string) => void;
  language: 'en' | 'es';
  theme?: 'dark' | 'light'; // new optional theme
}

const countries = [
  { code: 'CO', name: { en: 'Colombia', es: 'Colombia' } },
  { code: 'PA', name: { en: 'Panama', es: 'Panamá' } },
  { code: 'MX', name: { en: 'Mexico', es: 'México' } },
  { code: 'CR', name: { en: 'Costa Rica', es: 'Costa Rica' } },
  { code: 'GT', name: { en: 'Guatemala', es: 'Guatemala' } },
  { code: 'US', name: { en: 'United States', es: 'Estados Unidos' } },
  { code: 'EC', name: { en: 'Ecuador', es: 'Ecuador' } },
  { code: 'PE', name: { en: 'Peru', es: 'Perú' } },
  { code: 'CL', name: { en: 'Chile', es: 'Chile' } },
  { code: 'AR', name: { en: 'Argentina', es: 'Argentina' } },
  { code: 'BR', name: { en: 'Brazil', es: 'Brasil' } },
  { code: 'VE', name: { en: 'Venezuela', es: 'Venezuela' } },
  { code: 'UY', name: { en: 'Uruguay', es: 'Uruguay' } },
  { code: 'PY', name: { en: 'Paraguay', es: 'Paraguay' } },
  { code: 'BO', name: { en: 'Bolivia', es: 'Bolivia' } },
  { code: 'SV', name: { en: 'El Salvador', es: 'El Salvador' } },
  { code: 'HN', name: { en: 'Honduras', es: 'Honduras' } },
  { code: 'NI', name: { en: 'Nicaragua', es: 'Nicaragua' } },
  { code: 'DO', name: { en: 'Dominican Republic', es: 'República Dominicana' } },
  { code: 'CU', name: { en: 'Cuba', es: 'Cuba' } },
  { code: 'PR', name: { en: 'Puerto Rico', es: 'Puerto Rico' } },
  { code: 'ES', name: { en: 'Spain', es: 'España' } },
  { code: 'FR', name: { en: 'France', es: 'Francia' } },
  { code: 'DE', name: { en: 'Germany', es: 'Alemania' } },
  { code: 'IT', name: { en: 'Italy', es: 'Italia' } },
  { code: 'GB', name: { en: 'United Kingdom', es: 'Reino Unido' } },
  { code: 'NL', name: { en: 'Netherlands', es: 'Países Bajos' } },
  { code: 'CA', name: { en: 'Canada', es: 'Canadá' } },
  { code: 'CN', name: { en: 'China', es: 'China' } },
  { code: 'JP', name: { en: 'Japan', es: 'Japón' } },
  { code: 'KR', name: { en: 'South Korea', es: 'Corea del Sur' } },
  { code: 'IN', name: { en: 'India', es: 'India' } },
  { code: 'RU', name: { en: 'Russia', es: 'Rusia' } },
  { code: 'AU', name: { en: 'Australia', es: 'Australia' } },
  { code: 'NZ', name: { en: 'New Zealand', es: 'Nueva Zelanda' } },
  { code: 'ZA', name: { en: 'South Africa', es: 'Sudáfrica' } },
  { code: 'EG', name: { en: 'Egypt', es: 'Egipto' } },
  { code: 'MA', name: { en: 'Morocco', es: 'Marruecos' } },
  { code: 'NG', name: { en: 'Nigeria', es: 'Nigeria' } },
  { code: 'KE', name: { en: 'Kenya', es: 'Kenia' } },
  { code: 'OTHER', name: { en: 'Other (specify)', es: 'Otro (especificar)' } }
];

export default function CountrySelector({ value, onChange, language, theme = 'dark' }: CountrySelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredCountries, setFilteredCountries] = useState(countries);
  const [showOtherInput, setShowOtherInput] = useState(false);
  const [otherCountry, setOtherCountry] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Filter countries based on search term
  useEffect(() => {
    const filtered = countries.filter(country =>
      country.name[language].toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCountries(filtered);
  }, [searchTerm, language]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputClick = () => {
    setIsOpen(true);
    setSearchTerm('');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setSearchTerm(newValue);
    setIsOpen(true);
    
    // If they're typing and no countries match, automatically use their input
    const hasMatch = countries.some(country =>
      country.name[language].toLowerCase().includes(newValue.toLowerCase())
    );
    
    if (!hasMatch && newValue.trim()) {
      onChange(newValue.trim());
    }
  };

  const handleCountrySelect = (countryCode: string) => {
    if (countryCode === 'OTHER') {
      setShowOtherInput(true);
      setIsOpen(false);
      setSearchTerm('');
    } else {
      onChange(countryCode);
      setIsOpen(false);
      setSearchTerm('');
      setShowOtherInput(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchTerm.trim()) {
      e.preventDefault();
      // If there are filtered results, select the first one
      if (filteredCountries.length > 0) {
        handleCountrySelect(filteredCountries[0].code);
      } else {
        // Use the custom text they typed
        onChange(searchTerm.trim());
        setIsOpen(false);
        setSearchTerm('');
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setSearchTerm('');
    }
  };

  const handleOtherKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setShowOtherInput(false);
      setOtherCountry('');
    }
  };

  const handleOtherChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setOtherCountry(newValue);
    // Automatically update the value as they type
    onChange(newValue);
  };

  const getDisplayValue = () => {
    if (isOpen) return searchTerm;
    if (value) {
      const country = countries.find(c => c.code === value);
      return country ? country.name[language] : value;
    }
    return '';
  };

  const placeholderText = language === 'es' ? 'Buscar o seleccionar país' : 'Search or select country';
  const otherPlaceholder = language === 'es' ? 'Escribe el nombre del país' : 'Type the country name';
  
  // Show the "Other" input when they select "Other"
  const isDark = theme === 'dark';
  const inputBase = isDark
    ? 'bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:ring-1 focus:ring-white focus:border-transparent hover:bg-white/20'
    : 'bg-white border border-gray-300 text-gray-800 placeholder:text-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 hover:bg-gray-50';
  const dropdownItemBase = 'px-3 py-2 text-sm transition-colors cursor-pointer';
  const dropdownContainerBase = isDark ? 'bg-white border-gray-200' : 'bg-white border-gray-200';
  const iconColor = isDark ? 'text-white/50' : 'text-gray-400';

  if (showOtherInput) {
    return (
      <div className="relative" ref={dropdownRef}>
        <div className="relative">
          <input
            ref={inputRef}
            type="text"
            value={otherCountry}
            onChange={handleOtherChange}
            onKeyDown={handleOtherKeyDown}
            placeholder={otherPlaceholder}
            required
            autoFocus
            className={`w-full p-2 pl-8 rounded-lg transition-all text-sm ${inputBase}`}
          />
          <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none">
            <MapPin className={`w-4 h-4 ${iconColor}`} />
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="relative" ref={dropdownRef}>
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={getDisplayValue()}
          onChange={handleInputChange}
          onClick={handleInputClick}
          onKeyDown={handleKeyDown}
          placeholder={placeholderText}
          required
          className={`w-full p-2 pl-8 pr-8 rounded-lg transition-all text-sm cursor-pointer ${inputBase}`}
        />
        <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none">
          <MapPin className={`w-4 h-4 ${iconColor}`} />
        </div>
        <div className="absolute inset-y-0 right-0 pr-2 flex items-center pointer-events-none">
          <ChevronDown className={`w-4 h-4 ${iconColor} transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </div>

      {isOpen && (
        <div className={`absolute z-50 w-full mt-1 rounded-lg shadow-lg max-h-48 overflow-y-auto border ${dropdownContainerBase}`}>
          {filteredCountries.length > 0 ? (
            <>
              {filteredCountries.map((country) => (
                <div
                  key={country.code}
                  onClick={() => handleCountrySelect(country.code)}
                  className={`${dropdownItemBase} text-gray-800 hover:bg-blue-50`}
                >
                  {country.name[language]}
                </div>
              ))}
              {searchTerm.trim() && !filteredCountries.some(c => c.name[language].toLowerCase() === searchTerm.toLowerCase()) && (
                <div
                  onClick={() => {
                    onChange(searchTerm.trim());
                    setIsOpen(false);
                    setSearchTerm('');
                  }}
                  className={`${dropdownItemBase} text-blue-600 hover:bg-blue-50 border-t border-gray-200 font-medium`}
                >
                  {language === 'es' ? `Usar "${searchTerm.trim()}"` : `Use "${searchTerm.trim()}"`}
                </div>
              )}
            </>
          ) : searchTerm.trim() ? (
            <div
              onClick={() => {
                onChange(searchTerm.trim());
                setIsOpen(false);
                setSearchTerm('');
              }}
              className={`${dropdownItemBase} text-blue-600 hover:bg-blue-50 font-medium`}
            >
              {language === 'es' ? `Usar "${searchTerm.trim()}"` : `Use "${searchTerm.trim()}"`}
            </div>
          ) : (
            <div className="px-3 py-2 text-gray-500 text-sm">
              {language === 'es' ? 'Escribe para buscar...' : 'Type to search...'}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
