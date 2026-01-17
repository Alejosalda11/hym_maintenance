import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Service from '../models/Service.js';

dotenv.config();

// Helper function to create slug
const createSlug = (name) => {
  return name.toLowerCase()
    .replace(/ /g, '-')
    .replace(/[^\w-]+/g, '');
};

const services = [
  {
    name: 'HVAC Systems',
    slug: 'hvac-systems',
    category: 'preventive',
    description: 'Complete heating, ventilation, and air conditioning maintenance',
    features: [
      'Filter Replacement',
      'Duct Cleaning',
      'System Inspection',
      'Energy Optimization'
    ],
    pricing: {
      type: 'hourly',
      basePrice: 75,
      unit: 'per hour'
    },
    icon: 'Wind',
    color: 'from-blue-500 to-cyan-500',
    isActive: true
  },
  {
    name: 'Plumbing Services',
    slug: 'plumbing-services',
    category: 'preventive',
    description: 'Professional plumbing maintenance and emergency repairs',
    features: [
      'Leak Detection',
      'Fixture Repair',
      'Pipe Inspection',
      'Water Heater Service'
    ],
    pricing: {
      type: 'hourly',
      basePrice: 85,
      unit: 'per hour'
    },
    icon: 'Droplet',
    color: 'from-cyan-500 to-blue-400',
    isActive: true
  },
  {
    name: 'Electrical Systems',
    slug: 'electrical-systems',
    category: 'preventive',
    description: 'Comprehensive electrical maintenance and safety inspections',
    features: [
      'Wiring Inspection',
      'Circuit Testing',
      'Panel Upgrade',
      'Emergency Lighting'
    ],
    pricing: {
      type: 'hourly',
      basePrice: 90,
      unit: 'per hour'
    },
    icon: 'Zap',
    color: 'from-yellow-500 to-orange-500',
    isActive: true
  },
  {
    name: 'Fire Safety',
    slug: 'fire-safety',
    category: 'compliance',
    description: 'Fire safety systems inspection and compliance',
    features: [
      'Alarm Testing',
      'Sprinkler Service',
      'Exit Sign Check',
      'Extinguisher Service'
    ],
    pricing: {
      type: 'fixed',
      basePrice: 250,
      unit: 'per inspection'
    },
    icon: 'Flame',
    color: 'from-red-500 to-orange-500',
    isActive: true
  },
  {
    name: 'Emergency Repairs',
    slug: 'emergency-repairs',
    category: 'reactive',
    description: '24/7 emergency maintenance and rapid response',
    features: [
      'Immediate Response',
      'Equipment Repair',
      'Emergency Access',
      'Priority Service'
    ],
    pricing: {
      type: 'hourly',
      basePrice: 150,
      unit: 'per hour (24/7)'
    },
    icon: 'AlertCircle',
    color: 'from-orange-500 to-red-500',
    isActive: true
  },
  {
    name: 'Predictive Analytics',
    slug: 'predictive-analytics',
    category: 'predictive',
    description: 'IoT-powered predictive maintenance and monitoring',
    features: [
      'Sensor Installation',
      'Data Analytics',
      'Failure Prediction',
      'Cost Optimization'
    ],
    pricing: {
      type: 'custom',
      basePrice: 0,
      unit: 'contact for pricing'
    },
    icon: 'TrendingUp',
    color: 'from-purple-500 to-pink-500',
    isActive: true
  },
  {
    name: 'Facility Management',
    slug: 'facility-management',
    category: 'management',
    description: 'Complete facility management and coordination',
    features: [
      'Vendor Coordination',
      'Asset Tracking',
      'Compliance Management',
      'Budget Planning'
    ],
    pricing: {
      type: 'custom',
      basePrice: 0,
      unit: 'monthly contract'
    },
    icon: 'Building2',
    color: 'from-green-500 to-emerald-500',
    isActive: true
  },
  {
    name: 'Specialized Services',
    slug: 'specialized-services',
    category: 'specialized',
    description: 'Custom maintenance for specialized equipment',
    features: [
      'Pool & Spa',
      'Gym Equipment',
      'Kitchen Systems',
      'Smart Building Tech'
    ],
    pricing: {
      type: 'hourly',
      basePrice: 95,
      unit: 'per hour'
    },
    icon: 'Sparkles',
    color: 'from-pink-500 to-rose-500',
    isActive: true
  }
];

const seedServices = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');

    // Drop the entire collection (this removes all indexes)
    await Service.collection.drop().catch(() => {
      console.log('ℹ️  Collection does not exist, will create new one');
    });
    console.log('🗑️  Collection dropped (including all indexes)');

    // Insert new services
    const createdServices = await Service.insertMany(services);
    console.log(`✅ ${createdServices.length} services created successfully`);

    console.log('\n📊 Created Services:');
    createdServices.forEach(service => {
      console.log(`   - ${service.name} (${service.category}) - slug: ${service.slug}`);
    });

    console.log('\n✅ Seed completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
};

seedServices();