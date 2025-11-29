import { useInView } from '../hooks/useInView'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'

export default function Testimonials() {
  const { ref, isInView } = useInView({ threshold: 0.1 })
  
  const testimonials = [
    {
      name: 'Luciana Fernández',
      location: 'Rosario, Santa Fe',
      comment: 'Increíble el viaje a Bariloche que armaron! El hotel frente al lago, las excursiones y todo súper organizado. La atención de FUROR fue impecable, respondieron todas mis dudas al toque.',
      rating: 5
    },
    {
      name: 'Martín Rodríguez',
      location: 'Córdoba Capital',
      comment: 'Contraté el pack a las Cataratas del Iguazú y quedé fascinado. Los guías conocían cada rincón, el hospedaje excelente y los precios muy accesibles. 100% recomendable.',
      rating: 5
    },
    {
      name: 'Florencia Sosa',
      location: 'La Plata, Buenos Aires',
      comment: 'El paquete a Pinamar con spa fue el mejor regalo para mi cumple. Todo incluido, súper relax y la pasé genial. Ya estoy planeando el próximo viaje con FUROR!',
      rating: 5
    }
  ]

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-primary to-secondary" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${isInView ? 'animate__animated animate__fadeInDown' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Lo Que Dicen Nuestros Clientes
          </h2>
          <p className="text-xl text-white/90">
            Miles de viajeros felices comparten su experiencia
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className={`bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition duration-300 transform hover:-translate-y-2 hover:scale-105 ${
                isInView ? 'animate__animated animate__fadeInUp' : 'opacity-0'
              }`}
              style={{ animationDelay: isInView ? `${index * 0.2}s` : '0s' }}
            >
              {/* Quote Icon */}
              <FaQuoteLeft className="text-3xl text-primary/30 mb-4" />

              {/* Stars */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="w-5 h-5 text-yellow-400" />
                ))}
              </div>

              {/* Comment */}
              <p className="text-gray-600 mb-6 italic">
                "{testimonial.comment}"
              </p>

              {/* Author */}
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

