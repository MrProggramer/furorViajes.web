import { useState } from 'react'
import { FaWhatsapp, FaTimes } from 'react-icons/fa'
import { HiLocationMarker, HiUserGroup, HiHeart, HiBriefcase, HiGlobe, HiChatAlt2 } from 'react-icons/hi'

interface Template {
  id: string
  icon: React.ElementType
  title: string
  message: string
}

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const phoneNumber = '34900123456' // Número de teléfono en formato internacional sin + ni espacios
  
  const templates: Template[] = [
    {
      id: 'general',
      icon: HiChatAlt2,
      title: 'Consulta General',
      message: '¡Hola! Me gustaría recibir información sobre sus servicios de viaje.'
    },
    {
      id: 'beach',
      icon: HiLocationMarker,
      title: 'Destinos de Playa',
      message: '¡Hola! Estoy interesado en paquetes de viaje a destinos de playa. ¿Pueden enviarme más información?'
    },
    {
      id: 'europe',
      icon: HiGlobe,
      title: 'Viaje a Europa',
      message: '¡Hola! Me gustaría conocer sus opciones de viaje a Europa. ¿Qué destinos y paquetes ofrecen?'
    },
    {
      id: 'group',
      icon: HiUserGroup,
      title: 'Viajes en Grupo',
      message: '¡Hola! Estoy organizando un viaje en grupo y necesito cotización. ¿Pueden ayudarme?'
    },
    {
      id: 'honeymoon',
      icon: HiHeart,
      title: 'Luna de Miel',
      message: '¡Hola! Estoy planeando mi luna de miel y me gustaría conocer sus paquetes románticos.'
    },
    {
      id: 'corporate',
      icon: HiBriefcase,
      title: 'Viaje Corporativo',
      message: '¡Hola! Necesito organizar un viaje corporativo para mi empresa. ¿Ofrecen este servicio?'
    }
  ]

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      setIsOpen(false)
      setIsClosing(false)
    }, 300) // Duración de la animación
  }

  const handleTemplateClick = (message: string) => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
    handleClose()
  }

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {/* Templates Menu */}
      {isOpen && (
        <div className={`absolute bottom-20 right-0 mb-2 animate__animated ${isClosing ? 'animate__fadeOutDown' : 'animate__fadeInUp'} animate__faster`}>
          <div className="bg-white rounded-2xl shadow-2xl p-4 w-80 max-h-96 overflow-y-auto">
            <div className="flex justify-between items-center mb-4 pb-3 border-b">
              <h3 className="font-bold text-gray-900">¿En qué te podemos ayudar?</h3>
              <button 
                onClick={handleClose}
                className="text-gray-400 hover:text-gray-600 transition"
              >
                <FaTimes />
              </button>
            </div>
            <div className="space-y-2">
              {templates.map((template) => (
                <button
                  key={template.id}
                  onClick={() => handleTemplateClick(template.message)}
                  className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-primary/10 transition group text-left"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center group-hover:bg-green-200 transition">
                    <template.icon className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 text-sm">{template.title}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* WhatsApp Button */}
      <button
        onClick={() => {
          if (isOpen) {
            handleClose()
          } else {
            setIsOpen(true)
          }
        }}
        className="bg-green-500 text-white p-5 rounded-full shadow-2xl hover:bg-green-600 transition transform hover:scale-110 animate__animated animate__bounceIn animate__delay-3s"
        aria-label="Contactar por WhatsApp"
      >
        {isOpen ? (
          <FaTimes className="w-8 h-8" />
        ) : (
          <FaWhatsapp className="w-8 h-8" />
        )}
      </button>
    </div>
  )
}

