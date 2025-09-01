import React, { useState, useEffect } from 'react';
import { 
  Menu, X, ChevronDown, Star, Shield, Award, Phone, Mail, MapPin, 
  Clock, ArrowRight, Play, CheckCircle, Users, Car, Zap, Settings,
  Instagram, Facebook, Twitter, Linkedin
} from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', message: ''
  });

  // Scroll effect pour la navigation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigation Component
  const Navigation = () => (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-black/90 backdrop-blur-lg py-4 shadow-2xl' 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg">
              <Car className="text-black" size={28} />
            </div>
            <span className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
              AutoLux
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-white/90 hover:text-amber-400 transition-colors duration-300 font-medium">Accueil</a>
            <a href="#collection" className="text-white/90 hover:text-amber-400 transition-colors duration-300 font-medium">Collection</a>
            <a href="#services" className="text-white/90 hover:text-amber-400 transition-colors duration-300 font-medium">Services</a>
            <a href="#about" className="text-white/90 hover:text-amber-400 transition-colors duration-300 font-medium">À Propos</a>
            <a href="#contact" className="text-white/90 hover:text-amber-400 transition-colors duration-300 font-medium">Contact</a>
          </div>

          {/* CTA & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <span className="hidden sm:block text-white/70 text-sm">+963 997 643 565</span>
            <button className="hidden md:block bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-bold py-3 px-6 rounded-lg hover:from-amber-500 hover:to-yellow-600 transform hover:scale-105 transition-all duration-300 shadow-lg">
              Réserver
            </button>
            
            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-6 bg-black/95 backdrop-blur-lg rounded-2xl p-6 shadow-2xl">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="text-white hover:text-amber-400 transition-colors duration-300">Accueil</a>
              <a href="#collection" className="text-white hover:text-amber-400 transition-colors duration-300">Collection</a>
              <a href="#services" className="text-white hover:text-amber-400 transition-colors duration-300">Services</a>
              <a href="#about" className="text-white hover:text-amber-400 transition-colors duration-300">À Propos</a>
              <a href="#contact" className="text-white hover:text-amber-400 transition-colors duration-300">Contact</a>
              <button className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-bold py-3 px-6 rounded-lg mt-4">
                Réserver
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );

  // Hero Section
  const HeroSection = () => (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
          alt="Luxury Car"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-amber-400/20 rounded-full animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-24 h-24 bg-blue-500/20 rounded-full animate-pulse delay-1000"></div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <div className="animate-fade-in-up">
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black mb-8 leading-tight">
              <span className="block text-white">LUXURY</span>
              <span className="block bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
                LIFESTYLE
              </span>
              <span className="block text-white text-5xl sm:text-6xl lg:text-7xl">RENTALS</span>
            </h1>
          </div>

          <div className="animate-fade-in-up delay-300">
            <p className="text-2xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
              Vivez l'expérience automobile ultime avec notre collection exclusive 
              de véhicules de prestige. L'excellence n'a jamais été aussi accessible.
            </p>
          </div>

          <div className="animate-fade-in-up delay-500 flex flex-col sm:flex-row gap-6 mb-16">
            <button className="group bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-bold py-4 px-8 rounded-xl hover:from-amber-500 hover:to-yellow-600 transform hover:scale-105 transition-all duration-300 shadow-2xl flex items-center justify-center space-x-3">
              <span className="text-lg">DÉCOUVRIR</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={24} />
            </button>
            
            <button className="group border-2 border-white text-white font-bold py-4 px-8 rounded-xl hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center space-x-3">
              <Play size={24} />
              <span className="text-lg">Regarder la Vidéo</span>
            </button>
          </div>

          {/* Stats */}
          <div className="animate-fade-in-up delay-700 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-black bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent mb-2">500+</div>
              <div className="text-gray-400 text-sm uppercase tracking-wider">Véhicules Premium</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent mb-2">15</div>
              <div className="text-gray-400 text-sm uppercase tracking-wider">Années d'Excellence</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent mb-2">98%</div>
              <div className="text-gray-400 text-sm uppercase tracking-wider">Satisfaction Client</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-amber-400" size={36} />
      </div>
    </section>
  );

  // Collection Section
  const CollectionSection = () => {
    const vehicles = [
      {
        id: 1,
        name: "Mercedes Class S",
        category: "Berline de Prestige",
        price: "850€/jour",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        features: ["V8 Biturbo", "Cuir Nappa", "Conduite Autonome", "Sound Premium"]
      },
      {
        id: 2,
        name: "BMW Serie 7",
        category: "Luxe Sportif",
        price: "750€/jour",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        features: ["M Performance", "Sièges Massants", "Laser Lights", "Executive Drive"]
      },
      {
        id: 3,
        name: "Audi A8",
        category: "Innovation Premium",
        price: "720€/jour",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        features: ["Matrix LED", "Virtual Cockpit", "AI Assistant", "Bang & Olufsen"]
      }
    ];

    return (
      <section id="collection" className="py-24 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-20">
            <h2 className="text-5xl sm:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">COLLECTION</span>
              <span className="block text-white">EXCLUSIVE</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Chaque véhicule de notre flotte est méticuleusement sélectionné pour 
              vous offrir l'expérience de conduite la plus raffinée.
            </p>
          </div>

          {/* Vehicles Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {vehicles.map((vehicle, index) => (
              <div key={vehicle.id} className="group">
                <div className="bg-white/5 backdrop-blur-sm rounded-3xl overflow-hidden hover:bg-white/10 transition-all duration-500 shadow-2xl hover:shadow-amber-500/20 hover:scale-105">
                  {/* Image */}
                  <div className="relative overflow-hidden">
                    <img 
                      src={vehicle.image} 
                      alt={vehicle.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 right-4">
                      <div className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                        {vehicle.price}
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold text-white mb-2">{vehicle.name}</h3>
                      <p className="text-amber-400 text-sm font-semibold uppercase tracking-wider">{vehicle.category}</p>
                    </div>

                    {/* Features */}
                    <div className="grid grid-cols-2 gap-3 mb-8">
                      {vehicle.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <CheckCircle className="text-green-400 flex-shrink-0" size={16} />
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Button */}
                    <button className="w-full group bg-transparent border-2 border-amber-400 text-amber-400 font-bold py-4 px-6 rounded-xl hover:bg-amber-400 hover:text-black transition-all duration-300">
                      <span>Réserver Maintenant</span>
                      <ArrowRight className="inline ml-2 group-hover:translate-x-1 transition-transform duration-300" size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <button className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-bold py-4 px-8 rounded-xl hover:from-amber-500 hover:to-yellow-600 transform hover:scale-105 transition-all duration-300 shadow-2xl text-lg">
              Voir Toute la Collection
            </button>
          </div>
        </div>
      </section>
    );
  };

  // Services Section
  const ServicesSection = () => {
    const services = [
      {
        icon: Shield,
        title: "Sécurité Premium",
        description: "Tous nos véhicules bénéficient d'un entretien rigoureux et des dernières technologies de sécurité."
      },
      {
        icon: Users,
        title: "Service Concierge",
        description: "Notre équipe dédiée vous accompagne 24h/24 pour une expérience sans compromis."
      },
      {
        icon: Settings,
        title: "Personnalisation",
        description: "Adaptez chaque détail selon vos préférences pour une expérience sur mesure."
      },
      {
        icon: Zap,
        title: "Livraison Express",
        description: "Réception de votre véhicule où vous voulez, quand vous voulez, en un temps record."
      }
    ];

    return (
      <section id="services" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-20">
            <h2 className="text-5xl sm:text-6xl font-black mb-6">
              <span className="text-white">SERVICES</span>
              <span className="block bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">EXCEPTIONNELS</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Au-delà de la location, nous créons une expérience complète 
              qui redéfinit les standards du luxe automobile.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group text-center">
                <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 hover:bg-gradient-to-b hover:from-amber-400 hover:to-yellow-500 hover:text-black transition-all duration-500 shadow-xl hover:shadow-2xl hover:scale-105">
                  <div className="w-20 h-20 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <service.icon className="text-black" size={36} />
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-black mb-4 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 group-hover:text-black/80 transition-colors duration-300 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  // About Section
  const AboutSection = () => (
    <section id="about" className="py-24 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-10 right-10 w-40 h-40 bg-amber-400/10 rounded-full animate-pulse"></div>
      <div className="absolute bottom-10 left-10 w-32 h-32 bg-blue-500/10 rounded-full animate-pulse delay-1000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-5xl sm:text-6xl font-black mb-8">
              <span className="bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">15 ANNÉES</span>
              <span className="block text-white">D'EXCELLENCE</span>
            </h2>
            
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Depuis notre création, AutoLux s'est imposé comme la référence absolue 
              en matière de location de véhicules de prestige. Notre passion pour 
              l'automobile d'exception guide chacune de nos décisions.
            </p>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Award className="text-black" size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg mb-1">Récompenses Prestigieuses</h4>
                  <p className="text-gray-400">Prix du meilleur service client 2023</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Star className="text-black" size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg mb-1">Excellence Reconnue</h4>
                  <p className="text-gray-400">Note moyenne de 4.9/5 sur toutes les plateformes</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Users className="text-black" size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg mb-1">Communauté VIP</h4>
                  <p className="text-gray-400">Plus de 10,000 clients satisfaits dans le monde</p>
                </div>
              </div>
            </div>

            <button className="mt-10 bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-bold py-4 px-8 rounded-xl hover:from-amber-500 hover:to-yellow-600 transform hover:scale-105 transition-all duration-300 shadow-2xl">
              En Savoir Plus
            </button>
          </div>

          {/* Stats */}
          <div>
            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-10 shadow-2xl">
              <div className="grid grid-cols-2 gap-8 text-center mb-10">
                <div className="group hover:scale-110 transition-transform duration-300">
                  <div className="text-5xl font-black bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent mb-3">500+</div>
                  <div className="text-gray-400">Véhicules Premium</div>
                </div>
                <div className="group hover:scale-110 transition-transform duration-300">
                  <div className="text-5xl font-black bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent mb-3">50+</div>
                  <div className="text-gray-400">Marques Exclusives</div>
                </div>
                <div className="group hover:scale-110 transition-transform duration-300">
                  <div className="text-5xl font-black bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent mb-3">24/7</div>
                  <div className="text-gray-400">Service Client</div>
                </div>
                <div className="group hover:scale-110 transition-transform duration-300">
                  <div className="text-5xl font-black bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent mb-3">98%</div>
                  <div className="text-gray-400">Satisfaction</div>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-700">
                <h4 className="text-xl font-bold text-white mb-6 text-center">Partenaires Prestigieux</h4>
                <div className="grid grid-cols-4 gap-4 text-center text-gray-400">
                  <span className="font-bold hover:text-amber-400 transition-colors duration-300 cursor-pointer">Mercedes</span>
                  <span className="font-bold hover:text-amber-400 transition-colors duration-300 cursor-pointer">BMW</span>
                  <span className="font-bold hover:text-amber-400 transition-colors duration-300 cursor-pointer">Audi</span>
                  <span className="font-bold hover:text-amber-400 transition-colors duration-300 cursor-pointer">Porsche</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  // Contact Section
  const ContactSection = () => {
    const handleSubmit = (e) => {
      e.preventDefault();
      console.log('Form submitted:', formData);
      alert('Merci pour votre message ! Nous vous recontacterons rapidement.');
      setFormData({ name: '', email: '', phone: '', message: '' });
    };

    const handleChange = (e) => {
      setFormData(prev => ({
        ...prev,
        [e.target.name]: e.target.value
      }));
    };

    return (
      <section id="contact" className="py-24 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-20">
            <h2 className="text-5xl sm:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">CONTACTEZ</span>
              <span className="block text-white">NOS EXPERTS</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Notre équipe dédiée est à votre disposition pour créer 
              l'expérience automobile parfaitement adaptée à vos besoins.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h3 className="text-3xl font-bold text-white mb-10">Informations de Contact</h3>
              
              <div className="space-y-8">
                <div className="flex items-center space-x-4 group hover:scale-105 transition-transform duration-300">
                  <div className="w-16 h-16 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <Phone className="text-black" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg mb-1">Téléphone</h4>
                    <p className="text-amber-400 text-xl">+963 997 643 565</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 group hover:scale-105 transition-transform duration-300">
                  <div className="w-16 h-16 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <Mail className="text-black" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg mb-1">Email</h4>
                    <p className="text-amber-400 text-xl">contact@autolux-premium.com</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 group hover:scale-105 transition-transform duration-300">
                  <div className="w-16 h-16 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <MapPin className="text-black" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg mb-1">Adresse</h4>
                    <p className="text-amber-400 text-xl">Cotonou, Littoral, Bénin</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 group hover:scale-105 transition-transform duration-300">
                  <div className="w-16 h-16 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <Clock className="text-black" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg mb-1">Horaires</h4>
                    <p className="text-amber-400 text-xl">24h/24 - 7j/7</p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-12 p-8 bg-white/5 backdrop-blur-sm rounded-3xl shadow-xl">
                <h4 className="text-2xl font-bold text-white mb-4">Réservation Express</h4>
                <p className="text-gray-400 mb-6">Appelez-nous directement pour une réservation immédiate</p>
                <button className="w-full bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-bold py-4 px-6 rounded-xl hover:from-amber-500 hover:to-yellow-600 transform hover:scale-105 transition-all duration-300 shadow-lg">
                  Appeler Maintenant
                </button>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-10 shadow-2xl">
                <h3 className="text-3xl font-bold text-white mb-8">Envoyez-nous un Message</h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-300 text-sm font-bold mb-3">Nom Complet</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-4 bg-black/50 border border-gray-600 rounded-xl text-white focus:border-amber-400 focus:outline-none transition-colors duration-300"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 text-sm font-bold mb-3">Téléphone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-4 bg-black/50 border border-gray-600 rounded-xl text-white focus:border-amber-400 focus:outline-none transition-colors duration-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 text-sm font-bold mb-3">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-4 bg-black/50 border border-gray-600 rounded-xl text-white focus:border-amber-400 focus:outline-none transition-colors duration-300"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 text-sm font-bold mb-3">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="6"
                      className="w-full px-4 py-4 bg-black/50 border border-gray-600 rounded-xl text-white focus:border-amber-400 focus:outline-none transition-colors duration-300 resize-none"
                      required
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-bold py-4 px-6 rounded-xl hover:from-amber-500 hover:to-yellow-600 transform hover:scale-105 transition-all duration-300 shadow-lg"
                  >
                    Envoyer le Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  };

  // Testimonials Section
  const TestimonialsSection = () => {
    const testimonials = [
      {
        name: "Alexandre Dubois",
        role: "CEO, Tech Innovations",
        content: "AutoLux a transformé mes déplacements professionnels. Le service est impeccable et la flotte exceptionnelle. Une expérience véritablement premium.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
      },
      {
        name: "Marie-Claire Legrand",
        role: "Directrice Marketing",
        content: "L'attention aux détails et le professionnalisme d'AutoLux sont remarquables. Chaque trajet devient un moment de plaisir absolu.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1494790108755-2616c4e9b4fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
      },
      {
        name: "Jean-Pierre Martin",
        role: "Entrepreneur",
        content: "15 ans que je fais confiance à AutoLux. Leur évolution constante et leur engagement envers l'excellence en font mon partenaire de choix.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
      }
    ];

    return (
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-20">
            <h2 className="text-5xl sm:text-6xl font-black mb-6">
              <span className="text-white">CE QUE DISENT</span>
              <span className="block bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">NOS CLIENTS</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              La satisfaction de nos clients est notre plus grande fierté. 
              Découvrez leurs témoignages authentiques.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="group">
                <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 hover:bg-white/10 hover:scale-105 transition-all duration-500 shadow-xl hover:shadow-2xl">
                  {/* Stars */}
                  <div className="flex space-x-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-amber-400 fill-current" size={24} />
                    ))}
                  </div>

                  {/* Content */}
                  <blockquote className="text-gray-300 text-lg leading-relaxed mb-8 italic">
                    "{testimonial.content}"
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center space-x-4">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover shadow-lg"
                    />
                    <div>
                      <div className="font-bold text-white text-lg">{testimonial.name}</div>
                      <div className="text-amber-400 font-medium">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  // Footer Component
  const Footer = () => (
    <footer className="bg-gradient-to-b from-black to-gray-900 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg">
                <Car className="text-black" size={28} />
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
                AutoLux
              </span>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-md">
              L'excellence automobile depuis 15 ans. Votre partenaire de confiance 
              pour des expériences de conduite exceptionnelles et inoubliables.
            </p>
            <div className="flex space-x-4">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-amber-400 hover:text-black transition-all duration-300 cursor-pointer group">
                <Facebook className="group-hover:scale-110 transition-transform duration-300" size={20} />
              </div>
              <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-amber-400 hover:text-black transition-all duration-300 cursor-pointer group">
                <Instagram className="group-hover:scale-110 transition-transform duration-300" size={20} />
              </div>
              <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-amber-400 hover:text-black transition-all duration-300 cursor-pointer group">
                <Twitter className="group-hover:scale-110 transition-transform duration-300" size={20} />
              </div>
              <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-amber-400 hover:text-black transition-all duration-300 cursor-pointer group">
                <Linkedin className="group-hover:scale-110 transition-transform duration-300" size={20} />
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-2xl font-bold text-white mb-8">Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300 text-lg">Location Premium</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300 text-lg">Service Chauffeur</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300 text-lg">Événements VIP</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300 text-lg">Corporate</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300 text-lg">Conciergerie</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-2xl font-bold text-white mb-8">Support</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300 text-lg">Centre d'Aide</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300 text-lg">Contact</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300 text-lg">FAQ</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300 text-lg">Conditions</a></li>
              <li><a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300 text-lg">Confidentialité</a></li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-800 pt-16 mb-12">
          <div className="text-center">
            <h4 className="text-3xl font-bold text-white mb-6">Restez Informé</h4>
            <p className="text-gray-400 text-lg mb-8">Recevez nos dernières nouvelles et offres exclusives</p>
            <div className="flex max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Votre email"
                className="flex-1 px-6 py-4 bg-white/10 backdrop-blur-sm border border-gray-600 rounded-l-xl text-white focus:border-amber-400 focus:outline-none transition-colors duration-300"
              />
              <button className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-bold px-8 py-4 rounded-r-xl hover:from-amber-500 hover:to-yellow-600 transition-all duration-300">
                S'abonner
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500 text-lg">
            © 2024 AutoLux Premium. Tous droits réservés. 
            <span className="text-amber-400 ml-2 font-medium">Conçu avec Excellence</span>
          </p>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="overflow-x-hidden">
      {/* CSS Animations */}
      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
        
        .delay-300 {
          animation-delay: 0.3s;
          opacity: 0;
        }
        
        .delay-500 {
          animation-delay: 0.5s;
          opacity: 0;
        }
        
        .delay-700 {
          animation-delay: 0.7s;
          opacity: 0;
        }
        
        @keyframes gradient-x {
          0%, 100% {
            background-size: 200% 200%;
            background-position: left center;
          }
          50% {
            background-size: 200% 200%;
            background-position: right center;
          }
        }
        
        .animate-gradient-x {
          animation: gradient-x 3s ease infinite;
        }
      `}</style>

      <Navigation />
      <HeroSection />
      <CollectionSection />
      <ServicesSection />
      <AboutSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default App;