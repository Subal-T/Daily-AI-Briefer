import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TopicInput } from './components/TopicInput';
import { RecentTopics } from './components/RecentTopics';
import { BriefCard } from './components/BriefCard';
import { LoadingCard } from './components/LoadingCard';
import { ErrorCard } from './components/ErrorCard';
import { Footer } from './components/Footer';

import { BriefResponse } from './types/brief';
import { fetchBriefFromGemini } from './services/gemini';
import {
  getRecentTopics,
  saveRecentTopic,
  getGenerationCount,
  incrementGenerationCount,
  getLastGeneratedTime,
  saveLastGeneratedTime,
} from './utils/localStorage';

import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, HelpCircle, ArrowRight } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

export const App: React.FC = () => {
  const [topic, setTopic] = useState<string>('');
  const [inputValue, setInputValue] = useState<string>('');
  const [brief, setBrief] = useState<BriefResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Stats / History Local Storage States
  const [recentTopics, setRecentTopics] = useState<string[]>([]);
  const [generationCount, setGenerationCount] = useState<number>(0);
  const [lastGeneratedTime, setLastGeneratedTime] = useState<string | null>(null);

  // Ref for auto-scrolling
  const outputRef = useRef<HTMLDivElement>(null);

  // Load stats from LocalStorage on mount
  useEffect(() => {
    setRecentTopics(getRecentTopics());
    setGenerationCount(getGenerationCount());
    setLastGeneratedTime(getLastGeneratedTime());
  }, []);

  // Auto-scroll logic when brief becomes available
  useEffect(() => {
    if (brief && outputRef.current) {
      // Small timeout to let Framer Motion render the card
      const timer = setTimeout(() => {
        outputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [brief]);

  const handleGenerateBrief = async (searchTopic: string) => {
    if (!searchTopic.trim()) return;

    setIsLoading(true);
    setError(null);
    setBrief(null);
    setTopic(searchTopic);
    setInputValue(searchTopic); // Sync input box value

    try {
      const response = await fetchBriefFromGemini(searchTopic);
      setBrief(response);

      // Save history & metadata updates
      const updatedTopics = saveRecentTopic(searchTopic);
      setRecentTopics(updatedTopics);

      const updatedCount = incrementGenerationCount();
      setGenerationCount(updatedCount);

      const updatedTime = saveLastGeneratedTime();
      setLastGeneratedTime(updatedTime);

      toast.success('Brief generated successfully!', {
        style: {
          background: '#1F2937',
          color: '#F9FAFB',
          border: '1px solid rgba(34, 197, 94, 0.3)',
        },
      });
    } catch (err: any) {
      const errMsg = err.message || 'Something went wrong. Please try again.';
      setError(errMsg);
      toast.error(errMsg, {
        style: {
          background: '#1F2937',
          color: '#F9FAFB',
          border: '1px solid rgba(239, 68, 68, 0.3)',
        },
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    handleGenerateBrief(topic);
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-[#0F0C29] via-[#302B63] to-[#24243E] font-sans selection:bg-purple-500/30 selection:text-purple-200">
      {/* Toast provider */}
      <Toaster position="top-center" reverseOrder={false} />

      {/* Header / Navbar */}
      <Navbar />

      {/* Main Container */}
      <main className="flex-1 flex flex-col items-center justify-start pb-20">
        
        {/* Title, Tagline and Animated Typing intro */}
        <Hero />

        {/* Input area */}
        <TopicInput
          onGenerate={handleGenerateBrief}
          isLoading={isLoading}
          initialValue={inputValue}
        />

        {/* Recent Search Chips */}
        <RecentTopics
          topics={recentTopics}
          onSelect={handleGenerateBrief}
          isLoading={isLoading}
        />

        {/* State displays: Loading, Error, Results or onboarding Empty state */}
        <div className="w-full mt-8" ref={outputRef}>
          <AnimatePresence mode="wait">
            {isLoading && (
              <LoadingCard key="loading" />
            )}

            {error && !isLoading && (
              <ErrorCard key="error" message={error} onRetry={handleRetry} />
            )}

            {brief && !isLoading && !error && (
              <BriefCard
                key="brief"
                brief={brief}
                onGenerateAgain={handleRetry}
                isLoading={isLoading}
              />
            )}

            {!isLoading && !error && !brief && (
              <motion.div
                key="empty-state"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mx-auto w-full max-w-2xl px-4 py-12"
              >
                <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-md shadow-lg">
                  {/* Decorative faint glow */}
                  <div className="absolute -top-10 -right-10 -z-10 h-40 w-40 rounded-full bg-purple-500/5 blur-3xl" />
                  
                  <div className="flex flex-col items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-purple-300">
                      <HelpCircle className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-outfit text-lg font-semibold text-white">
                        Ready to summarize?
                      </h3>
                      <p className="mt-2 text-sm text-gray-400 max-w-md mx-auto leading-relaxed">
                        Enter any topic in the input box above and click <strong className="text-purple-300">Generate Brief</strong>.
                        We will summarize it in exactly three bullet points, a core insight, and an actionable step.
                      </p>
                    </div>
                    
                    {/* Tiny instructions helper */}
                    <div className="flex flex-col gap-2 mt-4 text-xs text-gray-500 sm:flex-row sm:items-center sm:gap-4 justify-center">
                      <span className="flex items-center gap-1.5 justify-center">
                        <Sparkles className="h-3.5 w-3.5 text-purple-400" /> Fully responsive
                      </span>
                      <span className="hidden sm:inline border-r border-white/10 h-3" />
                      <span className="flex items-center gap-1.5 justify-center">
                        <ArrowRight className="h-3.5 w-3.5 text-purple-400" /> Built-in export tools
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer statistics */}
      <Footer generationCount={generationCount} lastGeneratedTime={lastGeneratedTime} />
    </div>
  );
};
