import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, X, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function FloatingQuoteButton() {
  const [isHovered, setIsHovered] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const { isAuthenticated } = useAuth();

  // Don't show if user dismissed it
  if (isDismissed) {
    return null;
  }

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: 'spring', stiffness: 200 }}
      className="fixed bottom-8 right-8 z-40"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Dismiss button */}
      <AnimatePresence>
        {isHovered && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onClick={() => setIsDismissed(true)}
            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg z-50"
          >
            <X className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Main button */}
      <Link
        to={isAuthenticated ? '/get-quote' : '/login'}
        className="group relative"
      >
        {/* Pulse animation */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"
        />

        {/* Button content */}
        <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center gap-3 group-hover:scale-110">
          {/* Icon */}
          <div className="w-16 h-16 flex items-center justify-center">
            <FileText className="w-8 h-8" />
          </div>

          {/* Text (shows on hover) */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 'auto', opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden pr-6"
              >
                <div className="whitespace-nowrap">
                  <p className="font-bold text-lg flex items-center gap-2">
                    Get Free Quote
                    <Sparkles className="w-4 h-4 animate-pulse" />
                  </p>
                  <p className="text-xs text-blue-100">Fast & Easy</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Shine effect */}
        <motion.div
          animate={{
            x: [-100, 200],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full pointer-events-none"
          style={{ transform: 'skewX(-20deg)' }}
        />
      </Link>
    </motion.div>
  );
}