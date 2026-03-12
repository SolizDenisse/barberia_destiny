import { Link } from 'react-router';
import { Scissors, Clock, MapPin, Phone, Instagram, Facebook, Star, Calendar, MessageCircle, Image } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { servicios, productos, barberos, infoBarberia, promociones } from '../../../data/business';
import { useAuth } from '../../context/AuthContext';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { useState } from 'react';

export default function Landing() {
  const { isAuthenticated, user } = useAuth();
  const [mostrarGaleriaCompleta, setMostrarGaleriaCompleta] = useState(false);

  // Array de imágenes de galería
  const imagenesGaleria = [
    {
      url: "https://images.unsplash.com/photo-1768363446104-b8a0c1716600?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXIlMjBjdXR0aW5nJTIwaGFpciUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzMwMDM5MDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Corte profesional"
    },
    {
      url: "https://images.unsplash.com/photo-1654097803253-d481b6751f29?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXJzaG9wJTIwYmVhcmQlMjB0cmltfGVufDF8fHx8MTc3MzAyMTAyNnww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Arreglo de barba"
    },
    {
      url: "https://images.unsplash.com/photo-1608869776252-33ff061fabf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoYWlyJTIwc3R5bGluZyUyMG1lbnxlbnwxfHx8fDE3NzMwMjEwMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Estilo profesional"
    },
    {
      url: "https://images.unsplash.com/photo-1672274303996-ddfcb2a94250?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXJzaG9wJTIwZmFkZSUyMGhhaXJjdXQlMjBkZXRhaWx8ZW58MXx8fHwxNzczMTAyNzE5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Fade detallado"
    },
    {
      url: "https://images.unsplash.com/photo-1549663369-22ac6b052faf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiYXJiZXIlMjBzdHlsaW5nJTIwcG9tYWRlfGVufDF8fHx8MTc3MzEwMjcxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Estilizado moderno"
    },
    {
      url: "https://images.unsplash.com/photo-1625038032200-648fbcd800d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBiYXJiZXIlMjB0b29scyUyMHNjaXNzb3JzfGVufDF8fHx8MTc3MzEwMjcxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Herramientas profesionales"
    },
    {
      url: "https://images.unsplash.com/photo-1763669029167-fe7a6619219d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXIlMjBzaG9wJTIwdmludGFnZSUyMGludGVyaW9yfGVufDF8fHx8MTc3MzEwMjcxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Interior barbería"
    },
  ];

  const handleWhatsApp = () => {
    const mensaje = encodeURIComponent("Hola! Me gustaría agendar una cita en Puro$tyle");
    window.open(`https://wa.me/59175907468?text=${mensaje}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header/Navbar */}
      <header className="bg-black text-white sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Scissors className="size-8 text-cyan-400" />
            <div>
              <h1 className="text-2xl font-bold">Puro$tyle</h1>
              <p className="text-xs text-cyan-400">Tu estilo, nuestra pasión</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#servicios" className="hover:text-cyan-400 transition-colors">Servicios</a>
            <a href="#galeria" className="hover:text-cyan-400 transition-colors">Galería</a>
            <a href="#productos" className="hover:text-cyan-400 transition-colors">Productos</a>
            <a href="#equipo" className="hover:text-cyan-400 transition-colors">Equipo</a>
            <a href="#contacto" className="hover:text-cyan-400 transition-colors">Contacto</a>
          </nav>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <Link to={`/dashboard/${user?.role}`}>
                <Button className="bg-cyan-500 hover:bg-cyan-600 text-black">
                  Mi Dashboard
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="outline" className="border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black">
                    Ingresar
                  </Button>
                </Link>
                <Link to="/register">
                  <Button className="bg-cyan-500 hover:bg-cyan-600 text-black">
                    Registrarse
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-black/70 z-10"></div>
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1759134248487-e8baaf31e33e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiYXJiZXJzaG9wJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzczMDAzOTA0fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Barbería Puro$tyle"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center px-4 max-w-4xl">
          <h2 className="text-5xl md:text-7xl font-bold mb-4">Bienvenido a Puro$tyle</h2>
          <p className="text-xl md:text-2xl mb-8 text-cyan-400">La barbería más moderna de Cochabamba</p>
          <p className="text-lg mb-8">Estilo profesional, atención personalizada y ambiente único</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-black text-lg px-8">
                <Calendar className="mr-2" />
                Reservar Cita
              </Button>
            </Link>
            <a href="#servicios">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black text-lg px-8">
                Ver Servicios
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Promociones */}
      {promociones.filter(p => p.activo).length > 0 && (
        <section className="py-8 bg-cyan-500">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap gap-4 justify-center items-center">
              {promociones.filter(p => p.activo).map(promo => (
                <div key={promo.id} className="flex items-center gap-3 bg-black text-white px-6 py-3 rounded-lg">
                  <Star className="size-6 text-cyan-400" />
                  <div>
                    <p className="font-bold">{promo.titulo}</p>
                    <p className="text-sm text-cyan-400">{promo.descripcion}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Servicios */}
      <section id="servicios" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold mb-4">Nuestros Servicios</h3>
            <p className="text-gray-600">Calidad profesional en cada corte</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicios.filter(s => s.activo).map(servicio => (
              <Card key={servicio.id} className="hover:shadow-xl transition-shadow border-2 hover:border-cyan-400">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-xl font-bold">{servicio.nombre}</h4>
                    <Badge className="bg-cyan-500 text-black">Bs {servicio.precio}</Badge>
                  </div>
                  <p className="text-gray-600 mb-3">{servicio.descripcion}</p>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="size-4 mr-1" />
                    {servicio.duracion} minutos
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Galería */}
      <section id="galeria" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold mb-4">Galería de Trabajos</h3>
            <p className="text-gray-600">Nuestros mejores cortes y estilos</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4">
            {(mostrarGaleriaCompleta ? imagenesGaleria : imagenesGaleria.slice(0, 3)).map((imagen, index) => (
              <div key={index} className="relative h-80 overflow-hidden rounded-lg group">
                <ImageWithFallback
                  src={imagen.url}
                  alt={imagen.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>

          {!mostrarGaleriaCompleta && (
            <div className="text-center mt-8">
              <Button 
                onClick={() => setMostrarGaleriaCompleta(true)}
                className="bg-cyan-500 hover:bg-cyan-600 text-black"
                size="lg"
              >
                <Image className="mr-2" />
                Ver Galería Completa
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Productos */}
      <section id="productos" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold mb-4">Productos Profesionales</h3>
            <p className="text-gray-600">Lleva tu estilo a casa</p>
          </div>
          
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {productos.filter(p => p.activo).slice(0, 4).map(producto => (
              <Card key={producto.id} className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-gray-200 h-40 rounded-lg mb-4 flex items-center justify-center">
                    <ImageWithFallback
                      src={
                        producto.categoria === 'barba'
                          ? "https://images.unsplash.com/photo-1673350963924-cb4267d9b6eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFyZCUyMG9pbCUyMGdyb29taW5nfGVufDF8fHx8MTc3MzAyMTAyN3ww&ixlib=rb-4.1.0&q=80&w=1080"
                          : producto.categoria === 'styling'
                          ? "https://images.unsplash.com/photo-1739979701278-a1a39e16da5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWlyJTIwd2F4JTIwc3R5bGluZ3xlbnwxfHx8fDE3NzMwMjEwMjh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                          : "https://images.unsplash.com/photo-1557508103-5a4308dc24bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW5zJTIwaGFpciUyMGdlbCUyMHByb2R1Y3R8ZW58MXx8fHwxNzczMDIxMDI3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                      }
                      alt={producto.nombre}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <h4 className="font-bold mb-2">{producto.nombre}</h4>
                  <p className="text-sm text-gray-600 mb-3">{producto.descripcion}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-cyan-600">Bs {producto.precio}</span>
                    <Badge variant="outline">Stock: {producto.stock}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Equipo */}
      <section id="equipo" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold mb-4">Nuestro Equipo</h3>
            <p className="text-gray-600">Profesionales con años de experiencia</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {barberos.filter(b => b.activo).map(barbero => (
              <div key={barbero.id} className="text-center">
                <div className="bg-gradient-to-br from-cyan-500 to-black w-32 h-32 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Scissors className="size-16 text-white" />
                </div>
                <h4 className="font-bold text-lg mb-1">{barbero.nombre}</h4>
                <p className="text-cyan-600 text-sm mb-2">{barbero.especialidad}</p>
                <p className="text-gray-500 text-xs">{barbero.experiencia}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold mb-4">Encuéntranos</h3>
            <p className="text-gray-400">Visítanos en Cochabamba</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <MapPin className="size-12 text-cyan-400 mx-auto mb-3" />
              <h4 className="font-bold mb-2">Dirección</h4>
              <p className="text-gray-400 text-sm">{infoBarberia.direccion}</p>
            </div>
            <div className="text-center">
              <Clock className="size-12 text-cyan-400 mx-auto mb-3" />
              <h4 className="font-bold mb-2">Horario</h4>
              <p className="text-gray-400 text-sm">{infoBarberia.horarioTexto}</p>
            </div>
            <div className="text-center">
              <Phone className="size-12 text-cyan-400 mx-auto mb-3" />
              <h4 className="font-bold mb-2">Contacto</h4>
              <p className="text-gray-400 text-sm">{infoBarberia.telefono}</p>
              <p className="text-gray-400 text-sm">{infoBarberia.email}</p>
            </div>
          </div>

          <div className="flex justify-center gap-6 mt-12">
            <a href={infoBarberia.redesSociales.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
              <Facebook className="size-8" />
            </a>
            <a href={infoBarberia.redesSociales.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
              <Instagram className="size-8" />
            </a>
            <Button size="sm" className="bg-cyan-500 hover:bg-cyan-600 text-black" onClick={handleWhatsApp}>
              <MessageCircle className="mr-2" />
              WhatsApp
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">&copy; 2026 Puro$tyle - Cochabamba, Bolivia. Todos los derechos reservados.</p>
        </div>
      </footer>

      {/* Botón flotante de WhatsApp */}
      <button
        onClick={handleWhatsApp}
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-2xl z-50 transition-transform hover:scale-110"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle className="size-6" />
      </button>
    </div>
  );
}