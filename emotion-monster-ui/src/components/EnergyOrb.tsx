// src/components/EnergyOrb.tsx
import { useDraggable } from '@dnd-kit/core';
import type { EmotionType } from '../types';
import './EnergyOrb.css';

interface Props {
  emotionType: EmotionType;
}

const EnergyOrb: React.FC<Props> = ({ emotionType }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: 'energy-orb',
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`energy-orb energy-orb--${emotionType.toLowerCase()} ${isDragging ? 'energy-orb--dragging' : ''}`}
    >
      <div className="energy-orb__core">
        <div className="energy-orb__pulse"></div>
        <div className="energy-orb__sparkle sparkle-1"></div>
        <div className="energy-orb__sparkle sparkle-2"></div>
        <div className="energy-orb__sparkle sparkle-3"></div>
        <div className="energy-orb__inner">✨</div>
      </div>
    </div>
  );
};

export default EnergyOrb;