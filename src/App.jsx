import { useState, useMemo, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TaskCard from './components/TaskCard';
import TaskModal from './components/TaskModal';
import StatsGrid from './components/StatsGrid';
import Filters from './components/Filters';
import Analytics from './components/Analytics';
import EmptyState from './components/EmptyState';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Bell, Settings, Coffee, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const [tasks, setTasks] = useLocalStorage('taskflow-tasks', []);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  // Sync tabs with filter
  useEffect(() => {
    if (activeTab === 'completed') setFilter('completed');
    else if (activeTab === 'all') setFilter('all');
    else if (activeTab === 'dashboard') setFilter('all');
  }, [activeTab]);

  // Task Actions
  const addTask = (taskData) => {
    const newTask = {
      ...taskData,
      id: Date.now().toString(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks([newTask, ...tasks]);
  };

  const updateTask = (taskData) => {
    setTasks(tasks.map(t => t.id === taskToEdit.id ? { ...t, ...taskData } : t));
    setTaskToEdit(null);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleEdit = (task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  // Memoized Calculations
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    const rate = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, pending, rate };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = filter === 'all' 
        ? true 
        : filter === 'completed' ? task.completed : !task.completed;
      const matchesPriority = priorityFilter === 'all' ? true : task.priority === priorityFilter;
      
      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tasks, searchQuery, filter, priorityFilter]);

  return (
    <div className="min-h-screen lg:pl-72 transition-all selection:bg-pink-300/30 overflow-x-hidden">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenModal={() => { setTaskToEdit(null); setIsModalOpen(true); }} 
      />

      {/* Main Content */}
      <main className="p-8 md:p-12 max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-12 mb-16 px-4">
          <div className="relative group animate-float">
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-pink-primary/20 rounded-full blur-[60px] animate-pulse" />
            <h1 className="text-6xl font-display font-black tracking-tighter mb-2 relative z-10 italic">
              Hello Kavya! <span className="text-pink-primary opacity-80 animate-pulse">✨</span>
            </h1>
            <div className="flex items-center gap-2 text-purple-primary font-black uppercase tracking-[0.3em] text-xs px-2 px-1">
              <Sparkles size={14} className="text-pink-primary" /> it's literally your glow era.
            </div>
          </div>
          
          <div className="flex items-center gap-4 bg-white/30 backdrop-blur-3xl p-3 rounded-[2.5rem] border border-white/60 shadow-[0_10px_30px_rgba(0,0,0,0.03)]">
            <button className="p-4 hover:bg-white/60 rounded-[1.5rem] transition-all relative text-text-main/40 hover:text-pink-primary group">
              <Bell size={26} />
              <span className="absolute top-4 right-4 w-3 h-3 bg-pink-primary rounded-full border-4 border-white shadow-xl pulse-pink"></span>
            </button>
            <button className="p-4 hover:bg-white/60 rounded-[1.5rem] transition-all text-text-main/40 hover:text-pink-primary">
              <Settings size={26} />
            </button>
          </div>
        </header>

        {activeTab === 'analytics' ? (
          <Analytics tasks={tasks} stats={stats} />
        ) : (
          <div className="space-y-16 animate-in fade-in duration-1000">
            <StatsGrid stats={stats} />
            
            <div className="backdrop-blur-3xl bg-white/20 p-10 rounded-[4rem] border-4 border-white/40 shadow-2xl relative">
              <div className="absolute -top-6 -left-6 bg-pink-primary/10 p-4 rounded-full blur-2xl animate-pulse" />
              
              <Filters 
                searchQuery={searchQuery} 
                setSearchQuery={setSearchQuery}
                filter={filter}
                setFilter={setFilter}
                priorityFilter={priorityFilter}
                setPriorityFilter={setPriorityFilter}
              />

              {/* Task Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
                <AnimatePresence mode='popLayout'>
                  {filteredTasks.map((task) => (
                    <motion.div
                      key={task.id}
                      layout
                      initial={{ opacity: 0, scale: 0.8, rotateX: 20 }}
                      animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: -50 }}
                      transition={{ 
                        type: "spring",
                        stiffness: 150,
                        damping: 15
                      }}
                    >
                      <TaskCard 
                        task={task} 
                        onToggle={toggleTask} 
                        onDelete={deleteTask}
                        onEdit={handleEdit}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {filteredTasks.length === 0 && (
                <EmptyState 
                  onOpenModal={() => setIsModalOpen(true)} 
                  isFilterActive={searchQuery || filter !== 'all' || priorityFilter !== 'all'} 
                />
              )}
            </div>
          </div>
        )}
      </main>

      <TaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={taskToEdit ? updateTask : addTask}
        taskToEdit={taskToEdit}
      />
    </div>
  );
}

export default App;
