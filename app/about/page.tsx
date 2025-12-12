import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Users, Target, Sparkles, Code } from "lucide-react"

export default function AboutPage() {
  const features = [
    {
      icon: Users,
      title: "Community",
      description: "Join a vibrant community of students passionate about technology",
    },
    {
      icon: Target,
      title: "Growth",
      description: "Develop your skills through hands-on workshops and projects",
    },
    {
      icon: Code,
      title: "Innovation",
      description: "Explore cutting-edge technologies and solutions",
    },
    {
      icon: Sparkles,
      title: "Excellence",
      description: "Strive for excellence in everything we do",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 py-20">
        {/* Header */}
        <div className="text-center mb-16 pt-12">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-6">
            About VGSE TECH CLUB
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            We are a student-driven community dedicated to fostering innovation, collaboration, and technical excellence
            at Vaageswari College of Engineering.
          </p>
        </div>

        {/* Mission Section */}
        <div className="mb-20">
          <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700 p-8 md:p-12">
            <h2 className="text-3xl font-bold text-white mb-4">Our Mission</h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              At VGSE TECH CLUB, we believe in the power of learning together. Our mission is to create an inclusive
              platform where students can explore technology, build meaningful connections, and rise together as
              innovators and leaders in the digital world. Through workshops, hackathons, and collaborative projects, we
              empower students to transform their ideas into reality.
            </p>
          </Card>
        </div>

        {/* Features */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white text-center mb-12">What We Do</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card
                  key={index}
                  className="bg-slate-800/50 border-slate-700 p-8 hover:border-purple-500/50 transition-all duration-300"
                >
                  <Icon className="text-purple-400 mb-4" size={32} />
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-400">{feature.description}</p>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <Card className="bg-gradient-to-br from-purple-600/10 to-blue-600/10 border-purple-500/30 p-8 text-center">
            <div className="text-4xl font-bold text-purple-400 mb-2">10+</div>
            <p className="text-slate-300">Active Members</p>
          </Card>
          <Card className="bg-gradient-to-br from-purple-600/10 to-blue-600/10 border-purple-500/30 p-8 text-center">
            <div className="text-4xl font-bold text-purple-400 mb-2">20+</div>
            <p className="text-slate-300">Annual Events</p>
          </Card>
          <Card className="bg-gradient-to-br from-purple-600/10 to-blue-600/10 border-purple-500/30 p-8 text-center">
            <div className="text-4xl font-bold text-purple-400 mb-2">100%</div>
            <p className="text-slate-300">Free & Open</p>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  )
}
