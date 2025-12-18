"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, Variants } from "framer-motion"
import {
  Search,
  ArrowLeft,
  ArrowRight,
  Calendar,
  User,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { urlFor } from "@/sanity/lib/image"
import { client } from "@/sanity/lib/client"
import { NewsletterSignup } from "./newsletter-signup"
import { groq } from "next-sanity"
import { PortableText } from "@portabletext/react"
import type { PortableTextBlock } from "@portabletext/react"

// Create a motion-enhanced version of Next.js Image
const MotionImage = motion(Image)

// Animation variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { 
      when: "beforeChildren", 
      staggerChildren: 0.2 
    } 
  },
}

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const zoomIn: Variants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { scale: 1, opacity: 1 },
}

const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { 
      type: "spring", 
      stiffness: 100 
    } 
  },
}

const slideInRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { 
      type: "spring", 
      stiffness: 100 
    } 
  },
}

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
}

// Sanity types
interface SanityImage {
  _type: "image"
  asset: {
    _ref: string
    _type: "reference"
  }
  alt?: string
}

interface Post {
  _id: string
  title: string
  slug: {
    current: string
  }
  mainImage: SanityImage
  categories: Array<{
    _id: string
    title: string
  }>
  author: {
    name: string
    image: SanityImage
  }
  publishedAt: string
  body: PortableTextBlock[]
  excerpt?: string
}

interface Category {
  _id: string
  title: string
  description?: string
}

// Sanity Queries
const postQuery = groq`
  *[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    mainImage,
    categories[]->{
      _id,
      title
    },
    author->{
      name,
      image
    },
    publishedAt,
    body,
    excerpt
  }
`

const categoryQuery = groq`
  *[_type == "category"] {
    _id,
    title,
    description
  }
`

const categoryPostsQuery = groq`
  *[_type == "post" && $categoryId in categories[]._ref] | order(publishedAt desc) {
    _id,
    title,
    slug,
    mainImage,
    categories[]->{
      _id,
      title
    },
    author->{
      name,
      image
    },
    publishedAt,
    body,
    excerpt
  }
`

const singlePostQuery = groq`
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    mainImage,
    categories[]->{
      _id,
      title
    },
    author->{
      name,
      image
    },
    publishedAt,
    body,
    excerpt
  }
`

// BlogSearch Component
function BlogSearch({ onSearch }: { onSearch: (query: string) => void }) {
  return (
    <motion.div 
      variants={fadeInUp}
      className="relative mb-8"
    >
      <Input
        type="text"
        placeholder="Buscar..."
        onChange={(e) => onSearch(e.target.value)}
        className="pl-10 border-[#1C89BB]/20 focus:border-[#1C89BB] transition-all"
      />
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#1C89BB]" />
    </motion.div>
  )
}

// PostsList Component
function PostsList({ posts }: { posts: Post[] }) {
  if (!posts.length) {
    return <motion.p variants={fadeInUp} className="text-gray-600 font-montserrat">No se encontraron artículos.</motion.p>
  }

  return (
    <motion.div 
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {posts.map((post) => (
        <motion.div 
          key={post._id} 
          variants={fadeInUp}
          whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
          className="bg-white rounded-lg shadow-md p-6 border border-[#1C89BB]/10 hover:border-[#1C89BB]/30 transition-all"
        >
          <div className="flex items-center text-sm text-gray-500 mb-2">
            {post.categories?.map((cat) => (
              <span key={cat._id} className="mr-2 bg-[#1C89BB]/10 text-[#0F4B66] px-2 py-0.5 rounded-full text-xs">
                {cat.title}
              </span>
            ))}
            <span className="mx-2">•</span>
            <span className="flex items-center">
              <Calendar className="h-4 w-4 mr-1 text-[#1C89BB]" />
              {new Date(post.publishedAt).toLocaleDateString("es-ES", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
          {post.mainImage && (
            <div className="overflow-hidden rounded-md mb-4">
              <MotionImage
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
                src={urlFor(post.mainImage).width(800).height(400).url()}
                alt={post.mainImage.alt || post.title}
                width={800}
                height={400}
                className="w-full h-48 object-cover rounded transition-transform"
              />
            </div>
          )}
          <h3 className="text-xl font-semibold text-[#0F4B66] mb-2">
            {post.title}
          </h3>
          <Link
            href={`/blog/${post.slug.current}`}
            className="inline-flex items-center text-[#1C89BB] hover:text-[#0F4B66] transition-colors"
          >
            Leer más
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </motion.div>
      ))}
    </motion.div>
  )
}

// BlogCategories Component
export function BlogCategories() {
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    const fetchCategories = async () => {
      const categories = await client.fetch(categoryQuery)
      setCategories(categories)
    }
    fetchCategories()
  }, [])

  return (
    <motion.div 
      variants={zoomIn}
      initial="hidden"
      animate="visible"
      className="bg-white rounded-lg shadow-md p-6 border border-[#1C89BB]/20"
    >
      <h2 className="text-xl font-bold text-[#0F4B66] mb-4">Categorías</h2>
      <motion.div 
        variants={staggerContainer}
        className="space-y-2"
      >
        {categories.map((category) => (
          <motion.div key={category._id} variants={fadeInUp}>
            <Link
              href={`/blog/categoria/${category._id}`}
              className="flex items-center justify-between py-2 px-3 rounded-md hover:bg-[#1C89BB]/10 transition-colors"
            >
              <span className="text-[#0F4B66] font-montserrat">{category.title}</span>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}

// Main blog content with improved search functionality
export function BlogContent() {
  const [posts, setPosts] = useState<Post[]>([])
  const [searchResults, setSearchResults] = useState<Post[] | null>(null)
  const [searchQuery, setSearchQuery] = useState<string>("")

  useEffect(() => {
    const fetchPosts = async () => {
      const posts = await client.fetch(postQuery)
      setPosts(posts)
    }
    fetchPosts()
  }, [])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    
    if (!query.trim()) {
      setSearchResults(null)
      return
    }
    
    const lowerQuery = query.toLowerCase()
    const filteredPosts = posts.filter((post) =>
      post.title.toLowerCase().includes(lowerQuery) ||
      (post.excerpt && post.excerpt.toLowerCase().includes(lowerQuery)) ||
      (post.categories &&
        post.categories.some((cat) => cat.title.toLowerCase().includes(lowerQuery)))
    )
    
    setSearchResults(filteredPosts)
  }

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex-1 py-16 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          variants={fadeInUp}
          className="text-center mb-12 pt-16"
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-4xl font-bold text-[#0F4B66] mb-4">Blog</h1>
            <div className="w-16 h-1 bg-[#1C89BB] mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-montserrat">
              Descubre las últimas tendencias, consejos prácticos y novedades del sector.
            </p>
          </motion.div>
        </motion.div>
        <BlogSearch onSearch={handleSearch} />
        {searchQuery && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 text-[#0F4B66]"
          >
            {searchResults?.length 
              ? `Mostrando ${searchResults.length} resultados para "${searchQuery}"`
              : `No se encontraron resultados para "${searchQuery}"`}
          </motion.div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div 
            variants={slideInLeft}
            className="lg:col-span-2"
          >
            <PostsList posts={searchResults || posts} />
          </motion.div>
          <motion.div 
            variants={slideInRight}
            className="space-y-8"
          >
            <BlogCategories />
            <NewsletterSignup />
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

// BlogPost Content
export function BlogPostContent({ slug }: { slug: string }) {
  const [post, setPost] = useState<Post | null>(null)

  useEffect(() => {
    const fetchPost = async () => {
      const post = await client.fetch(singlePostQuery, { slug })
      setPost(post)
    }
    fetchPost()
  }, [slug])

  if (!post)
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex justify-center items-center h-64"
      >
        <div className="w-16 h-16 border-4 border-t-[#1C89BB] border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
      </motion.div>
    )

  return (
    <motion.article 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="py-16"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <motion.div variants={slideInLeft}>
          <Link
            href="/blog"
            className="inline-flex items-center text-[#1C89BB] hover:text-[#0F4B66] mb-8 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver al blog
          </Link>
        </motion.div>
        {post.mainImage && (
          <motion.div 
            variants={zoomIn}
            className="overflow-hidden rounded-xl mb-8"
          >
            <MotionImage
              src={urlFor(post.mainImage).width(800).height(400).url()}
              alt={post.mainImage.alt || post.title}
              width={800}
              height={400}
              className="w-full h-[400px] object-cover rounded-xl"
            />
          </motion.div>
        )}
        <motion.div variants={fadeInUp} className="mb-8">
          <h1 className="text-4xl font-bold text-[#0F4B66] mb-4">{post.title}</h1>
          <div className="flex flex-wrap gap-4 text-gray-600">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2 text-[#1C89BB]" />
              {new Date(post.publishedAt).toLocaleDateString("es-ES")}
            </div>
            <div className="flex items-center">
              <User className="h-4 w-4 mr-2 text-[#1C89BB]" />
              Por {post.author?.name}
            </div>
          </div>
        </motion.div>
        <motion.div 
          variants={fadeInUp}
          className="prose prose-lg max-w-none"
        >
          <PortableText value={post.body} />
        </motion.div>
        <motion.div variants={fadeInUp} className="border-t border-gray-200 pt-8 mt-8">
          {post.categories?.map((category) => (
            <Link
              key={category._id}
              href={`/blog/categoria/${category._id}`}
              className="bg-[#1C89BB]/10 text-[#0F4B66] px-4 py-1 rounded-full hover:bg-[#1C89BB]/20 transition-colors mr-2"
            >
              {category.title}
            </Link>
          ))}
        </motion.div>
      </div>
    </motion.article>
  )
}

export function CategoryContent({ category }: { category: string }) {
  const [posts, setPosts] = useState<Post[]>([])
  const [categoryInfo, setCategoryInfo] = useState<Category | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchCategoryPosts = async () => {
      try {
        const categoryData = await client.fetch(
          `*[_type == "category" && _id == $categoryId][0]`,
          { categoryId: category }
        )
        setCategoryInfo(categoryData)

        const categoryPosts = await client.fetch(categoryPostsQuery, {
          categoryId: category,
        })
        setPosts(categoryPosts)
      } catch (error) {
        console.error("Error fetching category posts:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchCategoryPosts()
  }, [category])

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-16 h-16 border-4 border-t-[#1C89BB] border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
      </div>
    )
  if (!categoryInfo)
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl text-[#0F4B66]">Category not found</div>
      </div>
    )

    return (
      <div className="flex-1 pt-28 pb-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[#0F4B66] mb-4">
              {categoryInfo.title}
            </h1>
            <div className="w-16 h-1 bg-[#1C89BB] mx-auto mb-6"></div>
            {categoryInfo.description && (
              <p className="text-lg text-gray-600 max-w-2xl mx-auto font-montserrat">
                {categoryInfo.description}
              </p>
            )}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <PostsList posts={posts} />
            </div>
            <div className="space-y-8">
              <BlogCategories />
              <NewsletterSignup />
            </div>
          </div>
        </div>
      </div>
    )
  }