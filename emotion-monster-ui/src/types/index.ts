

// 使用 'export' 关键字，让这个类型可以被其他文件导入
export type EmotionType = 'ANXIOUS' | 'SAD' | 'HAPPY' | 'ANGRY';

export interface IMonster {
  id: number;
  emotionType: EmotionType;
  growthPoints: number;
  stage: number; // 新增 stage 字段
}

export interface ITask {
  title: string;
  description: string;
  rewardPoints: number;
}

// 新增一个类型，用于定义喂养接口的返回值
export interface IFeedResponse {
  monster: IMonster;
  evolutionTriggered: boolean;
}