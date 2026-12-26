import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, Mail } from 'lucide-react'

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Achievements', href: '#leadership' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all ${scrolled ? 'bg-card shadow-lg' : 'bg-transparent'}`}>
      <div className="container">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold text-foreground">
            A. Charukesh
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-secondary hover:text-primary transition-colors duration-200"
              >
                {link.name}
              </Link>
            ))}
            <a
              href="mailto:anumanchipallicharukesh@gmail.com"
              className="btn btn-outline btn-icon"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setOpen(!open)}
              className="btn-icon"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-card border-t border-border">
          <div className="container">
            <div className="py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-secondary hover:text-primary transition-colors duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar