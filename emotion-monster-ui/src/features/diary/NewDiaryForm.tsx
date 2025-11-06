// src/features/diary/NewDiaryForm.tsx
import { useState } from 'react';
import type { EmotionType } from '../../types';
import { FaSmile, FaSadTear, FaAngry, FaFlushed } from 'react-icons/fa';
import './NewDiaryForm.css';

interface NewDiaryFormProps {
  onSubmit: (data: { content: string; emotionType: EmotionType }) => void;
  isSubmitting: boolean;
}

const NewDiaryForm = ({ onSubmit, isSubmitting }: NewDiaryFormProps) => {
  const [content, setContent] = useState('');
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionType | null>(null);

  // 情绪选项配置
  const emotionOptions = [
    { type: 'HAPPY' as EmotionType, icon: <FaSmile />, label: '开心', color: '#FFD700' },
    { type: 'SAD' as EmotionType, icon: <FaSadTear />, label: '难过', color: '#4A90E2' },
    { type: 'ANGRY' as EmotionType, icon: <FaAngry />, label: '愤怒', color: '#E74C3C' },
    { type: 'ANXIOUS' as EmotionType, icon: <FaFlushed />, label: '焦虑', color: '#9B59B6' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim() && selectedEmotion) {
      onSubmit({ content: content.trim(), emotionType: selectedEmotion });
      // 重置表单
      setContent('');
      setSelectedEmotion(null);
    }
  };

  const isFormValid = content.trim().length > 0 && selectedEmotion !== null;

  return (
    <form className="new-diary-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="content">今天发生了什么？</label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="记录下你的心情和想法..."
          rows={4}
          disabled={isSubmitting}
        />
      </div>

      <div className="form-group">
        <label>选择你的心情</label>
        <div className="emotion-buttons">
          {emotionOptions.map((emotion) => (
            <button
              key={emotion.type}
              type="button"
              className={`emotion-button ${selectedEmotion === emotion.type ? 'selected' : ''}`}
              onClick={() => setSelectedEmotion(emotion.type)}
              disabled={isSubmitting}
              style={{
                '--emotion-color': emotion.color,
              } as React.CSSProperties}
            >
              <span className="emotion-icon">{emotion.icon}</span>
              <span className="emotion-label">{emotion.label}</span>
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="submit-button"
        disabled={!isFormValid || isSubmitting}
      >
        {isSubmitting ? '保存中...' : '保存日记'}
      </button>
    </form>
  );
};

export default NewDiaryForm;