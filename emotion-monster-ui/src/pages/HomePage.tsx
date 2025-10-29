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
  const [error, setError] = useState<string | null>(null);

  // 1. 页面加载时，获取活跃怪兽
  useEffect(() => {
    const fetchInitialData = async () => {
      setIsLoading(true);
      setError(null); // 清除之前的错误
      try {
        const activeMonster = await monsterApi.getActiveMonster();
        setMonster(activeMonster);
      } catch (error) {
        console.error('获取活跃怪兽失败:', error);
        setError('获取怪兽信息失败，请检查网络连接或稍后重试');
      } finally {
        setIsLoading(false);
      }
    };
    fetchInitialData();
  }, []);

  // 2. 当怪兽存在时，获取对应的任务
  useEffect(() => {
    if (monster) {
      const fetchTask = async () => {
        try {
          const suggestedTask = await taskApi.getTaskSuggestion(monster.emotionType);
          setTask(suggestedTask);
        } catch (error) {
          console.error('获取任务建议失败:', error);
          // 任务获取失败不设置全局错误，因为这不是关键功能
          setTask(null);
        }
      };
      fetchTask();
    }
  }, [monster]); // 这个 effect 依赖于 monster 状态

  // 3. 处理情绪选择 -> 创建怪兽
  const handleSelectEmotion = async (emotion: EmotionType) => {
    setIsLoading(true);
    setError(null); // 清除之前的错误
    try {
      const newMonster = await monsterApi.createMonster(emotion);
      setMonster(newMonster);
    } catch (error) {
      console.error('创建怪兽失败:', error);
      setError('创建怪兽失败，请检查网络连接或稍后重试');
    } finally {
      setIsLoading(false);
    }
  };

  // 4. 处理任务完成 -> 喂养怪兽
  const handleCompleteTask = async () => {
    if (!monster) return;
    setIsFeeding(true);
    setError(null); // 清除之前的错误
    try {
      const updatedMonster = await monsterApi.feedMonster(monster.emotionType);
      setMonster(updatedMonster);
    } catch (error) {
      console.error('喂养怪兽失败:', error);
      setError('喂养怪兽失败，请检查网络连接或稍后重试');
    } finally {
      setIsFeeding(false);
    }
  };

  // 根据不同状态渲染不同 UI
  const renderContent = () => {
    if (isLoading) {
      return <Loader />;
    }

    // 显示错误信息
    if (error) {
      return (
        <div style={{ 
          padding: '20px', 
          textAlign: 'center', 
          color: '#e74c3c',
          backgroundColor: '#fdf2f2',
          border: '1px solid #fecaca',
          borderRadius: '8px',
          margin: '20px'
        }}>
          <h3 style={{ marginBottom: '10px', color: '#dc2626' }}>出现错误</h3>
          <p style={{ marginBottom: '15px' }}>{error}</p>
          <button 
            onClick={() => {
              setError(null);
              // 重新加载页面数据
              window.location.reload();
            }}
            style={{
              padding: '8px 16px',
              backgroundColor: '#dc2626',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            重试
          </button>
        </div>
      );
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