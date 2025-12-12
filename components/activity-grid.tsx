"use client"

import { useState, useEffect } from "react"
import { ActivityCard } from "./activity-card"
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

export function ActivityGrid() {
  const [activities, setActivities] = useState<Activity[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadActivities = async () => {
      try {
        setLoading(true)
        const activitiesData = await getActivities()
        setActivities(activitiesData)
      } catch (error) {
        console.error("Error loading activities:", error)
      } finally {
        setLoading(false)
      }
    }

    loadActivities()
  }, [])

  if (loading) {
    return (
      <section id="activities" className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">
            Student Activities
          </h2>
          <p className="text-slate-400 text-lg">Discover and engage with our latest club activities</p>
        </div>
        <div className="flex justify-center items-center h-64">
          <Spinner />
        </div>
      </section>
    );
  }

  return (
    <section id="activities" className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">
          Student Activities
        </h2>
        <p className="text-slate-400 text-lg">Discover and engage with our latest club activities</p>
      </div>

      {activities.length === 0 ? (
        <div className="text-center py-20">
          <h3 className="text-xl text-slate-400">No activities available yet</h3>
          <p className="text-slate-500 mt-2">Check back later for exciting events!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      )}
    </section>
  )
}