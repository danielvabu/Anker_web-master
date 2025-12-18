"use client"

import { useState } from "react"
import { use } from "react" // Import React.use
import Header from "@/components/Header"
import { BlogPostContent } from "@/components/blog-content"
import Footer from "@/components/Footer"

export const runtime = 'edge';

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const [language, setLanguage] = useState<"en" | "es">("es")
  const { slug } = use(params) // Unwrap the params Promise

  return (
    <main className="min-h-screen bg-white flex flex-col">
      <Header forceOpaque={true} language={language} setLanguage={setLanguage} />
      <BlogPostContent slug={slug} />
      <Footer language={language} />
    </main>
  )
}