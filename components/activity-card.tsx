"use client"

import { useRouter } from "next/navigation"
import { ChevronRight, Calendar, Tag } from "lucide-react"
import Link from "next/link"

interface Activity {
  id: string
  title: string
  description: string
  image_url: string | null
  category: string
  date: string
}

export function ActivityCard({ activity }: { activity: Activity }) {
  const router = useRouter()
  const date = new Date(activity.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })

  return (
    <Link href={`/activity/${activity.id}`}>
      <div className="group cursor-pointer h-full">
        <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20 h-full flex flex-col">
          {/* Image */}
          <div className="relative h-48 bg-gradient-to-br from-purple-600/20 to-blue-600/20 overflow-hidden">
            {activity.image_url ? (
              <img
                src={activity.image_url || "/placeholder.svg"}
                alt={activity.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-4xl text-purple-400/30">✨</div>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>

          {/* Content */}
          <div className="flex-1 p-6 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors duration-200 line-clamp-2">
                {activity.title}
              </h3>
              <ChevronRight
                className="text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all duration-200 flex-shrink-0 mt-1"
                size={20}
              />
            </div>

            <p className="text-slate-400 text-sm line-clamp-2 flex-1">{activity.description}</p>

            {/* Footer */}
            <div className="flex items-center gap-4 pt-4 border-t border-slate-700">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Calendar size={16} />
                <span>{date}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Tag size={16} className="text-purple-400" />
                <span className="text-purple-400 font-medium">{activity.category}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
