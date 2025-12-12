"use client"

import { useState, useEffect } from "react"
import { db } from "@/lib/firebase"
import { collection, addDoc, getDocs, Timestamp } from "@firebase/firestore"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function TestFirestore() {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  const loadItems = async () => {
    try {
      setLoading(true)
      const querySnapshot = await getDocs(collection(db, "test-items"))
      const itemsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setItems(itemsData)
    } catch (error: any) {
      console.error("Error loading items:", error)
      alert("Error loading items: " + error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadItems()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    
    try {
      const docRef = await addDoc(collection(db, "test-items"), {
        title,
        description,
        created_at: Timestamp.now()
      })
      
      console.log("Document written with ID: ", docRef.id)
      alert("Saved successfully!")
      
      // Clear form
      setTitle("")
      setDescription("")
      
      // Reload items
      loadItems()
    } catch (error: any) {
      console.error("Error adding document: ", error)
      alert("Error saving: " + error.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Test Firestore Connection</h1>
      
      <form onSubmit={handleSubmit} className="mb-8 p-6 bg-slate-800 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">Add New Item</h2>
        
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Title</label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter title"
            className="bg-slate-700 border-slate-600 text-white"
            required
          />
        </div>
        
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Description</label>
          <Input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter description"
            className="bg-slate-700 border-slate-600 text-white"
            required
          />
        </div>
        
        <Button 
          type="submit" 
          disabled={saving}
          className="bg-blue-600 hover:bg-blue-700"
        >
          {saving ? "Saving..." : "Save Item"}
        </Button>
      </form>
      
      <div className="p-6 bg-slate-800 rounded-lg">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Items</h2>
          <Button 
            onClick={loadItems} 
            disabled={loading}
            variant="outline"
            className="border-slate-600 text-slate-300 hover:bg-slate-700"
          >
            {loading ? "Loading..." : "Refresh"}
          </Button>
        </div>
        
        {items.length === 0 ? (
          <p className="text-slate-400">No items found</p>
        ) : (
          <ul className="space-y-2">
            {items.map((item) => (
              <li key={item.id} className="p-3 bg-slate-700 rounded">
                <h3 className="font-medium">{item.title}</h3>
                <p className="text-sm text-slate-400">{item.description}</p>
                <p className="text-xs text-slate-500">ID: {item.id}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}