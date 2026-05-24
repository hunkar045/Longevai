'use client'

import { Github, Linkedin, Twitter, Mail } from 'lucide-react'

const SOCIAL_LINKS = {
  github: 'https://github.com/hunkar045/longevai',
  linkedin: 'https://www.linkedin.com/in/hunkar-chaware-648311245?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
  twitter: 'https://twitter.com/longevai',
  email: 'contact@longevai.com',
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 backdrop-blur-glass bg-primary-navy/30 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-purple flex items-center justify-center">
                <span className="text-white font-bold">∞</span>
              </div>
              <span className="text-white font-bold text-lg">LongevAI</span>
            </div>
            <p className="text-gray-400 text-sm">
              AI-powered preventive healthcare and longevity assistant.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="/" className="hover:text-white transition">
                  Dashboard
                </a>
              </li>
              <li>
                <a href="/calculator" className="hover:text-white transition">
                  Calculator
                </a>
              </li>
              <li>
                <a href="/coach" className="hover:text-white transition">
                  AI Coach
                </a>
              </li>
            </ul>
          </div>

          {/* Hackathon */}
          <div>
            <h4 className="text-white font-semibold mb-4">Hackathon</h4>
            <p className="text-gray-400 text-sm mb-4">
              🏆 Built for Caltech Longevity Hackathon 2026
            </p>
            <div className="flex gap-4">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-accent-cyan transition"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-accent-cyan transition"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={SOCIAL_LINKS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-accent-cyan transition"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="text-gray-400 hover:text-accent-cyan transition"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <p className="text-center text-gray-500 text-sm">
            © 2026 LongevAI. Built with ❤️ for the future of healthcare.
          </p>
        </div>
      </div>
    </footer>
  )
}
