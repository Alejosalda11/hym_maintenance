import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Phone, Clock, Shield, Award, ChevronDown, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [typedText, setTypedText] = useState('');
  const fullText = 'Professional Maintenance Services';
  const [isVisible, setIsVisible] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    setIsVisible(true);
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const services = [
    'HVAC Maintenance',
    'Plumbing Services',
    'Electrical Systems',
    'Fire Safety',
    'Pool Maintenance',
    'Emergency Repairs'
  ];

  const trustBadges = [
    { icon: Clock, text: '24/7 Service', color: 'text-blue-400' },
    { icon: Shield, text: 'Licensed & Insured', color: 'text-green-400' },
    { icon: Award, text: '15+ Years Experience', color: 'text-yellow-400' }
  ];

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Video Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

      {/* Content */}
      <div className={`relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        
        {/* Main Heading */}
        <div className="mb-6">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
            HOTELS & BUILDINGS
          </h1>
          <div className="h-20 flex items-center justify-center">
            <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
              {typedText}
              <span className="animate-pulse">|</span>
            </h2>
          </div>
        </div>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          Complete facility management solutions for hotels, commercial buildings, and residential complexes
        </p>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          {trustBadges.map((badge, index) => (
            <div
              key={index}
              className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-3 transition-all hover:bg-white/20 hover:scale-105"
              style={{animationDelay: `${index * 0.2}s`}}
            >
              <badge.icon className={`w-5 h-5 ${badge.color}`} />
              <span className="text-white font-semibold">{badge.text}</span>
            </div>
          ))}
        </div>

        {/* Search Bar */}
        <div className="max-w-3xl mx-auto mb-8">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
            <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-2 flex items-center gap-2">
              <Search className="w-6 h-6 text-gray-400 ml-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for services: HVAC, Plumbing, Electrical..."
                className="flex-1 bg-transparent text-gray-900 text-lg px-4 py-4 outline-none placeholder-gray-500"
              />
              <Link
                to="/services"
                className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold px-8 py-4 rounded-xl hover:from-blue-700 hover:to-cyan-700 transition-all hover:scale-105 shadow-lg"
              >
                Search
              </Link>
            </div>
          </div>
          
          {/* Quick Service Tags */}
          <div className="flex flex-wrap justify-center gap-3 mt-4">
            {services.map((service, index) => (
              <button
                key={index}
                onClick={() => setSearchQuery(service)}
                className="bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm px-4 py-2 rounded-full hover:bg-white/20 hover:scale-105 transition-all"
              >
                {service}
              </button>
            ))}
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          {/* Get Quote Button - Now functional! */}
          <Link
            to={isAuthenticated ? '/get-quote' : '/login'}
            state={!isAuthenticated ? { from: { pathname: '/get-quote' } } : undefined}
            className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold text-lg rounded-xl overflow-hidden transition-all hover:scale-105 shadow-2xl min-w-[200px]"
          >
            <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
            <span className="relative flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5" />
              Get Instant Quote
            </span>
          </Link>
          
          {/* Call Button */}
          <a
            href="tel:555-0123"
            className="group px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white font-bold text-lg rounded-xl hover:bg-white/20 transition-all hover:scale-105 min-w-[200px]"
          >
            <span className="flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" />
              Call Now: 555-0123
            </span>
          </a>
        </div>

        {/* Emergency Banner */}
        <div className="inline-block bg-red-500/20 backdrop-blur-sm border border-red-500/50 rounded-full px-6 py-3 animate-pulse-slow">
          <p className="text-red-300 font-semibold">
            🚨 24/7 Emergency Services Available - Call: 555-EMERGENCY
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/60" />
        </div>
      </div>

      {/* Floating Particles Effect */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full animate-pulse-slow"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>
    </div>
  );
}