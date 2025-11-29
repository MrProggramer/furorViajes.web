import { FaPlane, FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaPaperPlane } from 'react-icons/fa'

export default function Footer() {

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FaPlane className="text-3xl text-primary" />
              <h3 className="text-2xl font-bold text-primary">FUROR</h3>
            </div>
            <p className="text-gray-400 mb-4">
              Tu aliado para descubrir lo mejor de Argentina y los destinos favoritos del Cono Sur.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition text-xl">
                <FaFacebookF />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition text-xl">
                <FaTwitter />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition text-xl">
                <FaInstagram />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition text-xl">
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-400 hover:text-white transition">Sobre Nosotros</a></li>
              <li><a href="#destinations" className="text-gray-400 hover:text-white transition">Destinos</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-white transition">Servicios</a></li>
              <li><a href="#testimonials" className="text-gray-400 hover:text-white transition">Testimonios</a></li>
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="text-lg font-bold mb-4">Destinos Populares</h4>
            <ul className="space-y-2">
              <li><a href="#destinations" className="text-gray-400 hover:text-white transition">Bariloche</a></li>
              <li><a href="#destinations" className="text-gray-400 hover:text-white transition">Cataratas del Iguazú</a></li>
              <li><a href="#destinations" className="text-gray-400 hover:text-white transition">Villa Carlos Paz</a></li>
              <li><a href="#destinations" className="text-gray-400 hover:text-white transition">Termas de Río Hondo</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-4">Newsletter</h4>
            <p className="text-gray-400 mb-4">
              Suscríbete para recibir ofertas exclusivas
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Tu email"
                className="flex-1 px-4 py-2 rounded-l-lg text-gray-900 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-primary px-4 py-2 rounded-r-lg hover:bg-secondary transition flex items-center justify-center"
              >
                <FaPaperPlane />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 Furor. Todos los derechos reservados.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition">Privacidad</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition">Términos</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition">Cookies</a>
          </div>
        </div>

      </div>
    </footer>
  )
}

