

// 使用 'export' 关键字，让这个类型可以被其他文件导入
export type EmotionType = 'ANXIOUS' | 'SAD' | 'HAPPY' | 'ANGRY';

export interface IMonster {
  id: number;
  emotionType: EmotionType;
  growthPoints: number;
}

export interface ITask {
  title: string;
  description: string;
  rewardPoints: number;
}