import { useInView } from '../hooks/useInView'
import { FaSpa, FaUmbrellaBeach, FaArrowRight, FaFire, FaStar } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'

export default function PromoBanner() {
  const { ref, isInView } = useInView({ threshold: 0.1 })
  
  const handleClick = () => {
    const element = document.getElementById('contact')
    if (!element) return
    
    const targetPosition = element.getBoundingClientRect().top + window.pageYOffset
    const startPosition = window.pageYOffset
    const distance = targetPosition - startPosition
    const duration = 1200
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

  return (
    <section className="py-16 bg-gradient-to-r from-cyan-50 via-blue-50 to-teal-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          className={`relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-500 via-blue-500 to-teal-600 shadow-2xl ${
            isInView ? 'animate__animated animate__zoomIn' : 'opacity-0'
          }`}
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full -ml-48 -mb-48"></div>
          
          <div className="relative z-10 py-12 px-6 md:py-16 md:px-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Left Content */}
              <div className="text-white">
                <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold mb-4 animate__animated animate__pulse animate__infinite animate__slower">
                  <FaFire className="text-orange-600" />
                  PROMO EXCLUSIVA
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                  Escapada a <span className="text-yellow-300">Pinamar</span>
                  <br />
                  <span className="text-3xl md:text-4xl flex items-center gap-2">
                    + Spa de Lujo
                    <HiSparkles className="text-yellow-300 text-3xl" />
                  </span>
                </h2>
                <p className="text-xl text-blue-50 mb-6 flex items-start gap-2">
                  <FaStar className="text-yellow-300 mt-1 flex-shrink-0" />
                  <span>Desconectá de la rutina con nuestro pack especial: playa, relax y mimos que te merecés</span>
                </p>
                
                {/* Features */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-2 rounded-full">
                      <FaUmbrellaBeach className="text-white" />
                    </div>
                    <span className="text-blue-50">4 días / 3 noches frente al mar</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-2 rounded-full">
                      <FaSpa className="text-white" />
                    </div>
                    <span className="text-blue-50">Circuito completo de spa incluido</span>
                  </div>
                </div>

                <button 
                  onClick={handleClick}
                  className="group bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-yellow-300 hover:text-gray-900 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center gap-3 w-fit"
                >
                  ¡Quiero mi escapada!
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Right Side - Visual */}
              <div className="relative hidden md:block">
                <div className="relative">
                  {/* Main Image Placeholder */}
                  <div className="rounded-2xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300 will-animate-scale">
                    <img 
                      src="https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80" 
                      alt="Pinamar playa"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-80 object-cover gpu-accelerated"
                    />
                  </div>
                  
                  {/* Floating Price Tag */}
                  <div className="absolute -bottom-6 -left-6 bg-yellow-400 text-gray-900 px-6 py-4 rounded-2xl shadow-2xl transform -rotate-6 hover:rotate-0 transition-transform">
                    <div className="text-sm font-semibold">Desde</div>
                    <div className="text-3xl font-bold">$385.000</div>
                    <div className="text-xs">por persona</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Price */}
            <div className="md:hidden mt-8 text-center">
              <div className="inline-block bg-yellow-400 text-gray-900 px-6 py-4 rounded-2xl shadow-xl">
                <div className="text-sm font-semibold">Desde</div>
                <div className="text-3xl font-bold">$385.000</div>
                <div className="text-xs">por persona</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

