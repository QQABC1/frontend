// src/features/task/TaskCard.tsx
import type { ITask } from '../../types';
import './TaskCard.css';

interface Props {
  task: ITask;
  onComplete: () => void;
  isLoading: boolean;
}

const TaskCard: React.FC<Props> = ({ task, onComplete, isLoading }) => {
  return (
    <div className="task-card">
      <h3 className="task-title">今日挑战</h3>
      <p className="task-description">{task.title}</p>
      <button 
        className="complete-button" 
        onClick={onComplete}
        disabled={isLoading}
      >
        {isLoading ? '...' : '我做完啦！'}
      </button>
    </div>
  );
};

export default TaskCard;