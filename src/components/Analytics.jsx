import { motion } from 'framer-motion';
import { Sparkles, Heart, Zap, Star } from 'lucide-react';

const Analytics = ({ tasks, stats }) => {
  const priorityDistribution = {
    high: tasks.filter(t => t.priority === 'high').length,
    medium: tasks.filter(t => t.priority === 'medium').length,
    low: tasks.filter(t => t.priority === 'low').length,
  };

  const productivityScore = Math.round((stats.completed / (stats.total || 1)) * 100);

  return (
    <div className="space-y-12 animate-float px-2">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-6xl font-display font-black text-text-main tracking-tighter mb-2 italic">Magic Stats ✨</h2>
          <p className="text-pink-primary/60 font-black tracking-[0.4em] uppercase text-[10px] px-1">Your Glow Journey</p>
        </div>
        <div className="flex bg-white/40 backdrop-blur-xl p-4 rounded-[2.5rem] border border-white/60 shadow-xl gap-3 -rotate-2">
          <div className="w-14 h-14 bg-pink-500/20 rounded-[1.5rem] flex items-center justify-center text-pink-primary font-black text-2xl animate-pulse">#1</div>
          <div className="w-14 h-14 bg-purple-500/20 rounded-[1.5rem] flex items-center justify-center text-purple-primary font-black text-2xl">M</div>
          <div className="w-14 h-14 bg-indigo-500/20 rounded-[1.5rem] flex items-center justify-center text-indigo-primary font-black text-2xl animate-bounce">G</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Productivity Score */}
        <div className="glass-card flex flex-col items-center justify-center text-center py-16 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:rotate-90 transition-transform duration-[2000ms]">
            <Star size={200} fill="currentColor" className="text-pink-primary" />
          </div>
          <div className="p-6 bg-pink-500/10 rounded-[2.5rem] mb-8 shadow-inner shadow-pink-500/10">
            <Zap size={48} className="text-pink-primary" fill="currentColor" fillOpacity={0.2} />
          </div>
          <h3 className="text-8xl font-display font-black text-pink-primary tracking-tighter mb-2 italic">{productivityScore}%</h3>
          <p className="font-black text-[10px] text-text-main/40 uppercase tracking-[0.5em]">Cosmic Energy</p>
          <div className="mt-10 px-8 py-2 bg-white/60 rounded-full text-[10px] font-black text-pink-primary uppercase tracking-widest shadow-sm">High Vibe Status</div>
        </div>

        {/* Priority Breakdown */}
        <div className="glass-card md:col-span-2 relative">
          <div className="flex items-center gap-5 mb-12">
            <div className="p-5 bg-purple-500/10 rounded-[2rem] shadow-xl shadow-purple-500/10">
              <Sparkles size={32} className="text-purple-primary" />
            </div>
            <h3 className="text-3xl font-display font-black text-text-main tracking-tight italic">Glow Map</h3>
          </div>
          <div className="space-y-10 px-2">
            {[
              { label: 'Urgent ✨', count: priorityDistribution.high, color: 'bg-pink-primary', total: stats.total, glow: 'shadow-pink-500/40' },
              { label: 'Chillin\' 🪐', count: priorityDistribution.medium, color: 'bg-purple-primary', total: stats.total, glow: 'shadow-purple-500/40' },
              { label: 'Later ☄️', count: priorityDistribution.low, color: 'bg-indigo-primary', total: stats.total, glow: 'shadow-indigo-500/40' },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-black text-text-main uppercase tracking-widest">{item.label}</span>
                  <span className="text-sm font-black bg-white/60 px-4 py-1 rounded-full shadow-sm">{item.count} glows</span>
                </div>
                <div className="h-6 w-full bg-white/40 rounded-full border-[3px] border-white/60 shadow-inner overflow-hidden p-1">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.count / (stats.total || 1)) * 100}%` }}
                    transition={{ type: "spring", stiffness: 80, damping: 20 }}
                    className={`h-full ${item.color} rounded-full shadow-[0_0_15px_rgba(0,0,0,0.1)] relative`}
                  >
                    <div className="absolute inset-0 bg-white/20 animate-pulse" />
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-card bg-gradient-to-br from-pink-primary/80 to-purple-primary text-white border-none shadow-[0_30px_60px_rgba(236,72,153,0.3)] flex flex-col md:flex-row items-center gap-12 p-16 rotate-1 relative overflow-hidden group">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/20 rounded-full blur-[100px] animate-pulse" />
        <div className="flex-1 z-10 text-center md:text-left">
          <h3 className="text-5xl font-display font-black mb-6 tracking-tighter leading-none italic">Dream It, Glow It! ✨</h3>
          <p className="text-white/90 font-bold max-w-lg leading-relaxed text-xl">"Kavya, you've completed {stats.completed} starry glows this week. Your cosmic momentum is literally out of this world!"</p>
        </div>
        <div className="z-10 relative">
          <div className="h-32 w-32 bg-white/20 backdrop-blur-3xl rounded-[3rem] flex items-center justify-center group-hover:scale-125 group-hover:rotate-12 transition-all duration-700 shadow-2xl border-[3px] border-white/40">
            <Heart size={56} fill="white" className="text-white animate-pulse" />
          </div>
          <div className="absolute -top-4 -right-4 bg-pink-primary p-3 rounded-full shadow-lg pulse-pink">
            <Sparkles size={24} className="text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
