import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import healthService from '../services/healthService';
import { getHealthSuggestions } from '../utils/suggestions';
import MetricCard from '../components/MetricCard';
import HealthChart from '../components/HealthChart';
import HealthForm from '../components/HealthForm';
import { Activity, Utensils, Zap, Droplets, Bed, Lightbulb, TrendingUp, Calendar } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard = () => {
  const { user } = useAuth();
  const [healthLogs, setHealthLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [todayLog, setTodayLog] = useState({
    caloriesConsumed: 0,
    stepsWalked: 0,
    waterIntake: 0,
    sleepHours: 0,
  });

  const fetchHealthData = async () => {
    try {
      const data = await healthService.getHealthData();
      setHealthLogs(data);
      if (data.length > 0) {
        // Find if there's a log for today
        const today = new Date().toISOString().split('T')[0];
        const foundToday = data.find(log => log.date.split('T')[0] === today);
        if (foundToday) setTodayLog(foundToday);
      }
    } catch (error) {
      toast.error('Failed to fetch health data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHealthData();
  }, []);

  const handleFormSubmit = async (formData) => {
    try {
      if (todayLog._id) {
        const accumulatedData = {
          caloriesConsumed: todayLog.caloriesConsumed + (formData.caloriesConsumed || 0),
          stepsWalked: todayLog.stepsWalked + (formData.stepsWalked || 0),
          waterIntake: todayLog.waterIntake + (formData.waterIntake || 0),
          sleepHours: todayLog.sleepHours + (formData.sleepHours || 0),
        };
        const updated = await healthService.updateHealthData(todayLog._id, accumulatedData);
        setTodayLog(updated);
      } else {
        const created = await healthService.addHealthData(formData);
        setTodayLog(created);
      }
      fetchHealthData();
    } catch (error) {
      toast.error('Failed to save log');
    }
  };

  const suggestions = getHealthSuggestions(todayLog);

  // Prepare chart data
  const chartData = {
    labels: healthLogs.slice(0, 7).reverse().map(log => new Date(log.date).toLocaleDateString('en-US', { weekday: 'short' })),
    values: healthLogs.slice(0, 7).reverse().map(log => log.stepsWalked),
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-display font-bold">Hello, <span className="gradient-text">{user.name}</span>!</h1>
          <p className="text-slate-500 font-medium">Here's your health overview for today.</p>
        </div>
        <div className="flex items-center gap-3 glass py-2 px-4 rounded-2xl">
          <Calendar className="w-5 h-5 text-primary-500" />
          <span className="font-bold">{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          icon={Utensils}
          title="Calories Consumed"
          value={todayLog.caloriesConsumed}
          unit="kcal"
          color="bg-gradient-to-br from-orange-400 to-orange-600"
          goal={2000}
        />
        <MetricCard 
          icon={Zap}
          title="Steps Walked"
          value={todayLog.stepsWalked}
          unit="steps"
          color="bg-gradient-to-br from-primary-400 to-primary-600"
          goal={10000}
        />
        <MetricCard 
          icon={Droplets}
          title="Water Intake"
          value={todayLog.waterIntake}
          unit="ml"
          color="bg-gradient-to-br from-blue-400 to-blue-600"
          goal={3000}
        />
        <MetricCard 
          icon={Bed}
          title="Sleep Quality"
          value={todayLog.sleepHours}
          unit="hours"
          color="bg-gradient-to-br from-indigo-400 to-indigo-600"
          goal={8}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 space-y-8">
          <HealthChart 
            title="Step Count Trends" 
            data={chartData} 
            color="#0ea5e9"
          />
          
          <HealthForm onSubmit={handleFormSubmit} initialData={todayLog} />
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* AI Suggestions */}
          <div className="card bg-slate-900 border-none text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 gradient-bg rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl opacity-50"></div>
            <div className="flex items-center gap-2 mb-6 relative z-10">
              <Lightbulb className="text-yellow-400 w-6 h-6 animate-pulse" />
              <h3 className="text-xl font-bold font-display">AI Insights</h3>
            </div>
            <div className="space-y-4 relative z-10">
              <AnimatePresence>
                {suggestions.map((s, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/5 hover:bg-white/20 transition-colors"
                  >
                    <p className="text-sm font-medium leading-relaxed opacity-90">{s.text}</p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Goals / Achievements */}
          <div className="card">
            <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
              <TrendingUp className="text-primary-500" />
              This Week's Goal
            </h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm font-bold mb-2">
                  <span>Weekly Activity</span>
                  <span className="text-primary-500">72%</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-primary-500 w-[72%] rounded-full"></div>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-primary-50 dark:bg-primary-950/30 border border-primary-100 dark:border-primary-900/50">
                <p className="text-xs text-primary-600 dark:text-primary-400 font-bold uppercase tracking-wider mb-1">Coming Up</p>
                <p className="text-sm font-semibold">Morning Yoga Session (8:00 AM)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
