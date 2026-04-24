import { useState, useEffect } from 'react';
import { Plus, X, Utensils, Zap, Droplets, Bed, Save } from 'lucide-react';
import { toast } from 'react-hot-toast';

const HealthForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    caloriesConsumed: '',
    stepsWalked: '',
    waterIntake: '',
    sleepHours: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Convert empty strings or invalid numbers to 0 for submission
    const submissionData = {
      ...formData,
      caloriesConsumed: Number(formData.caloriesConsumed) || 0,
      stepsWalked: Number(formData.stepsWalked) || 0,
      waterIntake: Number(formData.waterIntake) || 0,
      sleepHours: Number(formData.sleepHours) || 0,
    };
    
    onSubmit(submissionData);
    
    // Clear the inputs to prepare for next independent log
    setFormData({
      caloriesConsumed: '',
      stepsWalked: '',
      waterIntake: '',
      sleepHours: '',
    });
    
    toast.success('Health data logged successfully!');
  };

  const fields = [
    { name: 'caloriesConsumed', label: 'Calories', icon: Utensils, unit: 'kcal', color: 'text-orange-500', bg: 'bg-orange-100' },
    { name: 'stepsWalked', label: 'Steps', icon: Zap, unit: 'steps', color: 'text-primary-500', bg: 'bg-primary-100' },
    { name: 'waterIntake', label: 'Water', icon: Droplets, unit: 'ml', color: 'text-blue-500', bg: 'bg-blue-100' },
    { name: 'sleepHours', label: 'Sleep', icon: Bed, unit: 'hours', color: 'text-indigo-500', bg: 'bg-indigo-100' },
  ];

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-display font-bold">Log Today's Data</h3>
        <p className="text-sm text-slate-500 font-medium">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {fields.map((field) => (
            <div key={field.name} className="relative group">
              <label className="flex items-center gap-2 text-sm font-bold mb-3 ml-1 text-slate-600 dark:text-slate-400">
                <div className={`p-1.5 rounded-lg ${field.bg} ${field.color}`}>
                  <field.icon className="w-4 h-4" />
                </div>
                {field.label} ({field.unit})
              </label>
              <input
                type="number"
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                placeholder="0"
                className="input-field"
              />
            </div>
          ))}
        </div>

        <button 
          type="submit" 
          className="w-full btn-primary py-4 mt-4 flex items-center justify-center gap-2 group"
        >
          <Save className="w-5 h-5 group-hover:scale-110 transition-transform" />
          Save Daily Log
        </button>
      </form>
    </div>
  );
};

export default HealthForm;
