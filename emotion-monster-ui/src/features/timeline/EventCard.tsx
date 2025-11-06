// src/features/timeline/EventCard.tsx (在 features 下新建 timeline 目录)
import type { IEmotionEvent, EmotionType } from '../../types';
import { FaHeart, FaTasks, FaBookOpen } from 'react-icons/fa';
import './EventCard.css';

// 图标和颜色映射
const eventMap: Record<string, { icon: React.ReactNode; color: string; title: string }> = {
  MONSTER_CREATED: { icon: <FaHeart />, color: '#FFB3BA', title: '新的开始' },
  TASK_COMPLETED: { icon: <FaTasks />, color: '#7FDBCA', title: '完成任务' },
  DIARY_WRITTEN: { icon: <FaBookOpen />, color: '#DDA0DD', title: '心情日记' },
};

const emotionTextMap: Record<EmotionType, string> = {
  HAPPY: '开心', SAD: '悲伤', ANGRY: '愤怒', ANXIOUS: '焦虑'
};

interface Props { event: IEmotionEvent; }

const EventCard: React.FC<Props> = ({ event }) => {
  const eventStyle = eventMap[event.eventType];
  const formattedDate = new Date(event.createdAt).toLocaleString('zh-CN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });

  const renderDetails = () => {
    switch (event.eventType) {
      case 'MONSTER_CREATED':
        return `你勇敢地接纳了「${emotionTextMap[event.emotionType]}」的情绪。`;
      case 'TASK_COMPLETED':
        return `你为「${emotionTextMap[event.emotionType]}」完成了一项挑战：${event.details}`;
      case 'DIARY_WRITTEN':
        return event.details;
      default:
        return event.details;
    }
  };

  return (
    <div className="event-card" style={{ '--event-color': eventStyle.color } as React.CSSProperties}>
      <div className="event-icon">{eventStyle.icon}</div>
      <div className="event-content">
        <div className="event-header">
          <span className="event-title">{eventStyle.title}</span>
          <span className="event-date">{formattedDate}</span>
        </div>
        <p className="event-details">{renderDetails()}</p>
      </div>
    </div>
  );
};

export default EventCard;