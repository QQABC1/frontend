// src/pages/HomePage.tsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBook } from 'react-icons/fa';
import { DndContext } from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import type { IMonster, ITask } from '../types';
import type { EmotionType } from '../types';
import * as monsterApi from '../api/monsterApi';
import * as taskApi from '../api/taskApi';

import EmotionSelector from '../features/monster/EmotionSelector';
import MonsterDisplay from '../features/monster/MonsterDisplay';
import TaskCard from '../features/task/TaskCard';
import Loader from '../components/Loader';
import EnergyOrb from '../components/EnergyOrb';
import EvolutionAnimation from '../features/monster/EvolutionAnimation';

const HomePage = () => {
  const [monster, setMonster] = useState<IMonster | null>(null);
  const [task, setTask] = useState<ITask | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFeeding, setIsFeeding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isEnergyOrbVisible, setIsEnergyOrbVisible] = useState(false);
  const [taskCompleted, setTaskCompleted] = useState(false);
  const [isEvolutionAnimationVisible, setIsEvolutionAnimationVisible] = useState(false);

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

  // 4. 处理任务确认 -> 显示能量球
  const handleTaskConfirmed = () => {
    setTaskCompleted(true);
    setIsEnergyOrbVisible(true);
  };

  // 5. 处理拖拽结束事件
  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (active.id === 'energy-orb' && over?.id === 'monster-drop-zone') {
      // 拖拽成功，开始喂养怪兽
      if (!monster) return;
      
      setIsFeeding(true);
      setError(null);
      
      try {
        const feedResponse = await monsterApi.feedMonster(monster.emotionType);
        
        // 检查是否触发进化
        if (feedResponse.evolutionTriggered) {
          // 显示进化动画
          setIsEvolutionAnimationVisible(true);
        } else {
          // 没有进化，直接更新怪兽状态
          setMonster(feedResponse.monster);
        }
        
        // 成功后隐藏能量球并重置任务状态
        setIsEnergyOrbVisible(false);
        setTaskCompleted(false);
      } catch (error) {
        console.error('喂养怪兽失败:', error);
        setError('喂养怪兽失败，请检查网络连接或稍后重试');
        // 失败时也隐藏能量球
        setIsEnergyOrbVisible(false);
        setTaskCompleted(false);
      } finally {
        setIsFeeding(false);
      }
    } else {
      // 拖拽失败，隐藏能量球
      setIsEnergyOrbVisible(false);
      setTaskCompleted(false);
    }
  };

  // 6. 处理进化动画完成
  const handleEvolutionAnimationComplete = () => {
    setIsEvolutionAnimationVisible(false);
    // 重新获取最新的怪兽数据
    const fetchUpdatedMonster = async () => {
      try {
        const activeMonster = await monsterApi.getActiveMonster();
        setMonster(activeMonster);
      } catch (error) {
        console.error('获取更新后的怪兽失败:', error);
        setError('获取怪兽信息失败，请刷新页面重试');
      }
    };
    fetchUpdatedMonster();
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
          <DndContext onDragEnd={handleDragEnd}>
            <MonsterDisplay monster={monster} />
            {task && !taskCompleted && (
              <TaskCard 
                task={task} 
                onComplete={handleTaskConfirmed} 
                isLoading={isFeeding} 
              />
            )}
            {isEnergyOrbVisible && <EnergyOrb emotionType={monster.emotionType} />}
          </DndContext>
          {isEvolutionAnimationVisible && (
            <EvolutionAnimation onAnimationComplete={handleEvolutionAnimationComplete} />
          )}
        </>
      );
    }

    return <EmotionSelector onSelect={handleSelectEmotion} />;
  };

  return (
    <main style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
      <header style={{ padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* 占位符，保持标题居中 */}
        <div style={{ width: '24px' }}></div>
        <span style={{ fontFamily: 'var(--font-title)', fontSize: '22px', color: 'var(--primary-color)' }}>
          情绪小怪兽
        </span>
        <Link to="/timeline" style={{ fontSize: '20px', color: '#555' }}>
          <FaBook />
        </Link>
      </header>
      {renderContent()}
    </main>
  );
};

export default HomePage;