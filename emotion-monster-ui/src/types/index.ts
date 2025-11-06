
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

// 新增日记条目的类型
export interface IDiaryEntry {
  id: number;
  emotionType: EmotionType;
  content: string;
  createdAt: string; // 后端 Timestamp 会序列化为字符串
}

// 新增一个通用的分页响应类型，以匹配 Spring Data JPA 的 Page<T>
export interface IPage<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  number: number; // 当前页码
  size: number; // 每页大小
  last: boolean; // 是否为最后一页
}

// 定义事件类型
export type EventType = 'MONSTER_CREATED' | 'TASK_COMPLETED' | 'DIARY_WRITTEN';

// 定义情感事件对象的类型 (替代 IDiaryEntry)
export interface IEmotionEvent {
  id: number;
  eventType: EventType;
  emotionType: EmotionType;
  details: string | null;
  createdAt: string;
}

// 定义情绪报告数据的类型
export interface IEmotionSummary {
  emotion: EmotionType;
  count: number;
}