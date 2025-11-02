// src/features/monster/EvolutionAnimation.tsx
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import './EvolutionAnimation.css';

interface Props {
  onAnimationComplete: () => void;
}

const EvolutionAnimation: React.FC<Props> = ({ onAnimationComplete }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 500),   // 阶段1: 蓄力
      setTimeout(() => setStep(2), 2500),  // 阶段2: 蜕变
      setTimeout(() => setStep(3), 4000),  // 阶段3: 揭示
      setTimeout(() => onAnimationComplete(), 6000), // 阶段4: 完成并通知父组件
    ];
    return () => timers.forEach(clearTimeout); // 组件卸载时清除所有计时器
  }, [onAnimationComplete]);

  return (
    <div className="evolution-overlay">
      <AnimatePresence>
        {/* 阶段1: 蓄力光环 */}
        {step >= 1 && (
          <motion.div
            className="aura"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 1 }}
            transition={{ duration: 1, ease: "circOut" }}
          />
        )}
        {/* 阶段2: 蜕变光球 */}
        {step === 2 && (
          <motion.div
            className="light-orb"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 30, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        )}
         {/* 阶段3: 进化成功文字 */}
        {step >= 3 && (
           <motion.h1
             className="evolution-text"
             initial={{ y: 50, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             transition={{ duration: 0.8, ease: "backOut" }}
           >
             进化成功！
           </motion.h1>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EvolutionAnimation;