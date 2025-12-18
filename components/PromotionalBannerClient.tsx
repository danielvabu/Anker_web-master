"use client"
import { useState, useEffect } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import type { Banner, ImageProps } from "./types"

export default function PromotionalBannerClient({
  banner,
  imageProps,
}: {
  banner: Banner
  imageProps: ImageProps
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [isSmall, setIsSmall] = useState(false)

  // Extract only needed props; omit width/height because we use fill
  const { src, alt } = imageProps

  useEffect(() => {
  // Detect small screens (e.g., phones) to allow a larger relative size
  const handleResize = () => setIsSmall(window.innerWidth < 480)
  handleResize()
  window.addEventListener("resize", handleResize)

    // ...existing useEffect logic...
    const lastId = localStorage.getItem("lastBannerId")
    const lastTime = parseInt(localStorage.getItem("lastBannerShown") || "0", 10)
    const mins = (Date.now() - lastTime) / 60000
    if (banner._id !== lastId || mins >= banner.displayFrequency) {
      setIsOpen(true)
      localStorage.setItem("lastBannerId", banner._id)
      localStorage.setItem("lastBannerShown", Date.now().toString())
    }
  return () => window.removeEventListener("resize", handleResize)
  }, [banner])

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        key="banner-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        // reducimos el padding para que el modal llegue más al borde
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-60 p-2"
        onClick={() => setIsOpen(false)}
      >
        <motion.div
          key="banner-content"
          onClick={e => e.stopPropagation()}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, transition: { duration: 0.3 } }}
          exit={{ scale: 0.9, opacity: 0, transition: { duration: 0.2 } }}
          className="bg-white rounded-lg mx-auto relative overflow-hidden shadow-xl"
          style={{
            maxWidth: "95vw",
            maxHeight: "95vh",
          }}
        >
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-1 right-1 p-1.5 bg-white bg-opacity-60 rounded-full text-gray-700 hover:text-black hover:bg-opacity-80 z-20 transition-colors"
            aria-label="Close banner"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M10 8.586l4.95-4.95a1 1 0 111.414 1.414L11.414 10l4.95 4.95a1 1 0 11-1.414 1.414L10 11.414l-4.95 4.95a1 1 0 01-1.414-1.414L8.586 10l-4.95-4.95a1 1 0 011.414-1.414L10 8.586z"
                clipRule="evenodd"
              />
            </svg>
          </button>
  
          <a
            href={banner.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            style={{ maxHeight: "95vh", overflow: "hidden" }}
          >
            {/* Aspect Ratio 8:9 (portrait). Using aspect-ratio when supported and a padding-top fallback */}
            <div
              className="relative w-full max-h-[95vh]"
              style={{
                aspectRatio: '8 / 9',
                // Maximize size while respecting viewport. On very small widths we allow using height constraint first.
                width: isSmall
                  ? 'min(100vw, calc(100vh * 8 / 9))'
                  : 'min(95vw, calc(95vh * 8 / 9))',
                // Slight upscale on small screens for perceived larger banner if height allows
                transform: isSmall ? 'scale(1.06)' : 'none',
                transformOrigin: 'center',
                // Fallback spacer element below covers browsers without aspect-ratio
              }}
            >
              {/* The spacer div only applies if aspect-ratio isn't supported */}
              <div className="block w-full" style={{ paddingTop: '112.5%', display: 'none' }} aria-hidden />
              <Image
                src={src}
                alt={banner.title || alt || 'Promotional Banner'}
                fill
                priority
                className="object-cover select-none"
                sizes="(max-width: 640px) 95vw, (max-height: 700px) 70vh, 800px"
              />
            </div>
          </a>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}