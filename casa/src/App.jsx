import { useState } from 'react'

export default function App() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Array de imágenes del carrusel - fácil de agregar más imágenes
  const images = [
    'https://lh3.googleusercontent.com/d/1XQIKMZozkgefq99IARa9pP539wBLllNR',
    // Agregar más imágenes aquí: 'https://lh3.googleusercontent.com/d/OTRO_FILE_ID'
  ]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const amenities = [
    { icon: 'fas fa-wifi', label: 'Wi-Fi' },
    { icon: 'fas fa-fire', label: 'Calefacción' },
    { icon: 'fas fa-users', label: 'Hasta 5 personas' },
    { icon: 'fas fa-car', label: 'Estacionamiento' },
  ]

  return (
    <div className="min-h-screen bg-primary">
      {/* Hero Section con Carrusel */}
      <div className="relative h-screen max-h-[40vh] bg-gray-900 overflow-hidden">
        {/* Imagen del Carrusel */}
        <div className="relative w-full h-full">
          <img
            src={images[currentImageIndex]}
            alt="Casa Eluney"
            className="w-full h-full object-cover"
          />
          {/* Overlay para mejorar legibilidad */}
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        {/* Controles del Carrusel */}
        {images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-black rounded-full w-10 h-10 flex items-center justify-center transition z-10"
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-black rounded-full w-10 h-10 flex items-center justify-center transition z-10"
            >
              <i className="fas fa-chevron-right"></i>
            </button>

            {/* Indicadores de página */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`w-2 h-2 rounded-full transition ${
                    idx === currentImageIndex ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Card Principal */}
      <div className="bg-white p-6 max-w-md mx-auto w-full px-4">
        {/* Título y Ubicación */}
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Casa Eluney</h1>
          <div className="flex items-center text-gray-600 mb-4">
            <i className="fas fa-map-pin text-red-500 mr-2"></i>
            <p className="text-sm">Tronador 2084, Bariloche</p>
          </div>
        </div>

        {/* Descripción */}
        <div className="mb-8">
          <p className="text-gray-700 leading-relaxed">
            Alojamiento en planta baja para 5 personas. Cuenta con dos habitaciones con sábanas incluidas, cocina living comedor integrado y un baño. Ubicado a solo 5 minutos del Centro Cívico.
          </p>
        </div>

        {/* Amenidades - Grid 2 Columnas */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {amenities.map((amenity, idx) => (
            <div key={idx} className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
              <i className={`${amenity.icon} text-blue-500 mr-3 text-lg`}></i>
              <span className="text-sm font-medium text-gray-700">{amenity.label}</span>
            </div>
          ))}
        </div>

        {/* Mapa - Google Maps */}
        <div className="mb-8">
          <iframe
            width="100%"
            height="300"
            style={{ border: 0, borderRadius: '12px' }}
            loading="lazy"
            allowFullScreen=""
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3004.26102294048!2d-71.32005832449065!3d-41.15065533201512!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x961a7b3c1ca01167%3A0xe1cff6504dd876e9!2sTronador%202084%2C%20R8400%20San%20Carlos%20de%20Bariloche%2C%20R%C3%ADo%20Negro!5e0!3m2!1ses-419!2sar!4v1776902423112!5m2!1ses-419!2sar"
          ></iframe>
        </div>

        {/* Botón Abrir en Maps */}
        <a
          href="https://www.google.com/maps/search/?api=1&query=Tronador+2084+Bariloche"
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center py-2 mb-4 text-blue-600 hover:text-blue-800 font-medium transition"
        >
          <i className="fas fa-external-link-alt mr-2"></i>
          Abrir en Google Maps
        </a>

        {/* Subtexto WhatsApp */}
        <p className="text-center text-gray-500 text-sm mb-4">
          <i className="fas fa-info-circle mr-1"></i>
          Reserva directa con el dueño
        </p>

        {/* Botón WhatsApp */}
        <a
          href="https://wa.me/5492944581980"
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full bg-whatsapp hover:bg-[#1faa53] text-white font-bold py-4 rounded-2xl text-center transition transform hover:scale-105 active:scale-95"
        >
          <i className="fab fa-whatsapp mr-2"></i>
          Consultar por WhatsApp
        </a>
      </div>

      {/* Footer */}
      <div className="mt-16 pb-8 text-center text-gray-500 text-sm">
        <p>© 2026 Casa Eluney. Todos los derechos reservados.</p>
      </div>
    </div>
  )
}
