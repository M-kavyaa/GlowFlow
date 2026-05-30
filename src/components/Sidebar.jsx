import { Sparkles, Heart, Star, Layout, Plus, Menu, X, CloudMoon } from 'lucide-react';
import { useState } from 'react';

const Sidebar = ({ activeTab, setActiveTab, onOpenModal }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', icon: Layout, label: 'Space' },
    { id: 'all', icon: Sparkles, label: 'Glows' },
    { id: 'completed', icon: Heart, label: 'Starry' },
    { id: 'analytics', icon: Star, label: 'Magic' },
  ];

  const handleNavClick = (id) => {
    setActiveTab(id);
    setIsOpen(false);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-6 right-6 z-50 p-4 bg-white/60 backdrop-blur-xl border border-white/50 rounded-2xl text-pink-primary shadow-xl"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <aside className={`
        fixed left-0 top-0 h-screen w-72 nav-glass flex flex-col z-40 transition-all duration-700 ease-[cubic-bezier(0.16, 1, 0.3, 1)]
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-8 h-full flex flex-col">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 bg-gradient-to-tr from-pink-primary to-purple-primary rounded-2xl flex items-center justify-center shadow-lg shadow-pink-500/30 animate-pulse">
              <CloudMoon className="text-white w-7 h-7" />
            </div>
            <span className="font-display font-extrabold text-2xl tracking-tighter text-text-main">glowflow<span className="text-pink-primary italic">.</span></span>
          </div>

          <button 
            onClick={() => { onOpenModal(); setIsOpen(false); }}
            className="glass-btn w-full mb-10 shadow-lg shadow-pink-500/20 pulse-pink"
          >
            <Plus size={20} strokeWidth={3} />
            New Glow
          </button>

          <nav className="space-y-3 flex-1 overflow-y-auto no-scrollbar">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-3xl transition-all duration-500 ${
                  activeTab === item.id 
                  ? 'bg-white/60 text-pink-primary shadow-sm scale-105' 
                  : 'text-text-main/60 hover:bg-white/30 hover:text-text-main'
                }`}
              >
                <div className={`p-2 rounded-xl ${activeTab === item.id ? 'bg-pink-primary/10' : ''}`}>
                  <item.icon size={22} strokeWidth={activeTab === item.id ? 2.5 : 2} />
                </div>
                <span className="font-bold text-lg">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="mt-8 p-6 glass-card border-none bg-white/20">
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-white/80 shadow-md transition-transform group-hover:rotate-12">
                <img 
                  src="https://api.dicebear.com/9.x/avataaars/svg?seed=Ariel&top=straight02&mouth=smile" 
                  alt="Avatar" 
                  className="bg-purple-100 object-cover" 
                />
              </div>
              <div>
                <p className="font-display font-black text-text-main text-sm">hi Kavya✨</p>
                <p className="text-[10px] text-pink-primary font-black uppercase tracking-widest leading-none">Dreaming...</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-purple-900/10 backdrop-blur-sm z-30 lg:hidden"
        />
      )}
    </>
  );
};

export default Sidebar;
