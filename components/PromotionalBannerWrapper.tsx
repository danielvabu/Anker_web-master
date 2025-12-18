// filepath: c:/Users/david/Documents/Anker/anker/components/PromotionalBannerWrapper.tsx
"use client"
import { useState, useEffect } from "react"
import type { Banner, ImageProps } from "./types"
import PromotionalBannerClient from "./PromotionalBannerClient"
import { client } from "@/sanity/lib/client"
import { urlFor } from "@/sanity/lib/image"

export default function PromotionalBannerWrapper({
  language,
}: { language: "en" | "es" }) {
  const [banner, setBanner] = useState<Banner | null>(null)
  const [imgProps, setImgProps] = useState<ImageProps | null>(null)

  useEffect(() => {
    ;(async () => {
      const now = new Date().toISOString()
      const query = `
        *[_type=="promotionalBanner" && active==true
          && (language==$lang || language=='all')
          && (startDate==null || startDate<= $now)
          && (endDate==null || endDate>= $now)
        ] | order(_createdAt desc)[0]{
          _id, title, url, displayFrequency,
          mainImage{ asset->{url, metadata{dimensions}}, alt }
        }
      `
      const data = await client.fetch<Banner | null>(query, {
        now,
        lang: language,
      })
      if (!data) return
      setBanner(data)

      const { width = 1000, height = 1000 } =
        data.mainImage.asset.metadata?.dimensions || {}
      setImgProps({
        src: urlFor(data.mainImage).url(),
        alt: data.mainImage.alt || data.title,
        width,
        height,
      })
    })()
  }, [language])

  if (!banner || !imgProps) return null
  return <PromotionalBannerClient banner={banner} imageProps={imgProps} />
}