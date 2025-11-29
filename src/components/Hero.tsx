import { FaRocket, FaCompass } from 'react-icons/fa'
import { HiChevronDown } from 'react-icons/hi'

export default function Hero() {
  const smoothScrollTo = (elementId: string) => {
    const element = document.getElementById(elementId)
    if (!element) return
    
    const targetPosition = element.getBoundingClientRect().top + window.pageYOffset
    const startPosition = window.pageYOffset
    const distance = targetPosition - startPosition
    const duration = 650 // Duración en ms (más bajo = más rápido)
    let start: number | null = null
    
    const easeInOutCubic = (t: number): number => {
      return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1
    }
    
    const animation = (currentTime: number) => {
      if (start === null) start = currentTime
      const timeElapsed = currentTime - start
      const progress = Math.min(timeElapsed / duration, 1)
      const ease = easeInOutCubic(progress)
      
      window.scrollTo(0, startPosition + distance * ease)
      
      if (timeElapsed < duration) {
        requestAnimationFrame(animation)
      }
    }
    
    requestAnimationFrame(animation)
  }

  const scrollToContact = () => {
    smoothScrollTo('contact')
  }

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80" 
          alt="Travel destination" 
          className="w-full h-full object-cover gpu-accelerated"
        />
        <div className="absolute inset-0 bg-white/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate__animated animate__fadeInDown text-gray-900">
          Descubre el Mundo con <span className="text-primary">FUROR</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-800 animate__animated animate__fadeInUp animate__delay-1s">
          Viajes inolvidables, experiencias únicas, momentos que durarán para siempre
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate__animated animate__fadeInUp animate__delay-2s">
          <button 
            onClick={scrollToContact}
            className="bg-primary text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-secondary transform hover:scale-105 transition duration-300 shadow-xl flex items-center justify-center gap-2"
          >
            <FaRocket />
            Planea tu viaje
          </button>
          <button 
            onClick={() => smoothScrollTo('destinations')}
            className="bg-gray-900 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-800 transform hover:scale-105 transition duration-300 shadow-xl border-2 border-gray-900 flex items-center justify-center gap-2"
          >
            <FaCompass />
            Ver destinos
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        onClick={() => smoothScrollTo('destinations')}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float cursor-pointer"
      >
        <HiChevronDown className="w-8 h-8 text-gray-900" />
      </div>
    </section>
  )
}

