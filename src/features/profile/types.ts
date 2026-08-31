export interface ProfileEntry {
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

export interface ProfileStats {
  total: number;
  average: number;
  min: number;
  max: number;
  trend: 'up' | 'down' | 'stable';
  completionRate: number;
  streak: number;
}

export interface ProfileFilter {
  startDate?: string;
  endDate?: string;
  status?: string;
  search?: string;
}

export interface ProfileHistoricalData0 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface ProfileHistoricalData1 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface ProfileHistoricalData2 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface ProfileHistoricalData3 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface ProfileHistoricalData4 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface ProfileHistoricalData5 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface ProfileHistoricalData6 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface ProfileHistoricalData7 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface ProfileHistoricalData8 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface ProfileHistoricalData9 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}
