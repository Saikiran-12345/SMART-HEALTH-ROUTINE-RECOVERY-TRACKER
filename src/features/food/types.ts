export interface FoodEntry {
  id: string;
  userId: string;
  date: string;
  timestamp: number;
  value: number;
  notes: string;
  tags: string[];
  status: 'pending' | 'completed' | 'skipped';
  metadata: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface FoodStats {
  total: number;
  average: number;
  min: number;
  max: number;
  trend: 'up' | 'down' | 'stable';
  completionRate: number;
  streak: number;
}

export interface FoodFilter {
  startDate?: string;
  endDate?: string;
  status?: string;
  search?: string;
}

export interface FoodHistoricalData0 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface FoodHistoricalData1 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface FoodHistoricalData2 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface FoodHistoricalData3 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface FoodHistoricalData4 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface FoodHistoricalData5 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface FoodHistoricalData6 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface FoodHistoricalData7 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface FoodHistoricalData8 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface FoodHistoricalData9 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}
