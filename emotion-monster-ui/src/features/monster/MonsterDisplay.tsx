// src/features/monster/MonsterDisplay.tsx
import { useDroppable } from '@dnd-kit/core';
import type { IMonster } from '../../types';
import './MonsterDisplay.css';

// 扩展图片导入逻辑
const getMonsterImageUrl = (emotionType: string, stage: number) => {
  const imageName = `monster-${emotionType.toLowerCase()}-${stage}.png`;
  return new URL(`../../assets/${imageName}`, import.meta.url).href;
};

interface Props {
  monster: IMonster;
}

const MonsterDisplay: React.FC<Props> = ({ monster }) => {
  const { isOver, setNodeRef } = useDroppable({
    id: 'monster-drop-zone',
  });

  // 进度条预热效果的 CSS 类
  const isAlmostEvolved = monster.stage === 1 && monster.growthPoints >= 90;

  return (
    <div 
      ref={setNodeRef}
      className={`monster-display ${isOver ? 'monster-display--drop-hover' : ''}`}
    >
      <img 
        src={getMonsterImageUrl(monster.emotionType, monster.stage)} 
        alt={`${monster.emotionType} monster stage ${monster.stage}`}
        className="monster-image"
      />
      <div className="growth-bar-container">
        <span>成长值</span>
        {/* 添加一个 'pre-evolve' 类用于实现预热动画 */}
        <progress 
          className={`growth-bar ${isAlmostEvolved ? 'pre-evolve' : ''}`}
          value={monster.growthPoints} 
          max="100"
        ></progress>
        <span>{monster.growthPoints} / 100</span>
      </div>
      {isOver && (
        <div className="drop-indicator">
          <span>松开鼠标喂养小怪兽！</span>
        </div>
      )}
    </div>
  );
};

export default MonsterDisplay;