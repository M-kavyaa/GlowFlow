import { useState, useEffect } from 'react';
import { X, Sparkles, Calendar, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TaskModal = ({ isOpen, onClose, onSave, taskToEdit }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    if (taskToEdit) {
      setFormData({
        title: taskToEdit.title,
        description: taskToEdit.description,
        priority: taskToEdit.priority,
        dueDate: taskToEdit.dueDate,
      });
    } else {
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        dueDate: new Date().toISOString().split('T')[0],
      });
    }
  }, [taskToEdit, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;
    onSave(formData);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 lg:p-10">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-purple-900/10 backdrop-blur-md"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 50, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50, rotate: 2 }}
            className="backdrop-blur-[80px] bg-white/40 border-[3px] border-white/60 w-full max-w-xl rounded-[3.5rem] overflow-hidden shadow-[0_50px_100px_rgba(236,72,153,0.3)] relative z-10"
          >
            <div className="flex items-center justify-between p-10 pb-4">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-pink-primary rounded-[1.8rem] shadow-xl shadow-pink-500/30">
                  <Sparkles size={24} className="text-white" fill="white" />
                </div>
                <h2 className="text-4xl font-display font-black text-text-main tracking-tighter italic">
                  {taskToEdit ? 'Fix Glow' : 'New Glow'}
                </h2>
              </div>
              <button onClick={onClose} className="p-3 hover:bg-white/40 rounded-full transition-all text-pink-primary/60 hover:text-pink-primary">
                <X size={32} strokeWidth={3} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-12 pt-4 space-y-8">
              <div className="space-y-2 px-2">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-pink-primary/60 ml-2">Manifesting...</label>
                <input
                  autoFocus
                  type="text"
                  required
                  className="w-full bg-white/40 border-2 border-white/60 focus:border-pink-primary/30 rounded-[2rem] px-8 py-5 focus:outline-none transition-all text-2xl font-bold text-text-main placeholder:text-text-main/20 shadow-inner"
                  placeholder="What's the goal?"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              <div className="space-y-2 px-2">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-pink-primary/60 ml-2">Context</label>
                <textarea
                  className="w-full bg-white/40 border-2 border-white/60 focus:border-pink-primary/30 rounded-[2rem] px-8 py-5 focus:outline-none transition-all text-lg font-medium text-text-main h-32 resize-none placeholder:text-text-main/20 shadow-inner"
                  placeholder="Dream bigger..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-8 px-2">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-pink-primary/60 ml-2">Priority</label>
                  <select
                    className="w-full bg-white/40 border-2 border-white/60 rounded-[1.5rem] px-6 py-4 focus:outline-none transition-all text-md font-bold text-text-main cursor-pointer appearance-none shadow-inner"
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  >
                    <option value="high">Urgent ✨</option>
                    <option value="medium">Chillin' 🪐</option>
                    <option value="low">Later ☄️</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-pink-primary/60 ml-2">Timeline</label>
                  <input
                    type="date"
                    className="w-full bg-white/40 border-2 border-white/60 rounded-[1.5rem] px-6 py-4 focus:outline-none transition-all text-md font-bold text-text-main cursor-pointer shadow-inner"
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="pt-8">
                <button
                  type="submit"
                  className="glass-btn w-full py-7 text-2xl shadow-[0_25px_50px_rgba(236,72,153,0.4)] flex items-center justify-center gap-4"
                >
                  <Zap size={28} fill="white" />
                  {taskToEdit ? 'Save Glow' : 'Manifest It'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default TaskModal;
