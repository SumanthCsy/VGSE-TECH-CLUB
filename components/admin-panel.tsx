"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { LogOut, Edit2, Trash2, Upload, Plus } from "lucide-react"
import { 
  getActivities, 
  getServices, 
  getLinks, 
  addActivity, 
  addService, 
  addLink, 
  updateActivity, 
  updateService, 
  updateLink, 
  deleteActivity as deleteActivityFirebase, 
  deleteService as deleteServiceFirebase, 
  deleteLink as deleteLinkFirebase
} from "@/lib/firebase-utils"

interface Activity {
  id: string
  title: string
  description: string
  image_url: string | null
  category: string
  date: string
}

interface Service {
  id: string
  name: string
  description: string
  image_url: string | null
  url: string
}

interface Link {
  id: string
  title: string
  url: string
}

export function AdminPanel() {
  const [activities, setActivities] = useState<Activity[]>([])
  const [services, setServices] = useState<Service[]>([])
  const [links, setLinks] = useState<Link[]>([])
  const [activeTab, setActiveTab] = useState<"activities" | "services" | "links">("activities")
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    date: "",
    image_url: "",
    url: "",
    name: "", // for services
  })
  const [editingId, setEditingId] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [loading, setLoading] = useState(true)

  // Load data from Firebase on component mount
  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      const [activitiesData, servicesData, linksData] = await Promise.all([
        getActivities(),
        getServices(),
        getLinks()
      ])
      
      setActivities(activitiesData)
      setServices(servicesData)
      setLinks(linksData)
    } catch (error) {
      console.error("Error loading data:", error)
      alert("Failed to load data. Please refresh the page.")
    } finally {
      setLoading(false)
    }
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    
    const reader = new FileReader()
    reader.onloadend = () => {
      setFormData(prev => ({ ...prev, image_url: reader.result as string }))
      setUploading(false)
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      if (activeTab === "activities") {
        const activityData = {
          title: formData.title,
          description: formData.description,
          category: formData.category,
          date: formData.date,
          image_url: formData.image_url || null,
        }

        if (editingId) {
          await updateActivity(editingId, activityData)
          // Update local state
          setActivities(prev => prev.map(a => a.id === editingId ? {...activityData, id: editingId} as Activity : a))
        } else {
          const id = await addActivity(activityData)
          // Update local state
          setActivities(prev => [...prev, {...activityData, id} as Activity])
        }
      } else if (activeTab === "services") {
        const serviceData = {
          name: formData.name,
          description: formData.description,
          url: formData.url,
          image_url: formData.image_url || null,
        }

        if (editingId) {
          await updateService(editingId, serviceData)
          // Update local state
          setServices(prev => prev.map(s => s.id === editingId ? {...serviceData, id: editingId} as Service : s))
        } else {
          const id = await addService(serviceData)
          // Update local state
          setServices(prev => [...prev, {...serviceData, id} as Service])
        }
      } else if (activeTab === "links") {
        const linkData = {
          title: formData.title,
          url: formData.url,
        }

        if (editingId) {
          await updateLink(editingId, linkData)
          // Update local state
          setLinks(prev => prev.map(l => l.id === editingId ? {...linkData, id: editingId} as Link : l))
        } else {
          const id = await addLink(linkData)
          // Update local state
          setLinks(prev => [...prev, {...linkData, id} as Link])
        }
      }

      // Reset form after successful submission
      resetForm()
      alert(`${editingId ? 'Updated' : 'Created'} successfully!`)
    } catch (error: any) {
      console.error(`Error saving ${activeTab}:`, error)
      alert(`Error saving ${activeTab}: ${error.message || 'Please try again.'}`)
    } finally {
      setSubmitting(false)
    }
  }

  const handleEdit = (item: any) => {
    if (activeTab === "activities") {
      const activity = item as Activity
      setFormData({
        title: activity.title,
        description: activity.description,
        category: activity.category,
        date: activity.date,
        image_url: activity.image_url || "",
        url: "",
        name: "",
      })
    } else if (activeTab === "services") {
      const service = item as Service
      setFormData({
        name: service.name,
        description: service.description,
        url: service.url,
        image_url: service.image_url || "",
        title: "",
        category: "",
        date: "",
      })
    } else if (activeTab === "links") {
      const link = item as Link
      setFormData({
        title: link.title,
        url: link.url,
        description: "",
        category: "",
        date: "",
        image_url: "",
        name: "",
      })
    }
    setEditingId(item.id)
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm(`Are you sure you want to delete this ${activeTab.slice(0, -1)}?`)) return

    try {
      if (activeTab === "activities") {
        await deleteActivityFirebase(id)
        setActivities(prev => prev.filter(a => a.id !== id))
      } else if (activeTab === "services") {
        await deleteServiceFirebase(id)
        setServices(prev => prev.filter(s => s.id !== id))
      } else if (activeTab === "links") {
        await deleteLinkFirebase(id)
        setLinks(prev => prev.filter(l => l.id !== id))
      }
      alert("Deleted successfully!")
    } catch (error: any) {
      console.error(`Error deleting ${activeTab.slice(0, -1)}:`, error)
      alert(`Error deleting ${activeTab.slice(0, -1)}: ${error.message || 'Please try again.'}`)
    }
  }

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      category: "",
      date: "",
      image_url: "",
      url: "",
      name: "",
    })
    setEditingId(null)
    setShowForm(false)
  }

  const handleLogout = () => {
    localStorage.removeItem("isAdmin")
    window.location.href = "/"
  }

  const renderItemsList = () => {
    if (loading) {
      return (
        <div className="text-center py-12">
          <p className="text-slate-400">Loading...</p>
        </div>
      )
    }

    if (activeTab === "activities") {
      return activities.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-400">No activities yet</p>
          <Button 
            onClick={() => setShowForm(true)} 
            className="mt-4 gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
          >
            <Plus size={16} />
            Add First Activity
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {activities.map((activity) => (
            <Card
              key={activity.id}
              className="bg-slate-800 border-slate-700 p-4 hover:border-slate-600 transition-all duration-200"
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <h3 className="font-bold text-white mb-2">{activity.title}</h3>
                  <p className="text-slate-400 text-sm line-clamp-2">{activity.description}</p>
                  <div className="flex gap-4 mt-3 text-xs text-slate-500">
                    <span>{activity.category}</span>
                    <span>{new Date(activity.date).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" onClick={() => handleEdit(activity)} className="bg-blue-600 hover:bg-blue-700">
                    <Edit2 size={16} />
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleDelete(activity.id)}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )
    }

    if (activeTab === "services") {
      return services.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-400">No services yet</p>
          <Button 
            onClick={() => setShowForm(true)} 
            className="mt-4 gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
          >
            <Plus size={16} />
            Add First Service
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {services.map((service) => (
            <Card
              key={service.id}
              className="bg-slate-800 border-slate-700 p-4 hover:border-slate-600 transition-all duration-200"
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <h3 className="font-bold text-white mb-2">{service.name}</h3>
                  <p className="text-slate-400 text-sm line-clamp-2">{service.description}</p>
                  <div className="mt-3">
                    <a 
                      href={service.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 text-sm underline"
                    >
                      {service.url}
                    </a>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" onClick={() => handleEdit(service)} className="bg-blue-600 hover:bg-blue-700">
                    <Edit2 size={16} />
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleDelete(service.id)}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )
    }

    // Links tab
    return links.length === 0 ? (
      <div className="text-center py-12">
        <p className="text-slate-400">No links yet</p>
        <Button 
          onClick={() => setShowForm(true)} 
          className="mt-4 gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
        >
          <Plus size={16} />
          Add First Link
        </Button>
      </div>
    ) : (
      <div className="space-y-4">
        {links.map((link) => (
          <Card
            key={link.id}
            className="bg-slate-800 border-slate-700 p-4 hover:border-slate-600 transition-all duration-200"
          >
            <div className="flex justify-between items-start gap-4">
              <div className="flex-1">
                <h3 className="font-bold text-white mb-2">{link.title}</h3>
                <div>
                  <a 
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 text-sm underline"
                  >
                    {link.url}
                  </a>
                </div>
              </div>

              <div className="flex gap-2">
                <Button size="sm" onClick={() => handleEdit(link)} className="bg-blue-600 hover:bg-blue-700">
                  <Edit2 size={16} />
                </Button>
                <Button
                  size="sm"
                  onClick={() => handleDelete(link.id)}
                  className="bg-red-600 hover:bg-red-700"
                >
                  <Trash2 size={16} />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          Admin Panel
        </h1>
        <Button onClick={handleLogout} className="gap-2 bg-red-600 hover:bg-red-700">
          <LogOut size={18} />
          Logout
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-700 mb-8">
        <button
          className={`px-4 py-2 font-medium ${
            activeTab === "activities"
              ? "text-blue-400 border-b-2 border-blue-400"
              : "text-slate-400 hover:text-slate-200"
          }`}
          onClick={() => {
            setActiveTab("activities")
            resetForm()
          }}
        >
          Activities
        </button>
        <button
          className={`px-4 py-2 font-medium ${
            activeTab === "services"
              ? "text-blue-400 border-b-2 border-blue-400"
              : "text-slate-400 hover:text-slate-200"
          }`}
          onClick={() => {
            setActiveTab("services")
            resetForm()
          }}
        >
          Services
        </button>
        <button
          className={`px-4 py-2 font-medium ${
            activeTab === "links"
              ? "text-blue-400 border-b-2 border-blue-400"
              : "text-slate-400 hover:text-slate-200"
          }`}
          onClick={() => {
            setActiveTab("links")
            resetForm()
          }}
        >
          Links
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items List */}
        <div className={`${showForm ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h2>
            <Button 
              onClick={() => setShowForm(true)} 
              className="gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
            >
              <Plus size={16} />
              Add New {activeTab.slice(0, -1)}
            </Button>
          </div>

          {renderItemsList()}
        </div>

        {/* Form - only show when showForm is true */}
        {showForm && (
          <div className="lg:col-span-1">
            <Card className="bg-slate-800 border-slate-700 p-6 sticky top-24">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">
                  {editingId 
                    ? `Edit ${activeTab.charAt(0).toUpperCase() + activeTab.slice(1, -1)}` 
                    : `Create New ${activeTab.charAt(0).toUpperCase() + activeTab.slice(1, -1)}`}
                </h2>
                <Button 
                  onClick={resetForm} 
                  variant="outline" 
                  className="text-slate-400 border-slate-600 hover:bg-slate-700"
                >
                  Cancel
                </Button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Conditional fields based on active tab */}
                {activeTab === "activities" && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
                      <Input
                        value={formData.title}
                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="Activity title"
                        className="bg-slate-700 border-slate-600 text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
                      <Textarea
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="Activity description"
                        className="bg-slate-700 border-slate-600 text-white"
                        rows={4}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
                      <Input
                        value={formData.category}
                        onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                        placeholder="e.g., Workshop, Hackathon, Meetup"
                        className="bg-slate-700 border-slate-600 text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Date</label>
                      <Input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                        className="bg-slate-700 border-slate-600 text-white"
                        required
                      />
                    </div>
                  </>
                )}

                {activeTab === "services" && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Service Name</label>
                      <Input
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Service name"
                        className="bg-slate-700 border-slate-600 text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
                      <Textarea
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="Service description"
                        className="bg-slate-700 border-slate-600 text-white"
                        rows={4}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">URL</label>
                      <Input
                        value={formData.url}
                        onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
                        placeholder="https://example.com"
                        className="bg-slate-700 border-slate-600 text-white"
                        required
                      />
                    </div>
                  </>
                )}

                {activeTab === "links" && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Link Title</label>
                      <Input
                        value={formData.title}
                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="Link title"
                        className="bg-slate-700 border-slate-600 text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">URL</label>
                      <Input
                        value={formData.url}
                        onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
                        placeholder="https://example.com"
                        className="bg-slate-700 border-slate-600 text-white"
                        required
                      />
                    </div>
                  </>
                )}

                {/* Image upload for activities and services */}
                {(activeTab === "activities" || activeTab === "services") && (
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Image</label>
                    <div className="flex items-center gap-2">
                      <Input
                        value={formData.image_url}
                        onChange={(e) => setFormData(prev => ({ ...prev, image_url: e.target.value }))}
                        placeholder="Paste image URL or upload below"
                        className="bg-slate-700 border-slate-600 text-white flex-1"
                      />
                      <label className="cursor-pointer">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                          disabled={uploading}
                        />
                        <Button
                          type="button"
                          variant="outline"
                          className="gap-2"
                          disabled={uploading}
                        >
                          <Upload size={16} />
                          {uploading ? "Converting..." : "Upload"}
                        </Button>
                      </label>
                    </div>
                    {formData.image_url && (
                      <div className="mt-2">
                        <img 
                          src={formData.image_url} 
                          alt="Preview" 
                          className="w-full h-32 object-cover rounded-md"
                        />
                      </div>
                    )}
                  </div>
                )}

                <div className="flex gap-2 pt-4">
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                  >
                    {submitting ? "Saving..." : editingId ? "Update" : "Create"}
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}