// ============================================
// client/src/pages/AboutPage.tsx
// ============================================
import { Users as _Users, Target, Award, Heart } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To provide exceptional maintenance services that exceed expectations and build lasting relationships with our clients.'
    },
    {
      icon: Heart,
      title: 'Our Values',
      description: 'Integrity, excellence, and customer satisfaction are at the core of everything we do.'
    },
    {
      icon: Award,
      title: 'Our Commitment',
      description: 'We are committed to continuous improvement and staying ahead of industry trends and technologies.'
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">
            About Us
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Your trusted partner in property maintenance since 2009
          </p>
        </div>
      </div>

      {/* Company Story */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
                Founded in 2009, Hotels & Buildings Maintenance has grown from a small local operation to a trusted name in commercial and residential property maintenance.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
                With over 15 years of experience, we've served more than 500 properties, completing over 10,000 maintenance projects with a 98% client satisfaction rate.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Our team of certified professionals combines traditional expertise with cutting-edge technology to deliver maintenance solutions that are efficient, reliable, and cost-effective.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800" 
                alt="Our team"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What Drives Us
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white dark:bg-gray-900 rounded-2xl p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}