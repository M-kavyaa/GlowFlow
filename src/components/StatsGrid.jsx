import { Sparkles, Heart, Zap, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const StatsGrid = ({ stats }) => {
  const cards = [
    { label: 'Energy', value: stats.total, icon: Zap, color: 'text-indigo-primary', bg: 'bg-indigo-500/10' },
    { label: 'Glowed', value: stats.completed, icon: Heart, color: 'text-pink-primary', bg: 'bg-pink-500/10' },
    { label: 'Pending', value: stats.pending, icon: Sparkles, color: 'text-purple-primary', bg: 'bg-purple-500/10' },
    { label: 'Magic', value: `${stats.rate}%`, icon: Star, color: 'text-amber-500', bg: 'bg-amber-500/10' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12 px-2">
      {cards.map((card, index) => (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ 
            delay: index * 0.1,
            type: "spring",
            stiffness: 200,
            damping: 15
          }}
          key={card.label}
          className="glass-card flex flex-col items-center justify-center text-center group hover:shadow-[0_15px_40px_rgba(236,72,153,0.2)]"
        >
          <div className={`w-14 h-14 rounded-3xl ${card.bg} flex items-center justify-center mb-4 group-hover:rotate-[15deg] transition-transform`}>
            <card.icon size={28} className={card.color} strokeWidth={2.5} fill="currentColor" fillOpacity={0.1} />
          </div>
          <div>
            <h4 className="text-4xl font-display font-black text-text-main tracking-tighter mb-1">{card.value}</h4>
            <p className="text-[10px] font-black text-text-main/50 uppercase tracking-[0.25em]">{card.label}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default StatsGrid;
