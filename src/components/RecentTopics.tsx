import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { History, ArrowRight } from 'lucide-react';

interface RecentTopicsProps {
  topics: string[];
  onSelect: (topic: string) => void;
  isLoading: boolean;
}

export const RecentTopics: React.FC<RecentTopicsProps> = ({ topics, onSelect, isLoading }) => {
  if (topics.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="mx-auto w-full max-w-2xl px-4 mt-6"
    >
      <div className="flex items-center gap-2 mb-2 text-xs text-gray-400 font-medium">
        <History className="h-3.5 w-3.5" />
        <span>Recent Searches</span>
      </div>

      <div className="flex flex-wrap gap-2">
        <AnimatePresence>
          {topics.map((topic, index) => (
            <motion.button
              key={`${topic}-${index}`}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelect(topic)}
              disabled={isLoading}
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300 transition-all hover:border-purple-500/25 hover:bg-purple-950/15 hover:text-purple-300 disabled:opacity-50"
            >
              <span>{topic}</span>
              <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
