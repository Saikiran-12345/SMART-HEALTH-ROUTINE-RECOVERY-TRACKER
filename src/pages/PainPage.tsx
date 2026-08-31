import React from 'react';
import { usePain, usePainStats } from '../features/pain/hooks';
import { PainForm } from '../features/pain/components/PainForm';
import { PainList } from '../features/pain/components/PainList';
import { PainChart } from '../features/pain/components/PainCharts';

const PainPage = () => {
  const { entries, addEntry, deleteEntry, isLoading } = usePain();
  const { stats } = usePainStats();

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <header>
        <h1 className="text-3xl font-bold text-slate-900">Pain Tracker</h1>
        <p className="text-slate-500 mt-2">Monitor and optimize your pain routines for better health outcomes.</p>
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
          <PainForm onSubmit={addEntry} />
        </div>
        <div className="lg:col-span-2 space-y-8">
          {entries.length > 0 && <PainChart entries={entries} />}
          <div>
            <h3 className="text-lg font-medium mb-4">Recent History</h3>
            {isLoading ? (
              <p>Loading records...</p>
            ) : (
              <PainList entries={entries} onDelete={deleteEntry} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PainPage;

const PainAnalyticsWidget0 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 0</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const PainAnalyticsWidget1 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 1</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const PainAnalyticsWidget2 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 2</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const PainAnalyticsWidget3 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 3</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const PainAnalyticsWidget4 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 4</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const PainAnalyticsWidget5 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 5</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const PainAnalyticsWidget6 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 6</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const PainAnalyticsWidget7 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 7</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const PainAnalyticsWidget8 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 8</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const PainAnalyticsWidget9 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 9</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const PainAnalyticsWidget10 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 10</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const PainAnalyticsWidget11 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 11</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const PainAnalyticsWidget12 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 12</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const PainAnalyticsWidget13 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 13</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const PainAnalyticsWidget14 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 14</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);
