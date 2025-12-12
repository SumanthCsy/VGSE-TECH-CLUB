"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowLeft, Calendar, Tag } from "lucide-react"
import Link from "next/link"
import { Spinner } from "@/components/ui/spinner"
import { getActivities } from "@/lib/firebase-utils"

interface Activity {
  id: string
  title: string
  description: string
  image_url: string | null
  category: string
  date: string
  created_at: any
}

export default function ActivityPage() {
  const params = useParams()
  const [activity, setActivity] = useState<Activity | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadActivity = async () => {
      try {
        setLoading(true)
        const activities = await getActivities()
        const foundActivity = activities.find((a: Activity) => a.id === params.id)
        if (foundActivity) {
          setActivity(foundActivity)
        }
      } catch (error) {
        console.error("Error loading activity:", error)
      } finally {
        setLoading(false)
      }
    }

    if (params.id) {
      loadActivity()
    }
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <Navigation />
        <div className="flex justify-center items-center h-[calc(100vh-64px)]">
          <Spinner />
        </div>
        <Footer />
      </div>
    );
  }

  if (!activity) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center py-20">
            <h1 className="text-3xl font-bold text-white mb-4">Activity Not Found</h1>
            <p className="text-slate-400 mb-8">The activity you're looking for doesn't exist or has been removed.</p>
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-300"
            >
              <ArrowLeft size={18} />
              Back to Home
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-20">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-200 mb-8 transition-colors"
        >
          <ArrowLeft size={18} />
          Back to Activities
        </Link>
        
        <article className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden">
          {activity.image_url ? (
            <div className="h-64 md:h-96 overflow-hidden">
              <img 
                src={activity.image_url} 
                alt={activity.title} 
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="h-64 md:h-96 bg-gradient-to-r from-purple-900/50 to-blue-900/50 flex items-center justify-center">
              <div className="text-6xl font-bold text-slate-600">
                {activity.title.charAt(0)}
              </div>
            </div>
          )}
          
          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-purple-900/30 text-purple-400 rounded-full text-sm">
                <Tag size={16} />
                {activity.category}
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-900/30 text-blue-400 rounded-full text-sm">
                <Calendar size={16} />
                {new Date(activity.date).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </span>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">
              {activity.title}
            </h1>
            
            <div className="prose prose-invert max-w-none">
              <p className="text-slate-300 text-lg leading-relaxed">
                {activity.description}
              </p>
            </div>
          </div>
        </article>
      </div>
      
      <Footer />
    </div>
  )
}