import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorCardProps {
  message?: string;
  onRetry: () => void;
}

export const ErrorCard: React.FC<ErrorCardProps> = ({ message, onRetry }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="mx-auto w-full max-w-2xl px-4 py-12"
    >
      <div className="relative overflow-hidden rounded-3xl border border-red-500/20 bg-[#EF4444]/5 p-8 backdrop-blur-xl shadow-2xl text-center">
        {/* Soft Red Radial Glow */}
        <div className="absolute top-1/2 left-1/2 -z-10 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/10 blur-[60px]" />

        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="rounded-full bg-red-500/10 p-3 text-red-500">
            <AlertCircle className="h-10 w-10 animate-bounce" />
          </div>

          <h3 className="font-outfit text-2xl font-bold text-white">
            Something went wrong.
          </h3>

          <p className="text-sm text-gray-300 max-w-md mx-auto">
            {message || 'Please try again. We encountered a connection issue while communicating with Gemini.'}
          </p>

          <div className="pt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onRetry}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-900/20 transition-all duration-300"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Retry Request</span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
