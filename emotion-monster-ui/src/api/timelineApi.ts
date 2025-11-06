// src/api/timelineApi.ts
import api from './axiosConfig';
import type { IEmotionEvent, IPage } from '../types';

export const getTimelineEvents = async (page = 0, size = 15): Promise<IPage<IEmotionEvent>> => {
  const response = await api.get<IPage<IEmotionEvent>>('/timeline', {
    params: { page, size },
  });
  return response.data;
};