export interface StretchingEntry {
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

export interface StretchingStats {
  total: number;
  average: number;
  min: number;
  max: number;
  trend: 'up' | 'down' | 'stable';
  completionRate: number;
  streak: number;
}

export interface StretchingFilter {
  startDate?: string;
  endDate?: string;
  status?: string;
  search?: string;
}

export interface StretchingHistoricalData0 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface StretchingHistoricalData1 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface StretchingHistoricalData2 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface StretchingHistoricalData3 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface StretchingHistoricalData4 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface StretchingHistoricalData5 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface StretchingHistoricalData6 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface StretchingHistoricalData7 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface StretchingHistoricalData8 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface StretchingHistoricalData9 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}
