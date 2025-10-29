// src/features/monster/MonsterDisplay.tsx
import type { IMonster } from '../../types';
import './MonsterDisplay.css';

// 动态导入图片，这是 Vite 的推荐方式
const monsterImages: Record<string, string> = {
  ANXIOUS: new URL('../../assets/monster-anxious.png', import.meta.url).href,
  SAD: new URL('../../assets/monster-sad.png', import.meta.url).href,
  HAPPY: new URL('../../assets/monster-happy.png', import.meta.url).href,
  ANGRY: new URL('../../assets/monster-angry.png', import.meta.url).href,
};

interface Props {
  monster: IMonster;
}

const MonsterDisplay: React.FC<Props> = ({ monster }) => {
  return (
    <div className="monster-display">
      <img 
        src={monsterImages[monster.emotionType]} 
        alt={`${monster.emotionType} monster`}
        className="monster-image"
      />
      <div className="growth-bar-container">
        <span>成长值</span>
        <progress 
          className="growth-bar" 
          value={monster.growthPoints} 
          max="100"
        ></progress>
        <span>{monster.growthPoints} / 100</span>
      </div>
    </div>
  );
};

export default MonsterDisplay;