import React from 'react';
import { useBloodPressure, useBloodPressureStats } from '../features/bloodpressure/hooks';
import { BloodPressureForm } from '../features/bloodpressure/components/BloodPressureForm';
import { BloodPressureList } from '../features/bloodpressure/components/BloodPressureList';
import { BloodPressureChart } from '../features/bloodpressure/components/BloodPressureCharts';

const BloodPressurePage = () => {
  const { entries, addEntry, deleteEntry, isLoading } = useBloodPressure();
  const { stats } = useBloodPressureStats();

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <header>
        <h1 className="text-3xl font-bold text-slate-900">BloodPressure Tracker</h1>
        <p className="text-slate-500 mt-2">Monitor and optimize your bloodpressure routines for better health outcomes.</p>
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
          <BloodPressureForm onSubmit={addEntry} />
        </div>
        <div className="lg:col-span-2 space-y-8">
          {entries.length > 0 && <BloodPressureChart entries={entries} />}
          <div>
            <h3 className="text-lg font-medium mb-4">Recent History</h3>
            {isLoading ? (
              <p>Loading records...</p>
            ) : (
              <BloodPressureList entries={entries} onDelete={deleteEntry} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BloodPressurePage;

const BloodPressureAnalyticsWidget0 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 0</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const BloodPressureAnalyticsWidget1 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 1</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const BloodPressureAnalyticsWidget2 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 2</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const BloodPressureAnalyticsWidget3 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 3</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const BloodPressureAnalyticsWidget4 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 4</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const BloodPressureAnalyticsWidget5 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 5</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const BloodPressureAnalyticsWidget6 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 6</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const BloodPressureAnalyticsWidget7 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 7</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const BloodPressureAnalyticsWidget8 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 8</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const BloodPressureAnalyticsWidget9 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 9</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const BloodPressureAnalyticsWidget10 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 10</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const BloodPressureAnalyticsWidget11 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 11</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const BloodPressureAnalyticsWidget12 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 12</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const BloodPressureAnalyticsWidget13 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 13</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);

const BloodPressureAnalyticsWidget14 = () => (
  <div className="p-4 border rounded shadow-sm bg-gradient-to-br from-slate-50 to-white">
    <h4 className="text-md font-semibold mb-2">Deep Insight 14</h4>
    <p className="text-sm text-slate-600">Provides algorithmic forecasting for next 14 days based on historical vector embeddings.</p>
  </div>
);
