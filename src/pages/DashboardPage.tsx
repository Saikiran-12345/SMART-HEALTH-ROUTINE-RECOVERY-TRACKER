
import React from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

// Dynamically importing some charts from features if available
import { HydrationChart } from '../features/hydration/components/HydrationCharts';
import { SleepChart } from '../features/sleep/components/SleepCharts';
import { ActivityChart } from '../features/activity/components/ActivityCharts';

const DashboardPage = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row justify-between items-center">
        <div className="space-y-3">
          <Badge variant="secondary" className="bg-white/20 text-blue-50 border-none px-3 py-1 text-xs">Beta V1.0</Badge>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Your Daily Wellness Command Center</h1>
          <p className="text-blue-100 max-w-xl text-lg">
            Track, analyze, and optimize your entire health routine in one unified platform.
          </p>
        </div>
        <div className="hidden md:block">
          <div className="w-32 h-32 rounded-full border-4 border-white/20 flex items-center justify-center bg-white/10 backdrop-blur-sm">
            <span className="text-3xl font-bold">98%</span>
          </div>
          <p className="text-center mt-2 text-sm text-blue-100 font-medium">Health Score</p>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: 'Hydration Target', value: '82%', status: 'On Track', color: 'bg-blue-50 text-blue-700 border-blue-200' },
          { title: 'Sleep Quality', value: '7h 12m', status: 'Optimal', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
          { title: 'Activity Level', value: 'High', status: '12k Steps', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
          { title: 'Recovery Score', value: '94/100', status: 'Ready', color: 'bg-purple-50 text-purple-700 border-purple-200' }
        ].map((stat, i) => (
          <div key={i} className={`p-6 rounded-2xl border shadow-sm transition-transform hover:-translate-y-1 ${stat.color}`}>
            <h3 className="text-sm font-semibold uppercase tracking-wider opacity-80">{stat.title}</h3>
            <div className="mt-2 flex justify-between items-end">
              <span className="text-3xl font-black">{stat.value}</span>
              <span className="text-sm font-medium opacity-90">{stat.status}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Charts */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="p-6 rounded-2xl shadow-sm border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-800">Hydration Trends</h2>
              <Button size="sm" variant="outline" className="rounded-full">View Report</Button>
            </div>
            <div className="h-64 flex items-center justify-center bg-slate-50 rounded-xl border border-slate-100">
               <p className="text-slate-400 font-medium">Navigate to the Hydration module to add data.</p>
            </div>
          </Card>

          <Card className="p-6 rounded-2xl shadow-sm border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-800">Sleep Consistency</h2>
              <Button size="sm" variant="outline" className="rounded-full">View Report</Button>
            </div>
            <div className="h-64 flex items-center justify-center bg-slate-50 rounded-xl border border-slate-100">
               <p className="text-slate-400 font-medium">Navigate to the Sleep module to add data.</p>
            </div>
          </Card>
        </div>

        {/* Right Column: Routine & Activity */}
        <div className="space-y-8">
          <Card className="p-6 rounded-2xl shadow-sm border-slate-200 bg-white">
            <h2 className="text-xl font-bold text-slate-800 mb-6">Today's Routine</h2>
            <div className="space-y-4">
              {[
                { time: '08:00 AM', task: 'Morning Supplements', done: true },
                { time: '12:30 PM', task: 'Drink 500ml Water', done: true },
                { time: '05:00 PM', task: 'Strength Training', done: false },
                { time: '09:00 PM', task: 'Meditation & Journal', done: false }
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-4 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${item.done ? 'bg-green-100 text-green-600' : 'bg-slate-100 border border-slate-300'}`}>
                    {item.done && <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>}
                  </div>
                  <div className="flex-1">
                    <p className={`font-semibold ${item.done ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{item.task}</p>
                    <p className="text-xs text-slate-500 font-medium">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button className="w-full mt-6 rounded-xl" variant="secondary">View Full Routine</Button>
          </Card>

          <Card className="p-6 rounded-2xl shadow-sm border-slate-200 bg-slate-900 text-white">
            <h2 className="text-xl font-bold mb-2">Pro Tip</h2>
            <p className="text-slate-400 text-sm mb-4">Consistent sleep timings improve recovery by up to 34%. Try to hit the bed at 10:30 PM tonight.</p>
            <Button className="w-full rounded-xl bg-white/10 hover:bg-white/20 text-white border-none">Set Reminder</Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
