import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { Card } from '@/components/ui/Card';

export interface BloodPressureFormProps {
  onSubmit: (data: any) => Promise<void>;
  initialData?: any;
  isLoading?: boolean;
}

export const BloodPressureForm: React.FC<BloodPressureFormProps> = ({ onSubmit, initialData, isLoading }) => {
  const [formData, setFormData] = useState({
    value: initialData?.value || 0,
    notes: initialData?.notes || '',
    status: initialData?.status || 'pending',
    tags: initialData?.tags?.join(', ') || ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (formData.value < 0) newErrors.value = 'Value cannot be negative';
    if (formData.notes.length > 500) newErrors.notes = 'Notes too long';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    await onSubmit({
      ...formData,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      timestamp: Date.now(),
      userId: 'user_123', // Mock user
      metadata: { source: 'web_form' }
    });
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-medium mb-4">Record BloodPressure</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Value</label>
            <Input 
              type="number" 
              value={formData.value}
              onChange={e => setFormData({... formData, value: Number(e.target.value)})}
              className="w-full"
            />
            {errors.value && <p className="text-red-500 text-xs mt-1">{errors.value}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Status</label>
            <Select 
              value={formData.status}
              onChange={(e: any) => setFormData({... formData, status: e.target.value})}
              className="w-full"
            >
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
              <option value="skipped">Skipped</option>
            </Select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Tags (comma separated)</label>
            <Input 
              value={formData.tags}
              onChange={e => setFormData({... formData, tags: e.target.value})}
              placeholder="morning, intense, easy..."
              className="w-full"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Notes</label>
            <Textarea 
              value={formData.notes}
              onChange={(e: any) => setFormData({... formData, notes: e.target.value})}
              rows={4}
              className="w-full"
            />
            {errors.notes && <p className="text-red-500 text-xs mt-1">{errors.notes}</p>}
          </div>
        </div>
        
        <div className="mt-6 flex justify-end">
          <Button type="submit" variant="primary" isLoading={isLoading}>
            Save BloodPressure Entry
          </Button>
        </div>
      </Card>
    </form>
  );
};

export const BloodPressureAdvancedSettingsForm0 = () => {
  return (
    <Card className="p-4 mt-4 border-dashed border-2">
      <h4 className="font-bold text-slate-700">Advanced Profile Setting 0 for BloodPressure</h4>
      <p className="text-sm text-slate-500 mb-4">Configure detailed metrics tracking and algorithmic weighting for personalized insights.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-slate-600">Sensitivity Weighting</label>
          <Input type="range" min="0" max="100" defaultValue="50" className="w-full mt-1" />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600">Sync Frequency (minutes)</label>
          <Input type="number" defaultValue="15" className="w-full mt-1" />
        </div>
      </div>
      <Button variant="outline" size="sm" className="mt-4">Apply Settings</Button>
    </Card>
  );
};

export const BloodPressureAdvancedSettingsForm1 = () => {
  return (
    <Card className="p-4 mt-4 border-dashed border-2">
      <h4 className="font-bold text-slate-700">Advanced Profile Setting 1 for BloodPressure</h4>
      <p className="text-sm text-slate-500 mb-4">Configure detailed metrics tracking and algorithmic weighting for personalized insights.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-slate-600">Sensitivity Weighting</label>
          <Input type="range" min="0" max="100" defaultValue="50" className="w-full mt-1" />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600">Sync Frequency (minutes)</label>
          <Input type="number" defaultValue="15" className="w-full mt-1" />
        </div>
      </div>
      <Button variant="outline" size="sm" className="mt-4">Apply Settings</Button>
    </Card>
  );
};

export const BloodPressureAdvancedSettingsForm2 = () => {
  return (
    <Card className="p-4 mt-4 border-dashed border-2">
      <h4 className="font-bold text-slate-700">Advanced Profile Setting 2 for BloodPressure</h4>
      <p className="text-sm text-slate-500 mb-4">Configure detailed metrics tracking and algorithmic weighting for personalized insights.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-slate-600">Sensitivity Weighting</label>
          <Input type="range" min="0" max="100" defaultValue="50" className="w-full mt-1" />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600">Sync Frequency (minutes)</label>
          <Input type="number" defaultValue="15" className="w-full mt-1" />
        </div>
      </div>
      <Button variant="outline" size="sm" className="mt-4">Apply Settings</Button>
    </Card>
  );
};

export const BloodPressureAdvancedSettingsForm3 = () => {
  return (
    <Card className="p-4 mt-4 border-dashed border-2">
      <h4 className="font-bold text-slate-700">Advanced Profile Setting 3 for BloodPressure</h4>
      <p className="text-sm text-slate-500 mb-4">Configure detailed metrics tracking and algorithmic weighting for personalized insights.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-slate-600">Sensitivity Weighting</label>
          <Input type="range" min="0" max="100" defaultValue="50" className="w-full mt-1" />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600">Sync Frequency (minutes)</label>
          <Input type="number" defaultValue="15" className="w-full mt-1" />
        </div>
      </div>
      <Button variant="outline" size="sm" className="mt-4">Apply Settings</Button>
    </Card>
  );
};

export const BloodPressureAdvancedSettingsForm4 = () => {
  return (
    <Card className="p-4 mt-4 border-dashed border-2">
      <h4 className="font-bold text-slate-700">Advanced Profile Setting 4 for BloodPressure</h4>
      <p className="text-sm text-slate-500 mb-4">Configure detailed metrics tracking and algorithmic weighting for personalized insights.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-slate-600">Sensitivity Weighting</label>
          <Input type="range" min="0" max="100" defaultValue="50" className="w-full mt-1" />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600">Sync Frequency (minutes)</label>
          <Input type="number" defaultValue="15" className="w-full mt-1" />
        </div>
      </div>
      <Button variant="outline" size="sm" className="mt-4">Apply Settings</Button>
    </Card>
  );
};

export const BloodPressureAdvancedSettingsForm5 = () => {
  return (
    <Card className="p-4 mt-4 border-dashed border-2">
      <h4 className="font-bold text-slate-700">Advanced Profile Setting 5 for BloodPressure</h4>
      <p className="text-sm text-slate-500 mb-4">Configure detailed metrics tracking and algorithmic weighting for personalized insights.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-slate-600">Sensitivity Weighting</label>
          <Input type="range" min="0" max="100" defaultValue="50" className="w-full mt-1" />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600">Sync Frequency (minutes)</label>
          <Input type="number" defaultValue="15" className="w-full mt-1" />
        </div>
      </div>
      <Button variant="outline" size="sm" className="mt-4">Apply Settings</Button>
    </Card>
  );
};

export const BloodPressureAdvancedSettingsForm6 = () => {
  return (
    <Card className="p-4 mt-4 border-dashed border-2">
      <h4 className="font-bold text-slate-700">Advanced Profile Setting 6 for BloodPressure</h4>
      <p className="text-sm text-slate-500 mb-4">Configure detailed metrics tracking and algorithmic weighting for personalized insights.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-slate-600">Sensitivity Weighting</label>
          <Input type="range" min="0" max="100" defaultValue="50" className="w-full mt-1" />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600">Sync Frequency (minutes)</label>
          <Input type="number" defaultValue="15" className="w-full mt-1" />
        </div>
      </div>
      <Button variant="outline" size="sm" className="mt-4">Apply Settings</Button>
    </Card>
  );
};

export const BloodPressureAdvancedSettingsForm7 = () => {
  return (
    <Card className="p-4 mt-4 border-dashed border-2">
      <h4 className="font-bold text-slate-700">Advanced Profile Setting 7 for BloodPressure</h4>
      <p className="text-sm text-slate-500 mb-4">Configure detailed metrics tracking and algorithmic weighting for personalized insights.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-slate-600">Sensitivity Weighting</label>
          <Input type="range" min="0" max="100" defaultValue="50" className="w-full mt-1" />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600">Sync Frequency (minutes)</label>
          <Input type="number" defaultValue="15" className="w-full mt-1" />
        </div>
      </div>
      <Button variant="outline" size="sm" className="mt-4">Apply Settings</Button>
    </Card>
  );
};

export const BloodPressureAdvancedSettingsForm8 = () => {
  return (
    <Card className="p-4 mt-4 border-dashed border-2">
      <h4 className="font-bold text-slate-700">Advanced Profile Setting 8 for BloodPressure</h4>
      <p className="text-sm text-slate-500 mb-4">Configure detailed metrics tracking and algorithmic weighting for personalized insights.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-slate-600">Sensitivity Weighting</label>
          <Input type="range" min="0" max="100" defaultValue="50" className="w-full mt-1" />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600">Sync Frequency (minutes)</label>
          <Input type="number" defaultValue="15" className="w-full mt-1" />
        </div>
      </div>
      <Button variant="outline" size="sm" className="mt-4">Apply Settings</Button>
    </Card>
  );
};

export const BloodPressureAdvancedSettingsForm9 = () => {
  return (
    <Card className="p-4 mt-4 border-dashed border-2">
      <h4 className="font-bold text-slate-700">Advanced Profile Setting 9 for BloodPressure</h4>
      <p className="text-sm text-slate-500 mb-4">Configure detailed metrics tracking and algorithmic weighting for personalized insights.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-slate-600">Sensitivity Weighting</label>
          <Input type="range" min="0" max="100" defaultValue="50" className="w-full mt-1" />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600">Sync Frequency (minutes)</label>
          <Input type="number" defaultValue="15" className="w-full mt-1" />
        </div>
      </div>
      <Button variant="outline" size="sm" className="mt-4">Apply Settings</Button>
    </Card>
  );
};
