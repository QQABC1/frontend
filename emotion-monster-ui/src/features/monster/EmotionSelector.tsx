// src/features/monster/EmotionSelector.tsx
import type { EmotionType } from '../../types';
import './EmotionSelector.css';

interface Props {
  onSelect: (emotion: EmotionType) => void;
}

const emotions: { type: EmotionType, label: string, color: string }[] = [
  { type: 'ANXIOUS', label: '有点焦虑', color: '#7FDBCA' },
  { type: 'SAD', label: '有些悲伤', color: '#DDA0DD' },
  { type: 'ANGRY', label: '非常生气', color: '#FFB3BA' },
  { type: 'HAPPY', label: '超级开心', color: '#FFD700' },
];

const EmotionSelector: React.FC<Props> = ({ onSelect }) => {
  return (
    <div className="emotion-selector">
      <h2>你好呀，现在感觉怎么样？</h2>
      <div className="emotion-grid">
        {emotions.map((emotion) => (
          <button 
            key={emotion.type} 
            className="emotion-button" 
            style={{ '--btn-color': emotion.color } as React.CSSProperties}
            onClick={() => onSelect(emotion.type)}
          >
            {emotion.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default EmotionSelector;