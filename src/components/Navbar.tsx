import { useState } from 'react'
import { FaPlane } from 'react-icons/fa'
import { HiMenu, HiX } from 'react-icons/hi'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
    setIsOpen(false)
  }

  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-sm shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button onClick={() => scrollToSection('hero')} className="flex items-center gap-2 text-2xl font-display font-extrabold text-primary tracking-tight">
              <FaPlane className="text-3xl" />
              FUROR
            </button>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-primary transition font-medium">
              Nosotros
            </button>
            <button onClick={() => scrollToSection('destinations')} className="text-gray-700 hover:text-primary transition font-medium">
              Destinos
            </button>
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-primary transition font-medium">
              Servicios
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="text-gray-700 hover:text-primary transition font-medium">
              Testimonios
            </button>
            <button onClick={() => scrollToSection('contact')} className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-secondary transition font-semibold">
              Contacto
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-primary focus:outline-none text-2xl"
            >
              {isOpen ? <HiX /> : <HiMenu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <button onClick={() => scrollToSection('about')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-primary/10 rounded">
              Nosotros
            </button>
            <button onClick={() => scrollToSection('destinations')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-primary/10 rounded">
              Destinos
            </button>
            <button onClick={() => scrollToSection('services')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-primary/10 rounded">
              Servicios
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-primary/10 rounded">
              Testimonios
            </button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-3 py-2 bg-primary text-white hover:bg-secondary rounded">
              Contacto
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

