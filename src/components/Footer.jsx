import { Mail, Phone, GitBranch } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-secondary/5 dark:bg-dark/50 py-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6">
          <h3 className="text-2xl font-bold text-foreground">A. Charukesh</h3>

          <div className="flex justify-center space-x-6">
            <a
              href="https://github.com/charukesh23"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-secondary/10 transition-colors duration-200"
              aria-label="GitHub"
            >
              <svg className="w-6 h-6 text-foreground" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.627 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.208-6.086 8.208-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/charukesh-anumanchipallicharukesh-801723293/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-secondary/10 transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <svg className="w-6 h-6 text-foreground" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.5c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 11.5h-3v-5.5c0-1.378-.028-3.152-1.916-3.152-1.918 0-2.212 1.494-2.212 3.04v5.612h-3v-10h2.882v1.367h.041c.401-.761 1.379-1.561 2.828-1.561 3.036 0 3.603 2.001 3.603 4.609v5.585z"/>
              </svg>
            </a>
            <a
              href="mailto:anumanchipallicharukesh@gmail.com"
              className="p-2 rounded-lg hover:bg-secondary/10 transition-colors duration-200"
              aria-label="Email"
            >
              <Mail size={24} />
            </a>
            <a
              href="tel:+918970068415"
              className="p-2 rounded-lg hover:bg-secondary/10 transition-colors duration-200"
              aria-label="Phone"
            >
              <Phone size={24} />
            </a>
          </div>

          <div className="text-sm text-foreground/60">
            <p>&copy; {new Date().getFullYear()} A. Charukesh. All rights reserved.</p>
            <p className="mt-1">B.Tech CSE (Data Science) | GITAM Deemed to be University</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer