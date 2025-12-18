"use client"
import { useEffect, useState } from "react"
import { motion, Variants } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { client } from "@/sanity/lib/client"
import { urlFor } from "@/sanity/lib/image"

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
}

// Define a proper type for Sanity images
interface SanityImage {
  _type: string;
  asset: {
    _ref: string;
    _type: string;
  };
}

interface Post {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  excerpt: string;
  mainImage?: SanityImage; // Use the specific type instead of any
  publishedAt: string;
  categories?: {
    title: string;
  }[];
}

interface BlogSectionProps {
  language: "en" | "es";
}

export default function BlogSection({ language }: BlogSectionProps) {
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const heading = "BLOG"
  const tagline =
    language === "en"
      ? "Latest news and updates in the logistics sector"
      : "Últimas noticias y actualizaciones del sector logístico"

  useEffect(() => {
    const fetchPosts = async () => {
      setIsLoading(true)
      setError(null)
      try {
        // First try to fetch with language filter
        let query = `*[_type == "post" && language == $language] | order(publishedAt desc)[0...3]{
          _id,
          title,
          slug,
          excerpt,
          mainImage,
          publishedAt,
          categories[]->{title}
        }`

        let result = await client.fetch(query, { language })
        console.log(`Query results with language filter (${language}):`, result)

        // If no results, try without language filter
        if (result.length === 0) {
          console.log("No posts found with language filter, trying without filter")
          query = `*[_type == "post"] | order(publishedAt desc)[0...3]{
            _id,
            title,
            slug,
            excerpt,
            mainImage,
            publishedAt,
            categories[]->{title}
          }`
          result = await client.fetch(query)
          console.log("Query results without language filter:", result)
        }

        // If we have results, use them
        if (result.length > 0) {
          setPosts(result)
        } else {
          console.log("No posts found in the Sanity dataset")
          setError("No posts found")
        }
      } catch (error) {
        console.error("Error fetching blog posts:", error)
        setError("Failed to fetch blog posts")
      } finally {
        setIsLoading(false)
      }
    }

    fetchPosts()
  }, [language])

  // Format date based on language
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return language === "en"
      ? date.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" })
      : date.toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" })
  }

  return (
    <motion.div
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-white py-16"
    >
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2
          variants={itemVariants}
          className="text-center text-5xl font-bold mb-4 text-[#1C89BB]"
        >
          {heading}
        </motion.h2>
        <motion.p
          variants={itemVariants}
          transition={{ delay: 0.2 }}
          className="text-center text-xl text-gray-600 mb-16"
        >
          {tagline}
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            // Loading state - show skeletons
            Array.from({ length: 3 }).map((_, index) => (
              <motion.div
                key={`skeleton-${index}`}
                variants={itemVariants}
                transition={{ delay: index * 0.2 }}
                className="animate-pulse"
              >
                <Card className="overflow-hidden">
                  <div className="relative h-48 bg-gray-200"></div>
                  <CardHeader>
                    <div className="flex justify-between items-center mb-2">
                      <div className="w-20 h-4 bg-gray-200 rounded"></div>
                      <div className="w-24 h-4 bg-gray-200 rounded"></div>
                    </div>
                    <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-200 rounded"></div>
                      <div className="h-4 bg-gray-200 rounded"></div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          ) : error ? (
            <div className="col-span-3 text-center text-gray-500 py-12">
              {error}
              <div className="mt-4">
                <code className="bg-gray-100 p-2 rounded text-sm">
                  Check the browser console for details
                </code>
              </div>
            </div>
          ) : posts.length > 0 ? (
            posts.map((post, index) => (
              <motion.div
                key={post._id}
                variants={itemVariants}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-48">
                    <Image
                      src={
                        post.mainImage
                          ? urlFor(post.mainImage).url()
                          : `/placeholder.svg?height=200&width=400&text=${encodeURIComponent(post.title)}`
                      }
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-[#1C89BB]">
                        {post.categories && post.categories.length > 0
                          ? post.categories[0].title
                          : language === "en"
                          ? "Uncategorized"
                          : "Sin categoría"}
                      </span>
                      <span className="text-sm text-gray-500">
                        {formatDate(post.publishedAt)}
                      </span>
                    </div>
                    <CardTitle className="text-xl font-bold text-[#0f4b66]">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{post.excerpt}</p>
                    <Link href={`/blog/${post.slug.current}`}>
                      <motion.span
                        className="inline-block mt-4 text-[#1C89BB] hover:text-[#0f4b66] font-semibold transition-colors cursor-pointer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {language === "en" ? "Read more →" : "Leer más →"}
                      </motion.span>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          ) : (
            <div className="col-span-3 text-center text-gray-500 py-12">
              {language === "en" 
                ? "No blog posts found. Check back soon!" 
                : "No se encontraron publicaciones. ¡Vuelve pronto!"}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}