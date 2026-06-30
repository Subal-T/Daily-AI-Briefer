import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ROTATING_TOPICS = [
  'Artificial Intelligence',
  'Remote Jobs',
  'Cryptocurrency',
  'Fitness',
  'Digital Marketing',
  'Productivity Tips',
  'Data Engineering',
  'Cloud Computing',
];

export const Hero: React.FC = () => {
  const [topicIndex, setTopicIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = ROTATING_TOPICS[topicIndex];
    const typingSpeed = isDeleting ? 40 : 100;

    if (!isDeleting && currentText === fullText) {
      // Pause at full word before deleting
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setTopicIndex((prev) => (prev + 1) % ROTATING_TOPICS.length);
    } else {
      timer = setTimeout(() => {
        const nextText = isDeleting
          ? fullText.substring(0, currentText.length - 1)
          : fullText.substring(0, currentText.length + 1);
        setCurrentText(nextText);
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, topicIndex]);

  return (
    <div className="relative flex flex-col items-center justify-center px-4 pt-16 pb-8 text-center sm:px-6 lg:px-8">
      {/* Background radial soft light glow */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-[100px] pointer-events-none" />

      {/* Decorative badge */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-950/20 px-3 py-1 text-xs font-medium text-purple-300 backdrop-blur-md mb-6"
      >
        <span className="flex h-2 w-2 rounded-full bg-purple-400 animate-ping" />
        Gemini 1.5 Flash Enabled
      </motion.div>

      {/* Hero Title */}
      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="font-outfit text-4xl font-extrabold tracking-tight sm:text-6xl max-w-4xl"
      >
        <span className="block text-white mb-2">Understand</span>
        <span className="inline-block min-h-[50px] sm:min-h-[70px] bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent px-1 select-none">
          {currentText}
          <span className="ml-1 inline-block w-1.5 h-7 sm:h-12 bg-purple-400 animate-[blink_0.8s_infinite] align-middle"></span>
        </span>
        <span className="block text-white mt-1">in Seconds</span>
      </motion.h1>

      {/* Hero Subtitle */}
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-gray-300/90 leading-relaxed font-sans"
      >
        Generate AI-powered topic briefs instantly using Google Gemini.
        <br className="hidden sm:inline" />
        <span className="font-semibold text-purple-300"> Understand any topic in less than one minute.</span>
      </motion.p>

      {/* Style overrides for blink animations */}
      <style>{`
        @keyframes blink {
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  );
};
