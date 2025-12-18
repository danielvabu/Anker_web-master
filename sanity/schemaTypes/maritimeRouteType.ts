import { defineField, defineType } from 'sanity'
import { RocketIcon } from '@sanity/icons'

export const maritimeRouteType = defineType({
  name: 'maritimeRoute',
  title: 'Rutas Marítimas',
  type: 'document',
  icon: RocketIcon,
  fields: [
    defineField({
      name: 'origin',
      title: 'Origen',
      type: 'string',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'destination',
      title: 'Destino',
      type: 'string',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'frequency',
      title: 'Frecuencia',
      type: 'string',
      options: {
        list: [
          { title: 'Diario', value: 'Daily' },
          { title: 'Semanal', value: 'Weekly' },
          { title: 'Bisemanal', value: 'Bi-weekly' },
          { title: '3x semana', value: '3x week' },
          { title: 'Mensual', value: 'Monthly' },
        ],
      },
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'carrier',
      title: 'Transportista',
      type: 'string',
    }),
    defineField({
      name: 'status',
      title: 'Estado',
      type: 'string',
      options: {
        list: [
          { title: 'Activa', value: 'active' },
          { title: 'Estacional', value: 'seasonal' },
          { title: 'Alta Demanda', value: 'high-demand' },
          { title: 'Nueva', value: 'new' },
        ],
      },
      initialValue: 'active',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Orden de visualización',
      type: 'number',
      description: 'Número para ordenar las rutas (menor número aparece primero)',
    }),
    defineField({
      name: 'active',
      title: 'Activa',
      type: 'boolean',
      initialValue: true,
      description: '¿Mostrar esta ruta en el dashboard?',
    }),
  ],
  preview: {
    select: {
      title: 'origin',
      subtitle: 'destination',
      status: 'status',
    },
    prepare(selection) {
      const { title, subtitle, status } = selection
      return {
        title: `${title} → ${subtitle}`,
        subtitle: `Estado: ${status}`,
      }
    },
  },
})