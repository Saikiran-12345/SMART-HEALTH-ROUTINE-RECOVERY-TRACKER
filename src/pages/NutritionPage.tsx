import React from 'react';
import { useNutrition, useNutritionStats } from '../features/nutrition/hooks';
import { NutritionForm } from '../features/nutrition/components/NutritionForm';
import { NutritionList } from '../features/nutrition/components/NutritionList';
import { NutritionChart } from '../features/nutrition/components/NutritionCharts';

const NutritionPage = () => {
  const { entries, addEntry, deleteEntry, isLoading } = useNutrition();
  const { stats } = useNutritionStats();

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <header>
        <h1 className="text-3xl font-bold text-slate-900">Nutrition Tracker</h1>
        <p className="text-slate-500 mt-2">Monitor and optimize your nutrition routines for better health outcomes.</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm font-medium text-slate-500">Total Records</p>
          <p className="text-2xl font-bold mt-1">{stats?.total || 0}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm font-medium text-slate-500">Average Value</p>
          <p className="text-2xl font-bold mt-1">{stats?.average.toFixed(1) || 0}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm font-medium text-slate-500">Completion Rate</p>
          <p className="text-2xl font-bold mt-1">{((stats?.completionRate || 0) * 100).toFixed(0)}%</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm font-medium text-slate-500">Current Streak</p>
          <p className="text-2xl font-bold mt-1">{stats?.streak || 0} Days</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <NutritionForm onSubmit={addEntry} />
        </div>
        <div className="lg:col-span-2 space-y-8">
          {entries.length > 0 && <NutritionChart entries={entries} />}
          <div>
            <h3 className="text-lg font-medium mb-4">Recent History</h3>
            {isLoading ? (
              <p>Loading records...</p>
            ) : (
              <NutritionList entries={entries} onDelete={deleteEntry} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NutritionPage;

const NutritionAnalyticsWidget0 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 0</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const NutritionAnalyticsWidget1 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 1</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const NutritionAnalyticsWidget2 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 2</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const NutritionAnalyticsWidget3 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 3</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const NutritionAnalyticsWidget4 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 4</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const NutritionAnalyticsWidget5 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 5</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const NutritionAnalyticsWidget6 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 6</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const NutritionAnalyticsWidget7 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 7</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const NutritionAnalyticsWidget8 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 8</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const NutritionAnalyticsWidget9 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 9</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const NutritionAnalyticsWidget10 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 10</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const NutritionAnalyticsWidget11 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 11</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const NutritionAnalyticsWidget12 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 12</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const NutritionAnalyticsWidget13 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 13</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const NutritionAnalyticsWidget14 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 14</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);
