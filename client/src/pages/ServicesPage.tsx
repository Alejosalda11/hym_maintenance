// ============================================
// client/src/pages/ServicesPage.tsx
// ============================================
import ServicesGrid from '../components/services/ServicesGrid';

export default function ServicesPage() {
  return (
    <div className="pt-20">
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">
            Our Services
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Comprehensive maintenance solutions for every need
          </p>
        </div>
      </div>
      <ServicesGrid />
    </div>
  );
}
