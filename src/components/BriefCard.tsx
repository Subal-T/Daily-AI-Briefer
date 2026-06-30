import React from 'react';
import { motion } from 'framer-motion';
import { Copy, Download, Printer, RotateCw, Check, Lightbulb, Rocket } from 'lucide-react';
import { BriefResponse } from '../types/brief';
import toast from 'react-hot-toast';

interface BriefCardProps {
  brief: BriefResponse;
  onGenerateAgain: () => void;
  isLoading: boolean;
}

export const BriefCard: React.FC<BriefCardProps> = ({ brief, onGenerateAgain, isLoading }) => {
  const formatBriefText = (): string => {
    return `--- DAILY AI BRIEF: ${brief.title.toUpperCase()} ---

[Key Points]
• ${brief.keyPoints[0]}
• ${brief.keyPoints[1]}
• ${brief.keyPoints[2]}

[Insight]
${brief.insight}

[Action Step]
${brief.actionStep}

Generated via Daily AI Briefer on ${new Date().toLocaleDateString()}.`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatBriefText());
      toast.success('Copied successfully.', {
        style: {
          background: '#1F2937',
          color: '#F9FAFB',
          border: '1px solid rgba(34, 197, 94, 0.3)',
        },
      });
    } catch (err) {
      toast.error('Failed to copy to clipboard.');
    }
  };

  const handleDownload = () => {
    try {
      const text = formatBriefText();
      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      
      // Clean filename from title
      const safeTitle = brief.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
      
      link.download = `brief-${safeTitle}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      toast.success('File downloaded.', {
        style: {
          background: '#1F2937',
          color: '#F9FAFB',
          border: '1px solid rgba(34, 197, 94, 0.3)',
        },
      });
    } catch (err) {
      toast.error('Failed to download file.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Variants for staggered entrance animation
  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
        when: 'beforeChildren',
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      id="brief-card-to-print"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="mx-auto w-full max-w-3xl px-4 py-8"
    >
      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-6 md:p-8 backdrop-blur-xl shadow-2xl print:bg-white print:text-black print:border-none print:shadow-none print:p-0">
        
        {/* Soft radial background glow for layout styling */}
        <div className="absolute top-0 right-0 -z-10 h-[250px] w-[250px] rounded-full bg-indigo-500/10 blur-[80px] pointer-events-none print:hidden" />
        <div className="absolute bottom-0 left-0 -z-10 h-[250px] w-[250px] rounded-full bg-purple-500/10 blur-[80px] pointer-events-none print:hidden" />

        {/* Print Only Header */}
        <div className="hidden print:block border-b-2 border-black pb-4 mb-6">
          <h1 className="text-3xl font-bold tracking-tight">Daily AI Briefer</h1>
          <p className="text-sm text-gray-600 mt-1">Understand any topic in less than one minute.</p>
        </div>

        {/* Title */}
        <motion.div variants={itemVariants} className="text-center mb-8">
          <h2 className="font-outfit text-3xl font-extrabold tracking-tight bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-300 bg-clip-text text-transparent print:from-black print:to-black print:text-black sm:text-4xl px-2">
            {brief.title}
          </h2>
          <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 print:bg-black" />
        </motion.div>

        {/* Content sections */}
        <div className="space-y-6">
          
          {/* Key Points */}
          <motion.div variants={itemVariants} className="space-y-3">
            <h3 className="font-outfit text-xs font-semibold tracking-wider text-purple-400 uppercase print:text-black">
              Key Insights
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {brief.keyPoints.map((point, index) => (
                <motion.div
                  key={index}
                  whileHover={{
                    scale: 1.03,
                    borderColor: 'rgba(168, 85, 247, 0.4)',
                    boxShadow: '0 4px 20px rgba(168, 85, 247, 0.1)',
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                  className="relative flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-4 transition-all duration-300 print:bg-white print:border-gray-300 print:text-black"
                >
                  <div className="mb-3 flex h-7 w-7 items-center justify-center rounded-full bg-purple-500/20 text-purple-400 print:bg-gray-200 print:text-black">
                    <Check className="h-4 w-4" />
                  </div>
                  <p className="font-sans text-sm font-medium leading-relaxed text-gray-200 print:text-black">
                    {point}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Detailed Insight */}
          <motion.div variants={itemVariants} className="space-y-2">
            <h3 className="font-outfit text-xs font-semibold tracking-wider text-purple-400 uppercase print:text-black">
              Deep Dive
            </h3>
            <div className="flex gap-4 rounded-2xl border border-purple-500/20 bg-purple-950/20 p-5 print:bg-white print:border-gray-300">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/20 text-purple-400 print:bg-gray-200 print:text-black">
                <Lightbulb className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-outfit text-sm font-bold text-purple-300 print:text-black">
                  Core Insight
                </h4>
                <p className="mt-1 font-sans text-sm leading-relaxed text-gray-300 print:text-black">
                  {brief.insight}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Action Step */}
          <motion.div variants={itemVariants} className="space-y-2">
            <h3 className="font-outfit text-xs font-semibold tracking-wider text-emerald-400 uppercase print:text-black">
              Action Plan
            </h3>
            <div className="flex gap-4 rounded-2xl border border-emerald-500/20 bg-emerald-950/20 p-5 print:bg-white print:border-gray-300">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 print:bg-gray-200 print:text-black">
                <Rocket className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-outfit text-sm font-bold text-emerald-300 print:text-black">
                  Actionable Step
                </h4>
                <p className="mt-1 font-sans text-sm leading-relaxed text-gray-300 print:text-black">
                  {brief.actionStep}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Action Buttons */}
        <motion.div
          variants={itemVariants}
          className="no-print mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6 justify-center sm:justify-between"
        >
          {/* Left Actions */}
          <div className="flex flex-wrap gap-2 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCopy}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors"
            >
              <Copy className="h-4 w-4" />
              <span>Copy Brief</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDownload}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Download TXT</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePrint}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors"
            >
              <Printer className="h-4 w-4" />
              <span>Print Brief</span>
            </motion.button>
          </div>

          {/* Right Action */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onGenerateAgain}
            disabled={isLoading}
            className="flex items-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg transition-all"
          >
            <RotateCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Generate Again</span>
          </motion.button>
        </motion.div>

        {/* Print Only Footer */}
        <div className="hidden print:block border-t border-gray-300 mt-8 pt-4 text-center text-xs text-gray-500">
          Generated via Daily AI Briefer. Website: https://daily-ai-briefer.local
        </div>
      </div>
    </motion.div>
  );
};
