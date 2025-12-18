"use client"

import { useState } from "react"
import Header from "@/components/Header"
import { BlogContent } from "@/components/blog-content"
import Footer from "@/components/Footer"

export default function BlogPage() {
  const [language, setLanguage] = useState<"en" | "es">("es")

  return (
    <main className="min-h-screen bg-white flex flex-col">
      <Header forceOpaque={true} language={language} setLanguage={setLanguage} />
      <BlogContent />
      <Footer language={language} />
    </main>
  )
}