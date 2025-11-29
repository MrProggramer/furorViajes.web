import { useInView } from '../hooks/useInView'
import { FaMapMarkerAlt, FaStar, FaArrowRight } from 'react-icons/fa'

export default function Destinations() {
  const { ref, isInView } = useInView({ threshold: 0.1 })
  
  const destinations = [
    {
      name: 'Bariloche',
      description: 'Nieve, lagos y chocolate en la Patagonia',
      price: 'Desde $450.000',
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80',
      rating: 4.9
    },
    {
      name: 'Cataratas del Iguazú',
      description: 'Una de las 7 maravillas naturales del mundo',
      price: 'Desde $380.000',
      image: 'https://images.unsplash.com/photo-1618083707368-b3823daa2726?w=800&q=80',
      rating: 5.0
    },
    {
      name: 'Villa Carlos Paz',
      description: 'Sierras, lago y entretenimiento en Córdoba',
      price: 'Desde $280.000',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      rating: 4.7
    },
    {
      name: 'Termas de Río Hondo',
      description: 'Relax y bienestar en aguas termales',
      price: 'Desde $320.000',
      image: 'https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?w=800&q=80',
      rating: 4.6
    },
    {
      name: 'Florianópolis',
      description: 'Playas paradisíacas en el sur de Brasil',
      price: 'Desde $420.000',
      image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800&q=80',
      rating: 4.8
    },
    {
      name: 'Mendoza',
      description: 'Capital del vino y paisajes cordilleranos',
      price: 'Desde $350.000',
      image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&q=80',
      rating: 4.8
    }
  ]

  return (
    <section id="destinations" className="py-20 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${isInView ? 'animate__animated animate__fadeInUp' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Destinos Populares
          </h2>
          <p className="text-xl text-gray-600">
            Explora los lugares más increíbles del mundo
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <div 
              key={index}
              className={`group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-2 hover:scale-105 cursor-pointer ${
                isInView ? `animate__animated animate__fadeInUp animate__delay-${Math.min(index, 4)}s` : 'opacity-0'
              }`}
              style={{ animationDelay: isInView ? `${index * 0.15}s` : '0s' }}
            >
              {/* Image */}
              <div className="h-64 relative overflow-hidden">
                <img 
                  src={destination.image} 
                  alt={destination.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500 gpu-accelerated"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 flex items-center gap-1">
                  <FaStar className="text-yellow-400" />
                  <span className="font-semibold text-sm">{destination.rating}</span>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt />
                    <span className="font-semibold">{destination.name}</span>
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {destination.name}
                </h3>
                <p className="text-gray-600 mb-4">
                  {destination.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-primary">
                    {destination.price}
                  </span>
                  <button className="bg-accent text-white px-4 py-2 rounded-lg hover:bg-accent/90 transition flex items-center gap-2">
                    Ver más
                    <FaArrowRight />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

