import { defineField, defineType } from 'sanity'
import { DocumentIcon } from '@sanity/icons'

export const newsEventType = defineType({
  name: 'newsEvent',
  title: 'Noticias y Eventos',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtítulo',
      type: 'text',
      rows: 2,
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'date',
      title: 'Fecha',
      type: 'datetime',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Categoría',
      type: 'string',
      options: {
        list: [
          { title: 'Noticia', value: 'news' },
          { title: 'Evento', value: 'event' },
          { title: 'Logro', value: 'achievement' },
          { title: 'Servicio', value: 'service' },
        ],
      },
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Estado',
      type: 'string',
      options: {
        list: [
          { title: 'Próximo', value: 'upcoming' },
          { title: 'Activo', value: 'active' },
          { title: 'Completado', value: 'completed' },
          { title: 'Publicado', value: 'published' },
        ],
      },
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'priority',
      title: 'Prioridad',
      type: 'string',
      options: {
        list: [
          { title: 'Baja', value: 'low' },
          { title: 'Media', value: 'medium' },
          { title: 'Alta', value: 'high' },
        ],
      },
      initialValue: 'medium',
    }),
    defineField({
      name: 'iconStyle',
      title: 'Estilo de Icono',
      type: 'string',
      options: {
        list: [
          { title: 'Oceánico', value: 'ocean' },
          { title: 'Aéreo', value: 'air' },
          { title: 'Terrestre', value: 'ground' },
          { title: 'Logística', value: 'logistics' },
          { title: 'Global', value: 'global' },
          { title: 'Negocios', value: 'business' },
        ],
      },
      initialValue: 'business',
    }),
    defineField({
      name: 'iconType',
      title: 'Tipo de Icono',
      type: 'string',
      options: {
        list: [
          { title: 'Barco', value: 'Ship' },
          { title: 'Premio', value: 'Award' },
          { title: 'Usuarios', value: 'Users' },
          { title: 'Paquete', value: 'Package' },
          { title: 'Tendencia', value: 'TrendingUp' },
          { title: 'Globo', value: 'Globe' },
          { title: 'Calendario', value: 'Calendar' },
        ],
      },
      initialValue: 'Package',
    }),
    defineField({
      name: 'order',
      title: 'Orden de visualización',
      type: 'number',
      description: 'Número para ordenar los elementos (menor número aparece primero)',
    }),
    defineField({
      name: 'active',
      title: 'Activo',
      type: 'boolean',
      initialValue: true,
      description: '¿Mostrar este elemento en el dashboard?',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'subtitle',
      category: 'category',
      status: 'status',
    },
    prepare(selection) {
      const { title, subtitle, category, status } = selection
      return {
        title: title,
        subtitle: `${category} - ${status}`,
        description: subtitle,
      }
    },
  },
})