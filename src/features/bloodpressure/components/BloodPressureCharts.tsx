import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BloodPressureEntry } from '../types';
import { Card } from '@/components/ui/Card';

export const BloodPressureChart: React.FC<{ entries: BloodPressureEntry[] }> = ({ entries }) => {
  // Process data for chart
  if (!entries || entries.length === 0) return <Card className="p-4 h-[300px] w-full flex items-center justify-center text-slate-400 border-dashed border-2">No data available yet. Start tracking!</Card>;
  const data = entries
    .slice()
    .sort((a, b) => a.timestamp - b.timestamp)
    .map(e => ({
      date: new Date(e.timestamp).toLocaleDateString(),
      value: e.value
    }));

  return (
    <Card className="p-4 h-[300px] w-full">
      <h3 className="text-lg font-medium mb-4">BloodPressure Trends</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          
          <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
          <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
          <Tooltip 
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="#3b82f6" 
            strokeWidth={3}
            dot={{ r: 4, strokeWidth: 2 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
};

// Auto-generated complex chart variant 0 for BloodPressure
export const BloodPressureBarChart = ({ data }: any) => {
  return (
    <div className="w-full h-64 bg-slate-50 rounded-xl p-4 flex items-center justify-center border border-slate-100 shadow-inner">
      <p className="text-slate-400 font-medium">Interactive Bar Visualization for BloodPressure metrics will render here.</p>
    </div>
  );
};

// Auto-generated complex chart variant 1 for BloodPressure
export const BloodPressureAreaChart = ({ data }: any) => {
  return (
    <div className="w-full h-64 bg-slate-50 rounded-xl p-4 flex items-center justify-center border border-slate-100 shadow-inner">
      <p className="text-slate-400 font-medium">Interactive Area Visualization for BloodPressure metrics will render here.</p>
    </div>
  );
};

// Auto-generated complex chart variant 2 for BloodPressure
export const BloodPressureScatterChart = ({ data }: any) => {
  return (
    <div className="w-full h-64 bg-slate-50 rounded-xl p-4 flex items-center justify-center border border-slate-100 shadow-inner">
      <p className="text-slate-400 font-medium">Interactive Scatter Visualization for BloodPressure metrics will render here.</p>
    </div>
  );
};

// Auto-generated complex chart variant 3 for BloodPressure
export const BloodPressureComposedChart = ({ data }: any) => {
  return (
    <div className="w-full h-64 bg-slate-50 rounded-xl p-4 flex items-center justify-center border border-slate-100 shadow-inner">
      <p className="text-slate-400 font-medium">Interactive Composed Visualization for BloodPressure metrics will render here.</p>
    </div>
  );
};

// Auto-generated complex chart variant 4 for BloodPressure
export const BloodPressureRadarChart = ({ data }: any) => {
  return (
    <div className="w-full h-64 bg-slate-50 rounded-xl p-4 flex items-center justify-center border border-slate-100 shadow-inner">
      <p className="text-slate-400 font-medium">Interactive Radar Visualization for BloodPressure metrics will render here.</p>
    </div>
  );
};
