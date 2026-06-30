import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CornerDownLeft } from 'lucide-react';
import toast from 'react-hot-toast';

interface TopicInputProps {
  onGenerate: (topic: string) => void;
  isLoading: boolean;
  initialValue: string;
}

const EXAMPLES = [
  'Artificial Intelligence',
  'Cloud Computing',
  'Machine Learning',
  'Fitness',
  'Remote Jobs',
];

export const TopicInput: React.FC<TopicInputProps> = ({ onGenerate, isLoading, initialValue }) => {
  const [topic, setTopic] = useState(initialValue);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync with initialValue when it changes (e.g. from Recent searches or Hero animation clicks)
  useEffect(() => {
    setTopic(initialValue);
    if (initialValue && inputRef.current) {
      inputRef.current.focus();
    }
  }, [initialValue]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    const trimmed = topic.trim();
    if (!trimmed) {
      toast.error('Please enter a topic.', {
        id: 'empty-topic-error', // prevents duplicate toasts
        icon: '⚠️',
        style: {
          background: '#1F2937',
          color: '#F9FAFB',
          border: '1px solid rgba(245, 158, 11, 0.3)',
        },
      });
      return;
    }
    onGenerate(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Check for Enter or Ctrl + Enter
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="mx-auto w-full max-w-2xl px-4"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Input Wrapper */}
        <div className="relative rounded-2xl border border-white/15 bg-white/5 p-2 backdrop-blur-xl shadow-2xl transition-all duration-300 focus-within:border-purple-500/50 focus-within:ring-2 focus-within:ring-purple-500/20">
          <div className="flex items-center">
            <input
              ref={inputRef}
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value.slice(0, 60))}
              onKeyDown={handleKeyDown}
              placeholder="Enter a topic..."
              maxLength={60}
              disabled={isLoading}
              className="w-full bg-transparent px-4 py-3 text-base sm:text-lg text-white placeholder-gray-400 outline-none disabled:opacity-50"
              aria-label="Enter a topic for the AI brief"
            />
            {/* Keyboard shortcut hint */}
            <div className="hidden sm:flex items-center gap-1 mr-3 text-xs text-gray-400 select-none">
              <kbd className="rounded border border-white/10 bg-white/5 px-1 py-0.5 font-mono">Ctrl</kbd>
              <span>+</span>
              <kbd className="rounded border border-white/10 bg-white/5 px-1 py-0.5 font-mono">Enter</kbd>
            </div>
          </div>

          {/* Character counter / metadata */}
          <div className="flex items-center justify-between border-t border-white/5 px-4 pt-2 pb-1 text-xs text-gray-400">
            <span>What do you want to learn about today?</span>
            <span className={topic.length >= 50 ? 'text-purple-400' : ''}>
              {topic.length} / 60
            </span>
          </div>
        </div>

        {/* Action Button & Suggestions */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pt-1">
          {/* Examples */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-gray-400">Try:</span>
            {EXAMPLES.map((example) => (
              <motion.button
                key={example}
                type="button"
                onClick={() => {
                  setTopic(example);
                  onGenerate(example);
                }}
                disabled={isLoading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-gray-300 transition-colors hover:border-purple-500/30 hover:bg-purple-950/20 hover:text-purple-300 disabled:opacity-50"
              >
                {example}
              </motion.button>
            ))}
          </div>

          {/* Generate Button */}
          <motion.button
            type="submit"
            disabled={isLoading}
            whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(168, 85, 247, 0.4)' }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-700 via-purple-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              <Sparkles className="h-5 w-5 text-purple-200 animate-pulse-subtle" />
            )}
            <span>Generate Brief</span>
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
};
