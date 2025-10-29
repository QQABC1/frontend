// src/pages/HomePage.tsx
import { useState, useEffect } from 'react';
import type { IMonster, ITask } from '../types';
import type { EmotionType } from '../types';
import * as monsterApi from '../api/monsterApi';
import * as taskApi from '../api/taskApi';

import EmotionSelector from '../features/monster/EmotionSelector';
import MonsterDisplay from '../features/monster/MonsterDisplay';
import TaskCard from '../features/task/TaskCard';
import Loader from '../components/Loader';

const HomePage = () => {
  const [monster, setMonster] = useState<IMonster | null>(null);
  const [task, setTask] = useState<ITask | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFeeding, setIsFeeding] = useState(false);

  // 1. 页面加载时，获取活跃怪兽
  useEffect(() => {
    const fetchInitialData = async () => {
      setIsLoading(true);
      const activeMonster = await monsterApi.getActiveMonster();
      setMonster(activeMonster);
      setIsLoading(false);
    };
    fetchInitialData();
  }, []);

  // 2. 当怪兽存在时，获取对应的任务
  useEffect(() => {
    if (monster) {
      const fetchTask = async () => {
        const suggestedTask = await taskApi.getTaskSuggestion(monster.emotionType);
        setTask(suggestedTask);
      };
      fetchTask();
    }
  }, [monster]); // 这个 effect 依赖于 monster 状态

  // 3. 处理情绪选择 -> 创建怪兽
  const handleSelectEmotion = async (emotion: EmotionType) => {
    setIsLoading(true);
    const newMonster = await monsterApi.createMonster(emotion);
    setMonster(newMonster);
    setIsLoading(false);
  };

  // 4. 处理任务完成 -> 喂养怪兽
  const handleCompleteTask = async () => {
    if (!monster) return;
    setIsFeeding(true);
    const updatedMonster = await monsterApi.feedMonster(monster.emotionType);
    setMonster(updatedMonster);
    setIsFeeding(false);
  };

  // 根据不同状态渲染不同 UI
  const renderContent = () => {
    if (isLoading) {
      return <Loader />;
    }

    if (monster) {
      return (
        <>
          <MonsterDisplay monster={monster} />
          {task && <TaskCard task={task} onComplete={handleCompleteTask} isLoading={isFeeding} />}
        </>
      );
    }

    return <EmotionSelector onSelect={handleSelectEmotion} />;
  };

  return (
    <main style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
      {/* 可以加一个炫酷的顶部导航栏 */}
      <header style={{ padding: '15px 20px', fontFamily: 'var(--font-title)', fontSize: '22px', textAlign: 'center', color: 'var(--primary-color)' }}>
        情绪小怪兽
      </header>
      {renderContent()}
    </main>
  );
};

export default HomePage;