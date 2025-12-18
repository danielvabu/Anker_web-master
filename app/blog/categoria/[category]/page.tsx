"use client"

import { useState, use } from "react" // Import React.use
import Header from "@/components/Header" 
import { CategoryContent } from "@/components/blog-content"
import Footer from "@/components/Footer"

export const runtime = 'edge';

export default function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const [language, setLanguage] = useState<"en" | "es">("es")
  const { category } = use(params) // Unwrap the params Promise

  return (
    <main className="min-h-screen bg-white flex flex-col">
      <Header forceOpaque={true} language={language} setLanguage={setLanguage} />
      <CategoryContent category={category} />
      <Footer language={language} />
    </main>
  )
}