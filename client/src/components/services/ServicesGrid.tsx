import { useState } from 'react';
import { 
  Wind, Droplet, Zap, Flame, Wrench, Building2, 
  Clock, Shield, TrendingUp, AlertCircle, Sparkles, Users 
} from 'lucide-react';

export default function ServicesGrid() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      title: 'HVAC Systems',
      category: 'preventive',
      icon: Wind,
      description: 'Complete heating, ventilation, and air conditioning maintenance',
      features: ['Filter Replacement', 'Duct Cleaning', 'System Inspection', 'Energy Optimization'],
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600'
    },
    {
      id: 2,
      title: 'Plumbing Services',
      category: 'preventive',
      icon: Droplet,
      description: 'Professional plumbing maintenance and emergency repairs',
      features: ['Leak Detection', 'Fixture Repair', 'Pipe Inspection', 'Water Heater Service'],
      color: 'from-cyan-500 to-blue-400',
      bgColor: 'bg-cyan-50',
      iconColor: 'text-cyan-600'
    },
    {
      id: 3,
      title: 'Electrical Systems',
      category: 'preventive',
      icon: Zap,
      description: 'Comprehensive electrical maintenance and safety inspections',
      features: ['Wiring Inspection', 'Circuit Testing', 'Panel Upgrade', 'Emergency Lighting'],
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-50',
      iconColor: 'text-yellow-600'
    },
    {
      id: 4,
      title: 'Fire Safety',
      category: 'compliance',
      icon: Flame,
      description: 'Fire safety systems inspection and compliance',
      features: ['Alarm Testing', 'Sprinkler Service', 'Exit Sign Check', 'Extinguisher Service'],
      color: 'from-red-500 to-orange-500',
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600'
    },
    {
      id: 5,
      title: 'Emergency Repairs',
      category: 'reactive',
      icon: AlertCircle,
      description: '24/7 emergency maintenance and rapid response',
      features: ['Immediate Response', 'Equipment Repair', 'Emergency Access', 'Priority Service'],
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600'
    },
    {
      id: 6,
      title: 'Predictive Analytics',
      category: 'predictive',
      icon: TrendingUp,
      description: 'IoT-powered predictive maintenance and monitoring',
      features: ['Sensor Installation', 'Data Analytics', 'Failure Prediction', 'Cost Optimization'],
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600'
    },
    {
      id: 7,
      title: 'Facility Management',
      category: 'management',
      icon: Building2,
      description: 'Complete facility management and coordination',
      features: ['Vendor Coordination', 'Asset Tracking', 'Compliance Management', 'Budget Planning'],
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600'
    },
    {
      id: 8,
      title: 'Specialized Services',
      category: 'specialized',
      icon: Sparkles,
      description: 'Custom maintenance for specialized equipment',
      features: ['Pool & Spa', 'Gym Equipment', 'Kitchen Systems', 'Smart Building Tech'],
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-50',
      iconColor: 'text-pink-600'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Services', icon: Wrench },
    { id: 'preventive', label: 'Preventive', icon: Shield },
    { id: 'reactive', label: 'Emergency', icon: AlertCircle },
    { id: 'predictive', label: 'Predictive', icon: TrendingUp },
    { id: 'compliance', label: 'Compliance', icon: Clock },
    { id: 'management', label: 'Management', icon: Users },
    { id: 'specialized', label: 'Specialized', icon: Sparkles }
  ];

  const filteredServices = activeCategory === 'all' 
    ? services 
    : services.filter(service => service.category === activeCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Our Comprehensive Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional maintenance solutions tailored for hotels, commercial buildings, and residential complexes
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-105 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-blue-400 hover:text-blue-600'
              }`}
            >
              <category.icon className="w-5 h-5" />
              {category.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service, index) => (
            <div
              key={service.id}
              onMouseEnter={() => setHoveredCard(service.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className="group relative"
              style={{
                animation: 'fade-in 0.5s ease-out',
                animationDelay: `${index * 0.1}s`,
                animationFillMode: 'backwards'
              }}
            >
              {/* Card */}
              <div className={`relative h-full bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 border-2 border-transparent ${
                hoveredCard === service.id 
                  ? 'transform -translate-y-2 shadow-2xl border-blue-400' 
                  : ''
              }`}>
                
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                {/* Content */}
                <div className="relative p-6">
                  
                  {/* Icon */}
                  <div className={`w-16 h-16 ${service.bgColor} rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                    <service.icon className={`w-8 h-8 ${service.iconColor}`} />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button className={`w-full bg-gradient-to-r ${service.color} text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-xl`}>
                    Learn More
                  </button>
                </div>

                {/* Hover Shine Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-300 transform -skew-x-12 ${
                  hoveredCard === service.id ? 'animate-slide-in-right' : ''
                }`}></div>
              </div>

              {/* Floating Badge */}
              {service.category === 'reactive' && (
                <div className="absolute -top-3 -right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-pulse-slow z-10">
                  24/7
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: '500+', label: 'Properties Served' },
            { number: '15+', label: 'Years Experience' },
            { number: '24/7', label: 'Support Available' },
            { number: '98%', label: 'Client Satisfaction' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-1">
            <div className="bg-white rounded-2xl px-8 py-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Need a Custom Solution?
              </h3>
              <p className="text-gray-600 mb-4">
                Our team will design a maintenance plan specifically for your property
              </p>
              <button className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold px-8 py-3 rounded-xl hover:from-blue-700 hover:to-cyan-700 transition-all transform hover:scale-105 shadow-lg">
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}