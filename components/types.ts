// filepath: c:/Users/david/Documents/Anker/anker/components/types.ts
export interface PromotionalBannerProps {
  language: "en" | "es"
}

export interface Banner {
  _id: string
  title: string
  url: string
  displayFrequency: number
  mainImage: {
    asset: {
      url: string
      metadata?: { dimensions?: { width?: number; height?: number } }
    }
    alt?: string
  }
}

export interface ImageProps {
  src: string
  alt: string
  width: number
  height: number
}