import { Navigate, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading, isAuthenticated } = useAuth();
  const location = useLocation();

  console.log('🔒 ProtectedRoute check:', { 
    isAuthenticated, 
    loading, 
    hasUser: !!user,
    userEmail: user?.email,
    currentPath: location.pathname
  });

  // Show loading spinner while checking authentication
  if (loading) {
    console.log('⏳ Still loading auth state...');
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-gray-600 font-medium">Verifying authentication...</p>
        </motion.div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated || !user) {
    console.log('❌ User not authenticated, redirecting to login...');
    console.log('📍 Saving intended destination:', location.pathname);
    console.log('Token in localStorage:', localStorage.getItem('token') ? 'EXISTS' : 'MISSING');
    console.log('User in localStorage:', localStorage.getItem('user') ? 'EXISTS' : 'MISSING');
    
    // Pass the current location to login page so it can redirect back after login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // User is authenticated, render protected content
  console.log('✅ User authenticated, rendering protected content');
  return <>{children}</>;
}