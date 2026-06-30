import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export const LoadingCard: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5 }}
      className="mx-auto w-full max-w-3xl px-4 py-12"
    >
      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-6 md:p-8 backdrop-blur-xl shadow-2xl">
        {/* Shimmer background animation */}
        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent animate-[shimmer_2s_infinite]" />

        {/* Loading Spinner Header */}
        <div className="flex flex-col items-center justify-center space-y-3 mb-8">
          <Loader2 className="h-8 w-8 text-purple-400 animate-spin" />
          <motion.h3
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="font-outfit text-lg font-medium text-purple-300"
          >
            Generating AI Brief...
          </motion.h3>
        </div>

        {/* Skeleton content */}
        <div className="space-y-6">
          {/* Title Skeleton */}
          <div className="h-9 w-2/3 rounded-lg bg-white/10 animate-pulse mx-auto mb-10" />

          {/* Key Points Skeleton */}
          <div className="space-y-4">
            <div className="h-5 w-24 rounded bg-purple-500/20 animate-pulse mb-3" />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-28 rounded-2xl border border-white/5 bg-white/5 p-4 flex flex-col justify-between"
                >
                  <div className="h-5 w-5 rounded-full bg-purple-500/20 animate-pulse" />
                  <div className="space-y-2">
                    <div className="h-3 w-full rounded bg-white/10 animate-pulse" />
                    <div className="h-3 w-4/5 rounded bg-white/10 animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Insight Skeleton */}
          <div className="space-y-3 pt-2">
            <div className="h-5 w-20 rounded bg-purple-500/20 animate-pulse mb-2" />
            <div className="h-24 rounded-2xl border border-purple-500/10 bg-purple-950/10 p-5 flex gap-4">
              <div className="h-6 w-6 rounded bg-purple-500/20 animate-pulse shrink-0" />
              <div className="space-y-2 w-full">
                <div className="h-3 w-full rounded bg-white/10 animate-pulse" />
                <div className="h-3 w-5/6 rounded bg-white/10 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Action Step Skeleton */}
          <div className="space-y-3 pt-2">
            <div className="h-5 w-24 rounded bg-emerald-500/20 animate-pulse mb-2" />
            <div className="h-24 rounded-2xl border border-emerald-500/10 bg-emerald-950/10 p-5 flex gap-4">
              <div className="h-6 w-6 rounded bg-emerald-500/20 animate-pulse shrink-0" />
              <div className="space-y-2 w-full">
                <div className="h-3 w-full rounded bg-white/10 animate-pulse" />
                <div className="h-3 w-4/5 rounded bg-white/10 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
