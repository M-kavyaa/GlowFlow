import { Sparkles, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const EmptyState = ({ onOpenModal, isFilterActive }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-32 px-6 text-center relative"
    >
      <div className="relative mb-12 group">
        <div className="absolute inset-0 bg-pink-primary/30 blur-[60px] animate-pulse" />
        <div className="w-48 h-48 backdrop-blur-3xl bg-white/40 border-4 border-white/80 rounded-[4rem] flex items-center justify-center shadow-[0_20px_50px_rgba(236,72,153,0.2)] relative z-10 animate-float">
          <Star size={80} className="text-pink-primary" fill="currentColor" fillOpacity={0.2} />
          <motion.div 
            animate={{ rotate: 360 }} 
            transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
            className="absolute inset-0 border-4 border-dashed border-pink-primary/30 rounded-[4rem]" 
          />
        </div>
        <div className="absolute -top-6 -right-6 bg-purple-primary p-5 rounded-[2rem] text-white shadow-2xl animate-bounce duration-5000">
          <Sparkles size={28} fill="white" />
        </div>
      </div>
      
      <h3 className="text-5xl font-display font-black mb-4 tracking-tighter text-text-main italic">
        {isFilterActive ? "Empty Universe" : "Fresh Magic"}
      </h3>
      <p className="text-text-main/60 max-w-sm mb-12 font-bold leading-relaxed text-lg">
        {isFilterActive 
          ? "No glows found in this quadrant. Try adjusting your cosmic filters!" 
          : "Your flow is clear. Want to manifest your first starry glow? ✨"}
      </p>
      {!isFilterActive && (
        <button 
          onClick={onOpenModal}
          className="glass-btn px-12 py-6 text-2xl shadow-[0_25px_50px_rgba(236,72,153,0.3)] pulse-pink"
        >
          <Sparkles size={28} />
          Start Glowing
        </button>
      )}
    </motion.div>
  );
};

export default EmptyState;
