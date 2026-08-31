import React from 'react';
import { BloodPressureEntry } from '../types';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export const BloodPressureList: React.FC<{ entries: BloodPressureEntry[], onDelete: (id: string) => void }> = ({ entries, onDelete }) => {
  if (entries.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg border border-slate-200">
        <p className="text-slate-500">No bloodpressure entries found.</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-4">
      {entries.map(entry => (
        <Card key={entry.id} className="p-4 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-bold">{entry.value}</span>
                <Badge variant={entry.status === 'completed' ? 'success' : 'default'}>
                  {entry.status}
                </Badge>
              </div>
              <p className="text-sm text-slate-500 mt-1">
                {new Date(entry.timestamp).toLocaleString()}
              </p>
              {entry.notes && (
                <p className="text-slate-700 mt-2">{entry.notes}</p>
              )}
              {entry.tags.length > 0 && (
                <div className="flex gap-2 mt-3">
                  {entry.tags.map(tag => (
                    <span key={tag} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <button 
              onClick={() => onDelete(entry.id)}
              className="text-red-500 hover:text-red-700 text-sm font-medium"
            >
              Delete
            </button>
          </div>
        </Card>
      ))}
    </div>
  );
};

export const BloodPressureCompactList0 = ({ entries }: { entries: BloodPressureEntry[] }) => {
  return (
    <ul className="divide-y divide-slate-100">
      {entries.slice(0, 2).map(e => (
        <li key={e.id} className="py-2 flex justify-between">
          <span className="text-sm font-medium">{new Date(e.timestamp).toLocaleDateString()}</span>
          <span className="text-sm text-slate-500">{e.value} units</span>
        </li>
      ))}
    </ul>
  );
};

export const BloodPressureCompactList1 = ({ entries }: { entries: BloodPressureEntry[] }) => {
  return (
    <ul className="divide-y divide-slate-100">
      {entries.slice(0, 3).map(e => (
        <li key={e.id} className="py-2 flex justify-between">
          <span className="text-sm font-medium">{new Date(e.timestamp).toLocaleDateString()}</span>
          <span className="text-sm text-slate-500">{e.value} units</span>
        </li>
      ))}
    </ul>
  );
};

export const BloodPressureCompactList2 = ({ entries }: { entries: BloodPressureEntry[] }) => {
  return (
    <ul className="divide-y divide-slate-100">
      {entries.slice(0, 4).map(e => (
        <li key={e.id} className="py-2 flex justify-between">
          <span className="text-sm font-medium">{new Date(e.timestamp).toLocaleDateString()}</span>
          <span className="text-sm text-slate-500">{e.value} units</span>
        </li>
      ))}
    </ul>
  );
};

export const BloodPressureCompactList3 = ({ entries }: { entries: BloodPressureEntry[] }) => {
  return (
    <ul className="divide-y divide-slate-100">
      {entries.slice(0, 5).map(e => (
        <li key={e.id} className="py-2 flex justify-between">
          <span className="text-sm font-medium">{new Date(e.timestamp).toLocaleDateString()}</span>
          <span className="text-sm text-slate-500">{e.value} units</span>
        </li>
      ))}
    </ul>
  );
};

export const BloodPressureCompactList4 = ({ entries }: { entries: BloodPressureEntry[] }) => {
  return (
    <ul className="divide-y divide-slate-100">
      {entries.slice(0, 6).map(e => (
        <li key={e.id} className="py-2 flex justify-between">
          <span className="text-sm font-medium">{new Date(e.timestamp).toLocaleDateString()}</span>
          <span className="text-sm text-slate-500">{e.value} units</span>
        </li>
      ))}
    </ul>
  );
};

export const BloodPressureCompactList5 = ({ entries }: { entries: BloodPressureEntry[] }) => {
  return (
    <ul className="divide-y divide-slate-100">
      {entries.slice(0, 7).map(e => (
        <li key={e.id} className="py-2 flex justify-between">
          <span className="text-sm font-medium">{new Date(e.timestamp).toLocaleDateString()}</span>
          <span className="text-sm text-slate-500">{e.value} units</span>
        </li>
      ))}
    </ul>
  );
};

export const BloodPressureCompactList6 = ({ entries }: { entries: BloodPressureEntry[] }) => {
  return (
    <ul className="divide-y divide-slate-100">
      {entries.slice(0, 8).map(e => (
        <li key={e.id} className="py-2 flex justify-between">
          <span className="text-sm font-medium">{new Date(e.timestamp).toLocaleDateString()}</span>
          <span className="text-sm text-slate-500">{e.value} units</span>
        </li>
      ))}
    </ul>
  );
};

export const BloodPressureCompactList7 = ({ entries }: { entries: BloodPressureEntry[] }) => {
  return (
    <ul className="divide-y divide-slate-100">
      {entries.slice(0, 9).map(e => (
        <li key={e.id} className="py-2 flex justify-between">
          <span className="text-sm font-medium">{new Date(e.timestamp).toLocaleDateString()}</span>
          <span className="text-sm text-slate-500">{e.value} units</span>
        </li>
      ))}
    </ul>
  );
};

export const BloodPressureCompactList8 = ({ entries }: { entries: BloodPressureEntry[] }) => {
  return (
    <ul className="divide-y divide-slate-100">
      {entries.slice(0, 10).map(e => (
        <li key={e.id} className="py-2 flex justify-between">
          <span className="text-sm font-medium">{new Date(e.timestamp).toLocaleDateString()}</span>
          <span className="text-sm text-slate-500">{e.value} units</span>
        </li>
      ))}
    </ul>
  );
};

export const BloodPressureCompactList9 = ({ entries }: { entries: BloodPressureEntry[] }) => {
  return (
    <ul className="divide-y divide-slate-100">
      {entries.slice(0, 11).map(e => (
        <li key={e.id} className="py-2 flex justify-between">
          <span className="text-sm font-medium">{new Date(e.timestamp).toLocaleDateString()}</span>
          <span className="text-sm text-slate-500">{e.value} units</span>
        </li>
      ))}
    </ul>
  );
};
