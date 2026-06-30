import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar } from 'lucide-react';

interface FooterProps {
  generationCount: number;
  lastGeneratedTime: string | null;
}

export const Footer: React.FC<FooterProps> = ({ generationCount, lastGeneratedTime }) => {
  return (
    <footer className="w-full mt-auto border-t border-white/10 bg-themeBg-end/40 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          {/* Logo & copyright */}
          <div className="text-center md:text-left">
            <p className="text-xs text-gray-400">
              &copy; {new Date().getFullYear()} Daily AI Briefer. Powered by Google Gemini API.
            </p>
          </div>

          {/* Stats & Metadata */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            {/* Total Generated Stats */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-950/20 px-3.5 py-1 text-purple-300 backdrop-blur-md"
            >
              <Sparkles className="h-4 w-4" />
              <span>AI Briefs Generated: <strong className="text-white font-bold">{generationCount}</strong></span>
            </motion.div>

            {/* Last Generated Timestamp */}
            {lastGeneratedTime && (
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-950/20 px-3.5 py-1 text-emerald-300 backdrop-blur-md"
              >
                <Calendar className="h-4 w-4" />
                <span>Last Generated: <strong className="text-white font-bold">{lastGeneratedTime}</strong></span>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
