import { Sparkles, Circle, CheckCircle2, Trash2, Edit2, CalendarDays } from 'lucide-react';
import { format } from 'date-fns';

const TaskCard = ({ task, onToggle, onDelete, onEdit }) => {
  const priorityStyles = {
    high: 'bg-red-400/20 text-red-600 border-red-200/50',
    medium: 'bg-purple-400/20 text-purple-600 border-purple-200/50',
    low: 'bg-indigo-400/20 text-indigo-600 border-indigo-200/50',
  };

  return (
    <div className={`glass-card hover:scale-[1.02] hover:-translate-y-1 group ${task.completed ? 'opacity-70 backdrop-grayscale-[0.5]' : 'animate-float'}`}>
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="flex-1 flex gap-3">
          <button 
            onClick={() => onToggle(task.id)}
            className="mt-1 transition-all active:scale-90"
          >
            {task.completed 
              ? <CheckCircle2 className="text-pink-primary" size={24} fill="white" fillOpacity={0.8} /> 
              : <Circle className="text-pink-primary/40 hover:text-pink-primary" size={24} strokeWidth={2.5} />
            }
          </button>
          <div className="flex-1">
            <h3 className={`font-display font-bold text-xl leading-snug transition-all mb-1 ${task.completed ? 'line-through text-text-main/40' : 'text-text-main'}`}>
              {task.title}
            </h3>
            <p className="text-text-main/60 text-sm font-medium leading-relaxed">
              {task.description}
            </p>
          </div>
        </div>
        
        <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => onEdit(task)}
            className="p-2.5 bg-white/40 hover:bg-white/60 rounded-xl text-text-main/60 hover:text-pink-primary transition-all"
          >
            <Edit2 size={16} />
          </button>
          <button 
            onClick={() => onDelete(task.id)}
            className="p-2.5 bg-white/40 hover:bg-white/60 rounded-xl text-text-main/60 hover:text-red-500 transition-all"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between pt-5 border-t border-white/40 mt-auto">
        <div className="flex items-center gap-4">
          <div className={`text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-xl border ${priorityStyles[task.priority]}`}>
            {task.priority}
          </div>
          <div className="flex items-center gap-1.5 text-text-main/50 text-xs font-bold">
            <CalendarDays size={14} className="text-purple-primary" />
            <span>{format(new Date(task.dueDate), 'MMM d')}</span>
          </div>
        </div>
        
        {!task.completed && (
          <div className="flex items-center gap-1.5 text-[10px] font-black text-pink-primary bg-pink-primary/10 px-3 py-1 rounded-xl shadow-[0_0_15px_rgba(236,72,153,0.1)]">
            <Sparkles size={12} fill="currentColor" fillOpacity={0.4} />
            <span>GLOWING</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
