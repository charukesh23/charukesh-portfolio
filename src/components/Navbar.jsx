import { useState, useEffect, useRef } from 'react'
import { Link as ScrollLink } from 'react-router-dom'
import { Menu, X, Mail } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false)
      }
    }

    if (open) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [open])

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Achievements', href: '#leadership' },
    { name: 'Contact', href: '#contact' },
  ]

  const handleLinkClick = (href) => {
    setOpen(false)

    // Allow menu to close, then scroll to section
    setTimeout(() => {
      const target = document.querySelector(href)
      if (target) {
        const navbarHeight = 64 // 4rem = 64px (Navbar height)
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        })
      }
    }, 300)
  }

  const handleDesktopLinkClick = (href) => {
    const target = document.querySelector(href)
    if (target) {
      const navbarHeight = 64 // 4rem = 64px
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all ${scrolled ? 'bg-card shadow-lg' : 'bg-transparent'}`}>
      <div className="container">
        <div className="flex justify-between items-center h-16">
          <ScrollLink to="/" className="text-2xl font-bold text-foreground">
            A. Charukesh
          </ScrollLink>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => handleDesktopLinkClick(link.href)}
                className="text-secondary hover:text-primary transition-colors duration-200"
              >
                {link.name}
              </a>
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
              className="relative w-10 h-10 flex items-center justify-center transition-all duration-300 hover:text-primary"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              <AnimatePresence mode="wait">
                {open ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <X size={24} className="text-primary" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Menu size={24} className="text-primary" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* Dropdown Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-0 right-0 mx-auto w-64 bg-card rounded-b-xl shadow-lg border border-border"
            style={{
              zIndex: 50,
            }}
          >
            <div className="flex flex-col p-4 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className="block py-3 px-4 text-secondary hover:text-primary hover:bg-card-darker transition-colors duration-150 rounded"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="mailto:anumanchipallicharukesh@gmail.com"
                onClick={() => handleLinkClick('#contact')}
                className="block py-3 px-4 text-secondary hover:text-primary hover:bg-card-darker transition-colors duration-150 rounded flex items-center gap-3"
              >
                <Mail size={20} />
                Contact
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar