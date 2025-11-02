// src/api/monsterApi.ts
import axios from 'axios';
import api from './axiosConfig';
import type { IMonster, IFeedResponse } from '../types';
import type { EmotionType } from '../types';

export const getActiveMonster = async (): Promise<IMonster | null> => {
  try {
    const response = await api.get<IMonster>('/monsters/active');
    return response.data;
  } catch (error) {
    // 假设 404 就是没有怪兽，返回 null
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    throw error; // 其他错误则抛出
  }
};

export const createMonster = async (emotionType: EmotionType): Promise<IMonster> => {
  const response = await api.post<IMonster>('/monsters', { emotionType });
  return response.data;
};

export const feedMonster = async (emotionType: EmotionType): Promise<IFeedResponse> => {
  const response = await api.post<IFeedResponse>('/monsters/feed', { emotionType });
  return response.data;
};