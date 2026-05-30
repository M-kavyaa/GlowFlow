import { Search, SlidersHorizontal } from 'lucide-react';

const Filters = ({ searchQuery, setSearchQuery, filter, setFilter, priorityFilter, setPriorityFilter }) => {
  const statusFilters = [
    { id: 'all', label: 'Universe' },
    { id: 'active', label: 'Glowin\'' },
    { id: 'completed', label: 'Starry' },
  ];

  return (
    <div className="flex flex-col md:flex-row gap-6 items-stretch md:items-center justify-between mb-10 px-2">
      <div className="relative flex-1 max-w-lg group">
        <div className="absolute left-6 top-1/2 -translate-y-1/2 text-pink-primary/60 group-focus-within:text-pink-primary transition-colors">
          <Search size={20} strokeWidth={3} />
        </div>
        <input 
          type="text"
          placeholder="Look for a glow..."
          className="w-full backdrop-blur-xl bg-white/40 border-2 border-white/50 focus:border-pink-primary/20 rounded-3xl pl-16 pr-8 py-5 focus:outline-none transition-all text-lg font-bold text-text-main placeholder:text-text-main/30 shadow-sm"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4 bg-white/20 backdrop-blur-md p-2.5 rounded-[1.8rem] border border-white/50">
        <div className="flex gap-2">
          {statusFilters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-6 py-2.5 rounded-2xl text-xs font-black uppercase tracking-[0.15em] transition-all cursor-pointer ${
                filter === f.id 
                ? 'bg-white/80 text-pink-primary shadow-sm scale-105' 
                : 'text-text-main/50 hover:text-text-main hover:bg-white/40'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="h-8 w-px bg-white/50 mx-1 hidden sm:block"></div>

        <div className="relative">
          <select
            className="bg-white/40 border-2 border-white/50 rounded-2xl px-6 py-2.5 text-xs font-black uppercase tracking-widest focus:outline-none text-text-main hover:text-pink-primary cursor-pointer appearance-none min-w-[170px] pr-10"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="all">Everywhere</option>
            <option value="high">Urgent ✨</option>
            <option value="medium">Chillin' 🪐</option>
            <option value="low">Later ☄️</option>
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-pink-primary/40">
            <SlidersHorizontal size={14} strokeWidth={3} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filters;
