import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Phone,
  Shield,
  Calendar,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Settings,
  LogOut,
  Plus,
  TrendingUp,
  Image as ImageIcon,
  File,
  Video,
  Download,
  Eye,
  Loader2,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { quoteService } from '../services/quoteService';
import toast from 'react-hot-toast';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [quotes, setQuotes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    active: 0,
    pending: 0,
    completed: 0,
    totalSpent: 0,
  });

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Fetch user's quotes
  useEffect(() => {
    const fetchQuotes = async () => {
      try {
        setLoading(true);
        console.log('📋 Fetching user quotes...');
        const response = await quoteService.getUserQuotes();
        const quotesData = response.data || [];
        
        console.log('✅ Quotes loaded:', quotesData.length);
        setQuotes(quotesData);

        // Calculate stats from real data
        const active = quotesData.filter((q: any) => q.status === 'pending' || q.status === 'sent').length;
        const pending = quotesData.filter((q: any) => q.status === 'pending').length;
        const completed = quotesData.filter((q: any) => q.status === 'accepted').length;
        const totalSpent = quotesData
          .filter((q: any) => q.status === 'accepted')
          .reduce((sum: number, q: any) => sum + (q.totalEstimate || 0), 0);

        setStats({
          active,
          pending,
          completed,
          totalSpent,
        });
      } catch (error: any) {
        console.error('❌ Error fetching quotes:', error);
        toast.error('Failed to load quotes');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchQuotes();
    }
  }, [user]);

  if (!user) {
    return null;
  }

  // Stats cards configuration with real data
  const statsCards = [
    {
      title: 'Active Quotes',
      value: stats.active.toString(),
      icon: FileText,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      title: 'Pending Approvals',
      value: stats.pending.toString(),
      icon: Clock,
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-50',
      textColor: 'text-yellow-600',
    },
    {
      title: 'Completed',
      value: stats.completed.toString(),
      icon: CheckCircle,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600',
    },
    {
      title: 'Total Spent',
      value: `$${stats.totalSpent.toLocaleString()}`,
      icon: TrendingUp,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
    },
  ];

  const getFileIcon = (type: string) => {
    if (type?.startsWith('image/')) return <ImageIcon className="w-4 h-4" />;
    if (type?.startsWith('video/')) return <Video className="w-4 h-4" />;
    return <File className="w-4 h-4" />;
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'approved':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600 mt-1">Welcome back, {user.name}!</p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/get-quote"
                className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>New Quote</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - User Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* User Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <Shield className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-500 capitalize">{user.role}</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {user.email}
                    </p>
                  </div>
                </div>

                {user.phone && (
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <div className="flex-1">
                      <p className="text-xs text-gray-500">Phone</p>
                      <p className="text-sm font-medium text-gray-900">{user.phone}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">Member Since</p>
                    <p className="text-sm font-medium text-gray-900">January 2024</p>
                  </div>
                </div>
              </div>

              <Link
                to="/profile/edit"
                className="mt-6 w-full flex items-center justify-center gap-2 bg-gray-100 text-gray-700 px-4 py-3 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Settings className="w-4 h-4" />
                <span>Edit Profile</span>
              </Link>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Link
                  to="/get-quote"
                  className="block w-full text-left px-4 py-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  Request New Quote
                </Link>
                <Link
                  to="/services"
                  className="block w-full text-left px-4 py-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors"
                >
                  View Services
                </Link>
                <Link
                  to="/contact"
                  className="block w-full text-left px-4 py-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
                >
                  Contact Support
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Stats & Activity */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {statsCards.map((stat, index) => (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg p-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                      <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                    <div className={`p-3 ${stat.bgColor} rounded-lg`}>
                      <stat.icon className={`w-6 h-6 ${stat.textColor}`} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Recent Quotes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">Recent Quotes</h3>
                <Link
                  to="/quotes"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  View All
                </Link>
              </div>

              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
                </div>
              ) : quotes.length === 0 ? (
                <div className="text-center py-12">
                  <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">No quotes yet</p>
                  <Link
                    to="/get-quote"
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Request Your First Quote
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {quotes.slice(0, 5).map((quote) => (
                    <div
                      key={quote._id}
                      className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      {/* Quote Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">
                            {quote.property?.type ? `${quote.property.type.charAt(0).toUpperCase() + quote.property.type.slice(1)} Property` : 'Property Maintenance'}
                          </h4>
                          <p className="text-sm text-gray-500">
                            {quote.property?.address?.city || 'N/A'}, {quote.property?.address?.state || 'N/A'}
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            <Calendar className="w-3 h-3 inline mr-1" />
                            {formatDate(quote.createdAt)}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              quote.status
                            )}`}
                          >
                            {quote.status}
                          </span>
                          <span className="font-bold text-gray-900">
                            ${quote.totalEstimate?.toLocaleString() || '0'}
                          </span>
                        </div>
                      </div>

                      {/* Services */}
                      {quote.services && quote.services.length > 0 && (
                        <div className="mb-3">
                          <p className="text-xs text-gray-500 mb-1">Services:</p>
                          <div className="flex flex-wrap gap-2">
                            {quote.services.slice(0, 3).map((service: any, idx: number) => (
                              <span
                                key={idx}
                                className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full"
                              >
                                {service.service?.name || service.serviceName || 'Service'}
                              </span>
                            ))}
                            {quote.services.length > 3 && (
                              <span className="px-2 py-1 bg-gray-200 text-gray-600 text-xs rounded-full">
                                +{quote.services.length - 3} more
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Attachments Preview */}
                      {quote.attachments && quote.attachments.length > 0 && (
                        <div>
                          <p className="text-xs text-gray-500 mb-2">
                            Uploaded Evidence ({quote.attachments.length}):
                          </p>
                          <div className="flex gap-2 flex-wrap">
                            {quote.attachments.slice(0, 4).map((attachment: any, idx: number) => (
                              <div
                                key={idx}
                                className="w-16 h-16 rounded-lg overflow-hidden bg-gray-200 border border-gray-300 flex items-center justify-center"
                                title={attachment.name}
                              >
                                {attachment.url && attachment.type?.startsWith('image/') ? (
                                  <img
                                    src={attachment.url}
                                    alt={attachment.name}
                                    className="w-full h-full object-cover"
                                  />
                                ) : attachment.type ? (
                                  <div className="text-gray-500">
                                    {getFileIcon(attachment.type)}
                                  </div>
                                ) : (
                                  <div className="text-gray-400 text-xs">
                                    <File className="w-4 h-4" />
                                  </div>
                                )}
                              </div>
                            ))}
                            {quote.attachments.length > 4 && (
                              <div className="w-16 h-16 rounded-lg bg-gray-100 border border-gray-300 flex items-center justify-center">
                                <span className="text-xs text-gray-600">
                                  +{quote.attachments.length - 4}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Notes */}
                      {quote.notes && (
                        <div className="mt-3 pt-3 border-t border-gray-200">
                          <p className="text-xs text-gray-600 line-clamp-2">
                            <FileText className="w-3 h-3 inline mr-1" />
                            {quote.notes}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
            

            {/* Welcome Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-lg p-6 text-white"
            >
              <h3 className="text-xl font-bold mb-2">Welcome to Your Dashboard!</h3>
              <p className="text-blue-100 mb-4">
                Manage your maintenance requests, view quotes, and track your service history
                all in one place.
              </p>
              <div className="flex gap-3">
                <Link
                  to="/get-quote"
                  className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors font-medium"
                >
                  Get Started
                </Link>
                <Link
                  to="/services"
                  className="bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors font-medium"
                >
                  Browse Services
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}