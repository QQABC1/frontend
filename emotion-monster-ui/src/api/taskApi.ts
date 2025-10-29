import api from './axiosConfig';
import type { ITask } from '../types';
import type { EmotionType } from '../types';

export const getTaskSuggestion = async (emotionType: EmotionType): Promise<ITask> => {
  const response = await api.get<ITask>('/tasks/suggestion', {
    params: { emotionType },
  });
  return response.data;
};