// src/api/reportApi.ts
import api from './axiosConfig';
import type { IEmotionSummary } from '../types';

export type Period = 'weekly' | 'monthly';

export const getEmotionSummary = async (period: Period): Promise<IEmotionSummary[]> => {
  const response = await api.get<IEmotionSummary[]>('/reports/emotion-summary', {
    params: { period },
  });
  return response.data;
};