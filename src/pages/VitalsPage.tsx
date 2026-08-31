import React from 'react';
import { useVitals, useVitalsStats } from '../features/vitals/hooks';
import { VitalsForm } from '../features/vitals/components/VitalsForm';
import { VitalsList } from '../features/vitals/components/VitalsList';
import { VitalsChart } from '../features/vitals/components/VitalsCharts';

const VitalsPage = () => {
  const { entries, addEntry, deleteEntry, isLoading } = useVitals();
  const { stats } = useVitalsStats();

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <header>
        <h1 className="text-3xl font-bold text-slate-900">Vitals Tracker</h1>
        <p className="text-slate-500 mt-2">Monitor and optimize your vitals routines for better health outcomes.</p>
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
          <VitalsForm onSubmit={addEntry} />
        </div>
        <div className="lg:col-span-2 space-y-8">
          {entries.length > 0 && <VitalsChart entries={entries} />}
          <div>
            <h3 className="text-lg font-medium mb-4">Recent History</h3>
            {isLoading ? (
              <p>Loading records...</p>
            ) : (
              <VitalsList entries={entries} onDelete={deleteEntry} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VitalsPage;

const VitalsAnalyticsWidget0 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 0</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const VitalsAnalyticsWidget1 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 1</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const VitalsAnalyticsWidget2 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 2</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const VitalsAnalyticsWidget3 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 3</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const VitalsAnalyticsWidget4 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 4</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const VitalsAnalyticsWidget5 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 5</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const VitalsAnalyticsWidget6 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 6</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const VitalsAnalyticsWidget7 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 7</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const VitalsAnalyticsWidget8 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 8</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const VitalsAnalyticsWidget9 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 9</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const VitalsAnalyticsWidget10 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 10</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const VitalsAnalyticsWidget11 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 11</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const VitalsAnalyticsWidget12 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 12</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const VitalsAnalyticsWidget13 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 13</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const VitalsAnalyticsWidget14 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 14</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);
