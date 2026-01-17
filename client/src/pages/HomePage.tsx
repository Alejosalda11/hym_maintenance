// client/src/pages/HomePage.tsx
import CTASection from '../components/cta/CTASection';
import HeroSection from '../components/home/HeroSection';
import ServicesGrid from '../components/services/ServicesGrid';
import { Link } from 'react-router-dom';
import { 
  CheckCircle, Star, Users as _Users, Building2, 
  TrendingUp, Shield, Award, ArrowRight 
} from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: CheckCircle,
      title: '24/7 Availability',
      description: 'Round-the-clock emergency services for your peace of mind'
    },
    {
      icon: Shield,
      title: 'Licensed & Insured',
      description: 'Fully certified professionals with comprehensive insurance coverage'
    },
    {
      icon: Award,
      title: '15+ Years Experience',
      description: 'Proven track record serving 500+ properties successfully'
    },
    {
      icon: TrendingUp,
      title: 'Predictive Analytics',
      description: 'IoT-powered monitoring to prevent issues before they occur'
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Hotel Manager',
      company: 'Grand Plaza Hotel',
      image: 'https://i.pravatar.cc/150?img=1',
      rating: 5,
      text: 'Outstanding service! They handle all our HVAC maintenance and emergency repairs. Response time is incredible, and their preventive maintenance has saved us thousands.'
    },
    {
      name: 'Michael Chen',
      role: 'Facilities Director',
      company: 'Tech Tower Complex',
      image: 'https://i.pravatar.cc/150?img=2',
      rating: 5,
      text: 'Professional, reliable, and always on time. Their predictive maintenance system helped us avoid a major equipment failure. Highly recommend!'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Property Owner',
      company: 'Riverside Apartments',
      image: 'https://i.pravatar.cc/150?img=3',
      rating: 5,
      text: 'Best maintenance company we have worked with. They transformed our reactive approach into a proactive strategy. Our tenants are much happier now.'
    },
  ];

  const stats = [
    { number: '500+', label: 'Properties Served', icon: Building2 },
    { number: '15+', label: 'Years Experience', icon: Award },
    { number: '10K+', label: 'Services Completed', icon: CheckCircle },
    { number: '98%', label: 'Client Satisfaction', icon: Star },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose Us
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              We deliver exceptional maintenance services with unmatched reliability and expertise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <ServicesGrid />

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="w-12 h-12 text-white/80 mx-auto mb-4" />
                <div className="text-5xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-blue-100 font-semibold">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
<CTASection />
      {/* Testimonials */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Don't just take our word for it
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 dark:text-gray-300 mb-6 italic">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Schedule a free consultation and discover how we can optimize your property maintenance
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/get-quote"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-cyan-700 transition-all hover:scale-105 shadow-lg"
              >
                Get Free Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 border-2 border-blue-600 text-blue-600 dark:text-cyan-400 dark:border-cyan-400 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 dark:hover:bg-gray-700 transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}