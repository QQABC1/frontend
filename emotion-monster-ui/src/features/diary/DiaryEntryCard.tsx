// src/features/diary/DiaryEntryCard.tsx
import type { IDiaryEntry} from '../../types';


import { FaSmile, FaSadTear, FaAngry, FaFlushed } from 'react-icons/fa';
import './DiaryEntryCard.css';

interface DiaryEntryCardProps {
  entry: IDiaryEntry;
}

const DiaryEntryCard = ({ entry }: DiaryEntryCardProps) => {
  // 情绪到图标的映射
  const emotionIcons = {
    'HAPPY': <FaSmile />,
    'SAD': <FaSadTear />,
    'ANGRY': <FaAngry />,
    'ANXIOUS': <FaFlushed />,
  };

  // 情绪到颜色的映射
  const emotionColors = {
    'HAPPY': '#FFD700',
    'SAD': '#4A90E2',
    'ANGRY': '#E74C3C',
    'ANXIOUS': '#9B59B6',
  };

  // 情绪到中文名称的映射
  const emotionNames = {
    'HAPPY': '开心',
    'SAD': '难过',
    'ANGRY': '愤怒',
    'ANXIOUS': '焦虑',
  };

  // 格式化日期
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      return '今天';
    } else if (diffDays === 2) {
      return '昨天';
    } else if (diffDays <= 7) {
      return `${diffDays - 1}天前`;
    } else {
      return date.toLocaleDateString('zh-CN', {
        month: 'short',
        day: 'numeric',
      });
    }
  };

  return (
    <div 
      className="diary-entry-card" 
      style={{ borderLeftColor: emotionColors[entry.emotionType] }}
    >
      <div className="entry-header">
        <div className="emotion-info">
          <span 
            className="emotion-icon" 
            style={{ color: emotionColors[entry.emotionType] }}
          >
            {emotionIcons[entry.emotionType]}
          </span>
          <span className="emotion-name">{emotionNames[entry.emotionType]}</span>
        </div>
        <span className="entry-date">{formatDate(entry.createdAt)}</span>
      </div>
      <div className="entry-content">
        {entry.content}
      </div>
    </div>
  );
};

export default DiaryEntryCard;