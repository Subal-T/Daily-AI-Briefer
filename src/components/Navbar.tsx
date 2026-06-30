import React from 'react';
import { motion } from 'framer-motion';
import { Github, Sun, Sparkles } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-themeBg-start/60 backdrop-blur-xl"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center gap-2">
            <motion.div
              whileHover={{ rotate: 15, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              className="text-[#A855F7]"
            >
              <Sparkles className="h-6 w-6" />
            </motion.div>
            <span className="font-outfit text-xl font-bold tracking-tight bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text text-transparent">
              Daily AI Briefer
            </span>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3">
            {/* Github Link */}
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Github repository"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Github className="h-5 w-5" />
            </motion.a>

            {/* Display-only Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Display theme (always dark mode)"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-purple-400 cursor-default"
            >
              <Sun className="h-5 w-5 animate-pulse-subtle" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.header>
  );
};
