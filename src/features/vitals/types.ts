export interface VitalsEntry {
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

export interface VitalsStats {
  total: number;
  average: number;
  min: number;
  max: number;
  trend: 'up' | 'down' | 'stable';
  completionRate: number;
  streak: number;
}

export interface VitalsFilter {
  startDate?: string;
  endDate?: string;
  status?: string;
  search?: string;
}

export interface VitalsHistoricalData0 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface VitalsHistoricalData1 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface VitalsHistoricalData2 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface VitalsHistoricalData3 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface VitalsHistoricalData4 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface VitalsHistoricalData5 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface VitalsHistoricalData6 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface VitalsHistoricalData7 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface VitalsHistoricalData8 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface VitalsHistoricalData9 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}
