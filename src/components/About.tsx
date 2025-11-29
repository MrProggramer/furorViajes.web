import { useInView } from '../hooks/useInView'
import { FaCalendarAlt, FaUsers, FaGlobeAmericas, FaAward } from 'react-icons/fa'

export default function About() {
  const { ref, isInView } = useInView({ threshold: 0.2 })

  return (
    <section id="about" className="py-20 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className={isInView ? 'animate__animated animate__fadeInLeft' : 'opacity-0'}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Sobre <span className="text-primary">Furor</span>
            </h2>
            <p className="text-lg text-gray-600 mb-4">
              Somos una empresa de viajes apasionada por crear experiencias inolvidables. 
              Con más de 15 años de experiencia, hemos ayudado a miles de viajeros a 
              descubrir los destinos más increíbles del mundo.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Nuestro equipo de expertos diseña cada viaje con atención al detalle, 
              asegurando que cada momento sea perfecto. Desde aventuras épicas hasta 
              escapadas relajantes, hacemos realidad tus sueños de viaje.
            </p>
            <div className="grid grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <FaCalendarAlt className="text-3xl text-primary mx-auto mb-2" />
                <div className="text-3xl font-bold text-primary">15+</div>
                <div className="text-gray-600 mt-1">Años</div>
              </div>
              <div className="text-center">
                <FaUsers className="text-3xl text-primary mx-auto mb-2" />
                <div className="text-3xl font-bold text-primary">50K+</div>
                <div className="text-gray-600 mt-1">Clientes</div>
              </div>
              <div className="text-center">
                <FaGlobeAmericas className="text-3xl text-primary mx-auto mb-2" />
                <div className="text-3xl font-bold text-primary">120+</div>
                <div className="text-gray-600 mt-1">Destinos</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className={`relative ${isInView ? 'animate__animated animate__fadeInRight' : 'opacity-0'}`}>
            <div className="aspect-square rounded-2xl shadow-2xl overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80" 
                alt="Travel adventure" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 flex items-center gap-3">
                  <FaAward className="text-3xl text-secondary" />
                  <div>
                    <div className="font-bold text-gray-900">Empresa Certificada</div>
                    <div className="text-sm text-gray-600">Excelencia en servicio</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

