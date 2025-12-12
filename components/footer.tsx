import { Mail, Github, Linkedin } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-800 bg-slate-950/50 backdrop-blur-sm mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center">
              <img 
                src="/vgsetech.png" 
                alt="VGSE Tech Club Logo" 
                className="h-8 w-auto"
              />
            </div>
            <p className="text-slate-400 text-sm">Student Activity Center at Vaageswari College Of Engineering</p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#" className="hover:text-slate-200 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#activities" className="hover:text-slate-200 transition-colors">
                  Activities
                </a>
              </li>
              <li>
                <a href="/services" className="hover:text-slate-200 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-slate-200 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="/admin" className="hover:text-slate-200 transition-colors">
                  Admin Panel
                </a>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div className="space-y-4">
            <h4 className="font-semibold text-white">Information</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Learn Together</li>
              <li>Rise Together</li>
              <li>Innovate & Create</li>
              <li>Community First</li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-white">Connect</h4>
            <div className="flex gap-4">
              <a href="mailto:contact@vgse-tech.com" className="text-slate-400 hover:text-purple-400 transition-colors">
                <Mail size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm text-center md:text-left">
              © {currentYear} VGSE TECH CLUB. All rights reserved.
            </p>
            <p className="text-slate-500 text-sm font-light">
              Designed & Developed By{" "}
              <a
                href="https://sumanthcsy.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-400 hover:text-purple-300 transition-colors font-medium cursor-pointer"
              >
                @Sumanth Csy
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}