export interface JournalEntry {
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

export interface JournalStats {
  total: number;
  average: number;
  min: number;
  max: number;
  trend: 'up' | 'down' | 'stable';
  completionRate: number;
  streak: number;
}

export interface JournalFilter {
  startDate?: string;
  endDate?: string;
  status?: string;
  search?: string;
}

export interface JournalHistoricalData0 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface JournalHistoricalData1 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface JournalHistoricalData2 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface JournalHistoricalData3 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface JournalHistoricalData4 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface JournalHistoricalData5 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface JournalHistoricalData6 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface JournalHistoricalData7 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface JournalHistoricalData8 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}

export interface JournalHistoricalData9 {
  periodId: string;
  aggregateValue: number;
  dataPoints: number;
  confidenceInterval: [number, number];
  anomalies: string[];
  seasonalAdjustedValue: number;
  rawMetrics: Record<string, number>;
}
