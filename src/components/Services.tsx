import { useInView } from '../hooks/useInView'
import { FaRoute, FaHotel, FaPlane, FaShieldAlt, FaUserFriends, FaHeadset } from 'react-icons/fa'

export default function Services() {
  const { ref, isInView } = useInView({ threshold: 0.1 })
  
  const services = [
    {
      icon: FaRoute,
      title: 'Tours Personalizados',
      description: 'Diseñamos itinerarios únicos adaptados a tus preferencias y estilo de viaje.'
    },
    {
      icon: FaHotel,
      title: 'Alojamiento Premium',
      description: 'Hoteles y resorts de lujo cuidadosamente seleccionados para tu comodidad.'
    },
    {
      icon: FaPlane,
      title: 'Vuelos',
      description: 'Gestionamos tus vuelos con las mejores aerolíneas y tarifas competitivas.'
    },
    {
      icon: FaShieldAlt,
      title: 'Seguro de Viaje',
      description: 'Viaja con tranquilidad con nuestros planes de seguro completo.'
    },
    {
      icon: FaUserFriends,
      title: 'Guías Expertos',
      description: 'Guías locales especializados que enriquecerán tu experiencia.'
    },
    {
      icon: FaHeadset,
      title: 'Soporte 24/7',
      description: 'Asistencia continua antes, durante y después de tu viaje.'
    }
  ]

  return (
    <section id="services" className="py-20 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${isInView ? 'animate__animated animate__fadeInDown' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-gray-600">
            Todo lo que necesitas para un viaje perfecto
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 hover:shadow-xl transition duration-300 transform hover:scale-105 group cursor-pointer ${
                isInView ? 'animate__animated animate__zoomIn' : 'opacity-0'
              }`}
              style={{ animationDelay: isInView ? `${index * 0.1}s` : '0s' }}
            >
              <service.icon className="text-5xl text-accent mb-4 group-hover:scale-110 transition duration-300" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

