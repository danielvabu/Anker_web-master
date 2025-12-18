import { Rule } from 'sanity'

export const promotionalBannerType = {
  name: 'promotionalBanner',
  title: 'Banners Promocionales',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Título',
      type: 'string',
      description: 'Nombre interno para identificar este banner',
    },
    {
      name: 'mainImage',
      title: 'Imagen del Banner',
      type: 'image',
      options: {
        hotspot: true,
      },
      description: 'Esta imagen se mostrará en el banner promocional',
    },
    {
      name: 'url',
      title: 'URL',
      type: 'url',
      description: 'Link al que dirigirá el banner al hacer clic',
    },
    {
      name: 'displayFrequency',
      title: 'Frecuencia (minutos)',
      type: 'number',
      description: 'Cada cuántos minutos mostrar este banner',
      validation: (rule: Rule) => rule.min(1).max(10080), // Ahora con tipo
    },
    {
      name: 'active',
      title: 'Activo',
      type: 'boolean',
      description: '¿Está activo este banner para mostrarlo?',
    },
    {
      name: 'startDate',
      title: 'Fecha de inicio',
      type: 'datetime',
      description: 'Fecha a partir de la cual se puede mostrar este banner',
    },
    {
      name: 'endDate',
      title: 'Fecha de fin',
      type: 'datetime',
      description: 'Fecha hasta la cual se puede mostrar este banner',
    },
    {
      name: 'language',
      title: 'Idioma',
      type: 'string',
      options: {
        list: [
          { title: 'Español', value: 'es' },
          { title: 'Inglés', value: 'en' },
          { title: 'Todos', value: 'all' },
        ],
      },
      description: 'Idioma en el que se mostrará este banner',
    }
  ]
}