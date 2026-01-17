import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  MapPin,
  Calendar,
  FileText,
  DollarSign,
  Clock,
  AlertCircle,
  Loader2,
  Upload,
  X,
  Image as ImageIcon,
  File,
  Video
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { serviceService } from '../services/serviceService';
import { quoteService } from '../services/quoteService';
import toast from 'react-hot-toast';

interface Service {
  _id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  features: string[];
  pricing: {
    type: string;
    basePrice: number;
    unit: string;
  };
  icon: string;
  color: string;
}

interface FormData {
  propertyType: string;
  services: string[];
  propertyAddress: string;
  city: string;
  state: string;
  zipCode: string;
  preferredDate: string;
  urgency: string;
  additionalNotes: string;
  attachments: File[];
}

const PROPERTY_TYPES = [
  { id: 'hotel', label: 'Hotel', icon: '🏨', description: 'Hotels and resorts' },
  { id: 'commercial', label: 'Commercial Building', icon: '🏢', description: 'Office buildings and complexes' },
  { id: 'residential', label: 'Residential', icon: '🏠', description: 'Homes and apartments' },
  { id: 'industrial', label: 'Other', icon: '🏗️', description: 'Other property types' },
];

const URGENCY_LEVELS = [
  { id: 'low', label: 'Low', description: 'Within 2-4 weeks', color: 'bg-green-100 text-green-700' },
  { id: 'medium', label: 'Medium', description: 'Within 1-2 weeks', color: 'bg-yellow-100 text-yellow-700' },
  { id: 'high', label: 'High', description: 'Within a week', color: 'bg-orange-100 text-orange-700' },
  { id: 'urgent', label: 'Urgent', description: 'ASAP - Emergency', color: 'bg-red-100 text-red-700' },
];

export default function GetQuotePage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  const [formData, setFormData] = useState<FormData>({
    propertyType: '',
    services: [],
    propertyAddress: '',
    city: '',
    state: '',
    zipCode: '',
    preferredDate: '',
    urgency: 'medium',
    additionalNotes: '',
    attachments: [],
  });

  // Fetch services from backend
  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        console.log('📦 Fetching services...');
        const response = await serviceService.getAll();
        console.log('📦 Services response:', response);
        
        // Handle different response formats
        const servicesData = response.data || response;
        
        if (Array.isArray(servicesData)) {
          setServices(servicesData);
          console.log('✅ Services loaded:', servicesData.length);
        } else if (servicesData && Array.isArray(servicesData.data)) {
          setServices(servicesData.data);
          console.log('✅ Services loaded:', servicesData.data.length);
        } else {
          console.error('❌ Invalid services format:', servicesData);
          setServices([]);
          toast.error('Invalid services format');
        }
      } catch (error) {
        console.error('❌ Error fetching services:', error);
        setServices([]);
        toast.error('Failed to load services');
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please login to request a quote');
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const totalSteps = 4;

  const handleNext = () => {
    if (validateStep()) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const validateStep = () => {
    switch (currentStep) {
      case 1:
        if (!formData.propertyType) {
          toast.error('Please select a property type');
          return false;
        }
        return true;
      case 2:
        if (formData.services.length === 0) {
          toast.error('Please select at least one service');
          return false;
        }
        return true;
      case 3:
        if (!formData.propertyAddress || !formData.city || !formData.state) {
          toast.error('Please fill in all required fields');
          return false;
        }
        return true;
      default:
        return true;
    }
  };

  const toggleService = (serviceId: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(serviceId)
        ? prev.services.filter(id => id !== serviceId)
        : [...prev.services, serviceId]
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newFiles = Array.from(files);
    const maxSize = 10 * 1024 * 1024; // 10MB
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'video/mp4', 'video/quicktime', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

    const validFiles = newFiles.filter(file => {
      if (file.size > maxSize) {
        toast.error(`${file.name} is too large. Max size is 10MB`);
        return false;
      }
      if (!allowedTypes.includes(file.type)) {
        toast.error(`${file.name} is not a supported file type`);
        return false;
      }
      return true;
    });

    if (formData.attachments.length + validFiles.length > 5) {
      toast.error('Maximum 5 files allowed');
      return;
    }

    setFormData(prev => ({
      ...prev,
      attachments: [...prev.attachments, ...validFiles]
    }));

    toast.success(`${validFiles.length} file(s) added`);
  };

  const removeFile = (index: number) => {
    setFormData(prev => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index)
    }));
    toast.success('File removed');
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith('image/')) return <ImageIcon className="w-5 h-5" />;
    if (fileType.startsWith('video/')) return <Video className="w-5 h-5" />;
    return <File className="w-5 h-5" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const calculateTotal = () => {
    const selectedServices = services.filter(s => formData.services.includes(s._id));
    const total = selectedServices.reduce((sum, service) => {
      if (service.pricing.type === 'hourly' || service.pricing.type === 'fixed') {
        return sum + service.pricing.basePrice;
      }
      return sum;
    }, 0);
    return total;
  };

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      
      // Convert files to Base64
      const attachmentsBase64 = await Promise.all(
        formData.attachments.map(async (file) => {
          return new Promise<{ name: string; type: string; data: string }>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
              const base64 = reader.result as string;
              resolve({
                name: file.name,
                type: file.type,
                data: base64, // This includes the data:image/jpeg;base64,... prefix
              });
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
          });
        })
      );

      const quoteData = {
        propertyType: formData.propertyType,
        services: formData.services,
        propertyDetails: {
          address: formData.propertyAddress,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
        },
        preferredDate: formData.preferredDate,
        urgency: formData.urgency,
        additionalNotes: formData.additionalNotes,
        estimatedCost: calculateTotal(),
        attachments: attachmentsBase64, // Add attachments in Base64
      };

      console.log('📝 Submitting quote:');
      console.log('- Property Type:', quoteData.propertyType);
      console.log('- Services:', quoteData.services);
      console.log('- Property Details:', quoteData.propertyDetails);
      console.log('- Attachments:', attachmentsBase64.length, 'files');
      console.log('- Full Data:', JSON.stringify({ ...quoteData, attachments: `${attachmentsBase64.length} files` }, null, 2));
      
      const result = await quoteService.createQuote(quoteData);
      
      console.log('✅ Quote created successfully:', result);
      toast.success('Quote submitted successfully! 🎉');
      
      // Redirect to dashboard after 1.5 seconds
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (error: any) {
      console.error('❌ Error submitting quote:', error);
      console.error('❌ Error details:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });
      toast.error(error.response?.data?.message || 'Failed to submit quote');
    } finally {
      setSubmitting(false);
    }
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3, 4].map((step) => (
        <div key={step} className="flex items-center">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
              step === currentStep
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white scale-110'
                : step < currentStep
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 text-gray-500'
            }`}
          >
            {step < currentStep ? <CheckCircle className="w-5 h-5" /> : step}
          </div>
          {step < 4 && (
            <div
              className={`w-16 h-1 mx-2 transition-all ${
                step < currentStep ? 'bg-green-500' : 'bg-gray-200'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );

  // Step 1: Property Type
  const renderStep1 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          What type of property is this?
        </h2>
        <p className="text-gray-600">Select the option that best describes your property</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PROPERTY_TYPES.map((type) => (
          <button
            key={type.id}
            onClick={() => setFormData({ ...formData, propertyType: type.id })}
            className={`p-6 rounded-xl border-2 transition-all text-left ${
              formData.propertyType === type.id
                ? 'border-blue-600 bg-blue-50 shadow-lg scale-105'
                : 'border-gray-200 hover:border-blue-300 hover:shadow-md'
            }`}
          >
            <div className="flex items-start gap-4">
              <span className="text-4xl">{type.icon}</span>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-900 mb-1">{type.label}</h3>
                <p className="text-sm text-gray-600">{type.description}</p>
              </div>
              {formData.propertyType === type.id && (
                <CheckCircle className="w-6 h-6 text-blue-600" />
              )}
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  );

  // Step 2: Services Selection
  const renderStep2 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Which services do you need?
        </h2>
        <p className="text-gray-600">Select all that apply</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        </div>
      ) : !Array.isArray(services) || services.length === 0 ? (
        <div className="text-center py-12">
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-4">No services available</p>
          <button
            onClick={() => window.location.reload()}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Reload Page
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {services.map((service) => (
            <button
              key={service._id}
              onClick={() => toggleService(service._id)}
              className={`p-4 rounded-xl border-2 transition-all text-left ${
                formData.services.includes(service._id)
                  ? 'border-blue-600 bg-blue-50 shadow-lg'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                    formData.services.includes(service._id)
                      ? 'bg-blue-600 border-blue-600'
                      : 'border-gray-300'
                  }`}
                >
                  {formData.services.includes(service._id) && (
                    <CheckCircle className="w-4 h-4 text-white" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">{service.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-semibold text-green-600">
                      {service.pricing.type === 'custom'
                        ? 'Custom Pricing'
                        : `$${service.pricing.basePrice} ${service.pricing.unit}`}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {formData.services.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
          <p className="text-sm text-blue-800">
            <strong>{formData.services.length}</strong> service(s) selected
          </p>
        </div>
      )}
    </motion.div>
  );

  // Step 3: Property Details
  const renderStep3 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Tell us about your property
        </h2>
        <p className="text-gray-600">We'll need these details to provide an accurate quote</p>
      </div>

      <div className="space-y-4">
        {/* Address */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <MapPin className="w-4 h-4 inline mr-1" />
            Property Address *
          </label>
          <input
            type="text"
            value={formData.propertyAddress}
            onChange={(e) => setFormData({ ...formData, propertyAddress: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="123 Main Street"
            required
          />
        </div>

        {/* City, State, Zip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              City *
            </label>
            <input
              type="text"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Sydney"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              State *
            </label>
            <input
              type="text"
              value={formData.state}
              onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="NSW"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Zip Code
            </label>
            <input
              type="text"
              value={formData.zipCode}
              onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="2000"
            />
          </div>
        </div>

        {/* Preferred Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Calendar className="w-4 h-4 inline mr-1" />
            Preferred Service Date
          </label>
          <input
            type="date"
            value={formData.preferredDate}
            onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            min={new Date().toISOString().split('T')[0]}
          />
        </div>

        {/* Urgency */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Clock className="w-4 h-4 inline mr-1" />
            Urgency Level
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {URGENCY_LEVELS.map((level) => (
              <button
                key={level.id}
                type="button"
                onClick={() => setFormData({ ...formData, urgency: level.id })}
                className={`p-3 rounded-lg border-2 transition-all ${
                  formData.urgency === level.id
                    ? 'border-blue-600 shadow-md scale-105'
                    : 'border-gray-200 hover:border-blue-300'
                } ${level.color}`}
              >
                <p className="font-semibold text-sm">{level.label}</p>
                <p className="text-xs mt-1">{level.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Additional Notes */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <FileText className="w-4 h-4 inline mr-1" />
            Additional Notes
          </label>
          <textarea
            value={formData.additionalNotes}
            onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={4}
            placeholder="Any special requirements or details we should know..."
          />
        </div>

        {/* File Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Upload className="w-4 h-4 inline mr-1" />
            Upload Photos or Evidence (Optional)
          </label>
          <p className="text-xs text-gray-500 mb-3">
            Upload photos, videos, or documents showing the issue. Max 5 files, 10MB each.
          </p>

          {/* Upload Area */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
            <input
              type="file"
              id="file-upload"
              multiple
              accept="image/*,video/*,.pdf,.doc,.docx"
              onChange={handleFileUpload}
              className="hidden"
            />
            <label
              htmlFor="file-upload"
              className="cursor-pointer flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                <Upload className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <span className="text-blue-600 font-semibold hover:text-blue-700">
                  Click to upload
                </span>
                <span className="text-gray-500"> or drag and drop</span>
              </div>
              <p className="text-xs text-gray-500">
                Images, Videos, PDF, DOC (max 10MB each)
              </p>
            </label>
          </div>

          {/* Preview Uploaded Files */}
          {formData.attachments.length > 0 && (
            <div className="mt-4 space-y-2">
              <p className="text-sm font-medium text-gray-700">
                Uploaded Files ({formData.attachments.length}/5)
              </p>
              <div className="space-y-2">
                {formData.attachments.map((file, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200"
                  >
                    {/* File Icon or Preview */}
                    <div className="flex-shrink-0">
                      {file.type.startsWith('image/') ? (
                        <div className="w-12 h-12 rounded overflow-hidden bg-gray-200">
                          <img
                            src={URL.createObjectURL(file)}
                            alt={file.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 bg-blue-100 rounded flex items-center justify-center text-blue-600">
                          {getFileIcon(file.type)}
                        </div>
                      )}
                    </div>

                    {/* File Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {file.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatFileSize(file.size)}
                      </p>
                    </div>

                    {/* Remove Button */}
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="flex-shrink-0 p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );

  // Step 4: Review & Submit
  const renderStep4 = () => {
    const selectedServices = services.filter(s => formData.services.includes(s._id));
    const total = calculateTotal();
    const propertyTypeLabel = PROPERTY_TYPES.find(t => t.id === formData.propertyType)?.label;
    const urgencyLabel = URGENCY_LEVELS.find(u => u.id === formData.urgency)?.label;

    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Review Your Quote Request
          </h2>
          <p className="text-gray-600">Please review before submitting</p>
        </div>

        <div className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden">
          {/* Property Info */}
          <div className="p-6 border-b border-gray-200">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-600" />
              Property Information
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Type:</span>
                <p className="font-semibold">{propertyTypeLabel}</p>
              </div>
              <div>
                <span className="text-gray-600">Address:</span>
                <p className="font-semibold">{formData.propertyAddress}</p>
              </div>
              <div>
                <span className="text-gray-600">City:</span>
                <p className="font-semibold">{formData.city}, {formData.state}</p>
              </div>
              {formData.zipCode && (
                <div>
                  <span className="text-gray-600">Zip:</span>
                  <p className="font-semibold">{formData.zipCode}</p>
                </div>
              )}
            </div>
          </div>

          {/* Services */}
          <div className="p-6 border-b border-gray-200">
            <h3 className="font-bold text-lg mb-4">Selected Services</h3>
            <div className="space-y-3">
              {selectedServices.map((service) => (
                <div key={service._id} className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold">{service.name}</p>
                    <p className="text-sm text-gray-600">{service.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">
                      {service.pricing.type === 'custom'
                        ? 'Custom'
                        : `$${service.pricing.basePrice}`}
                    </p>
                    <p className="text-xs text-gray-500">{service.pricing.unit}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Schedule */}
          <div className="p-6 border-b border-gray-200">
            <h3 className="font-bold text-lg mb-4">Schedule & Urgency</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              {formData.preferredDate && (
                <div>
                  <span className="text-gray-600">Preferred Date:</span>
                  <p className="font-semibold">
                    {new Date(formData.preferredDate).toLocaleDateString()}
                  </p>
                </div>
              )}
              <div>
                <span className="text-gray-600">Urgency:</span>
                <p className="font-semibold">{urgencyLabel}</p>
              </div>
            </div>
          </div>

          {/* Notes */}
          {formData.additionalNotes && (
            <div className="p-6 border-b border-gray-200">
              <h3 className="font-bold text-lg mb-2">Additional Notes</h3>
              <p className="text-sm text-gray-700">{formData.additionalNotes}</p>
            </div>
          )}

          {/* Attachments */}
          {formData.attachments.length > 0 && (
            <div className="p-6 border-b border-gray-200">
              <h3 className="font-bold text-lg mb-4">Uploaded Evidence</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {formData.attachments.map((file, index) => (
                  <div
                    key={index}
                    className="relative group"
                  >
                    {file.type.startsWith('image/') ? (
                      <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                        <img
                          src={URL.createObjectURL(file)}
                          alt={file.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="aspect-square rounded-lg bg-blue-50 border border-blue-200 flex flex-col items-center justify-center p-4">
                        {getFileIcon(file.type)}
                        <p className="text-xs text-gray-600 mt-2 text-center truncate w-full">
                          {file.name}
                        </p>
                      </div>
                    )}
                    <p className="text-xs text-gray-500 mt-1 truncate">{file.name}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-3">
                {formData.attachments.length} file(s) attached
              </p>
            </div>
          )}

          {/* Total */}
          <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-600 text-sm">Estimated Cost</p>
                <p className="text-xs text-gray-500">Final price may vary based on assessment</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-blue-600">
                  ${total.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">Starting from</p>
              </div>
            </div>
          </div>
        </div>

        {/* Important Info */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-yellow-800">
              <p className="font-semibold mb-1">Important:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>This is an estimate - final pricing will be confirmed after assessment</li>
                <li>We'll contact you within 24 hours to schedule an inspection</li>
                <li>You can track your quote status in your dashboard</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Request a Quote</h1>
          <p className="text-gray-600">
            Step {currentStep} of {totalSteps}
          </p>
        </div>

        {/* Step Indicator */}
        {renderStepIndicator()}

        {/* Form Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8 min-h-[500px]">
          <AnimatePresence mode="wait">
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
            {currentStep === 4 && renderStep4()}
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <button
            onClick={handleBack}
            disabled={currentStep === 1}
            className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          {currentStep < totalSteps ? (
            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-semibold hover:from-green-700 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <CheckCircle className="w-5 h-5" />
                  Submit Quote Request
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}