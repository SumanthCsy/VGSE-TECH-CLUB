"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import { getServices } from "@/lib/firebase-utils"

interface Service {
  id: string
  name: string
  description: string
  image_url: string | null
  url: string
  created_at: any
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadServices = async () => {
      try {
        setLoading(true)
        const servicesData = await getServices()
        setServices(servicesData)
      } catch (error) {
        console.error("Error loading services:", error)
      } finally {
        setLoading(false)
      }
    }

    loadServices()
  }, [])

  const handleOpenService = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer")
  }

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

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">
            Our Services
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Explore the amazing projects and services created by our tech club members
          </p>
        </div>

        {services.length === 0 ? (
          <div className="text-center py-20">
            <h3 className="text-xl text-slate-400">No services available yet</h3>
            <p className="text-slate-500 mt-2">Check back later for exciting projects!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <Card 
                key={service.id} 
                className="bg-slate-800 border-slate-700 overflow-hidden hover:border-slate-600 transition-all duration-300"
              >
                {service.image_url ? (
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={service.image_url} 
                      alt={service.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="h-48 bg-gradient-to-r from-purple-900/50 to-blue-900/50 flex items-center justify-center">
                    <div className="text-4xl font-bold text-slate-600">
                      {service.name.charAt(0)}
                    </div>
                  </div>
                )}
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{service.name}</h3>
                  <p className="text-slate-400 mb-4 line-clamp-3">{service.description}</p>
                  
                  <Button 
                    onClick={() => handleOpenService(service.url)}
                    className="w-full gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                  >
                    Open Service
                    <ExternalLink size={16} />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  )
}