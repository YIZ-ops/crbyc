export type PredictionClass = 
  | '大幅下降' 
  | '适度下降' 
  | '稳定' 
  | '适度增加' 
  | '大幅增加';

export interface StatePrediction {
  id: string;
  stateName: string;
  abbreviation: string;
  prediction: PredictionClass;
  description: string; // 后端返回的预测描述
  activeCases: number;
}

// 1. 公共卫生政策数据
export interface PolicyData {
  id: string;
  region: string;
  date: string;
  policyText: string; // e.g., 学校与公共活动限令
  intensityChange: string; // e.g., 强制关闭 -> 建议关闭
}

// 2. 基因组监测数据
export interface GenomicData {
  id: string;
  variantName: string; // e.g., BQ.1
  reportDate: string;
  reportSource: string; // 权威组织或CDC
  transmissionAdvantage: string; // e.g., 比 BA.5 高 40%
}

// 3. 空间数据
export interface SpatialData {
  id: string;
  state: string;
  elderlyPopulationRatio: number; // 老年人口比例
  medicalSystemScore: number; // 医疗系统评分
  electionResult2020: 'Democrat' | 'Republican'; // 2020大选结果
  rankingDescription: string; // e.g., 加州老年人口比例全美前五
}

// 4. 周度流行病学时序数据
export interface EpidemicData {
  id: string;
  week: string; // e.g., 2023-W42
  region: string;
  hospitalizationRate: number; // 每万居民
  reportedCases: number;
  vaccinationRate: number;
  trendDescription: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}

export enum PredictionModel {
  FLASH = 'gemini-2.5-flash',
  PRO = 'gemini-2.5-pro'
}
