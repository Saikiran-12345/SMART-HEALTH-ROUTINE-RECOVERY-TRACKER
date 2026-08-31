
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, NavLink } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import HydrationPage from './pages/HydrationPage';
import SleepPage from './pages/SleepPage';
import ActivityPage from './pages/ActivityPage';
import FoodPage from './pages/FoodPage';
import MedicationPage from './pages/MedicationPage';
import GoalsPage from './pages/GoalsPage';
import CheckInPage from './pages/CheckInPage';
import JournalPage from './pages/JournalPage';
import RoutinePage from './pages/RoutinePage';
import ProfilePage from './pages/ProfilePage';
import NotesPage from './pages/NotesPage';
import VitalsPage from './pages/VitalsPage';
import MeasurementsPage from './pages/MeasurementsPage';
import MoodPage from './pages/MoodPage';
import HabitsPage from './pages/HabitsPage';
import NutritionPage from './pages/NutritionPage';
import WorkoutsPage from './pages/WorkoutsPage';
import RecoveryPage from './pages/RecoveryPage';
import PainPage from './pages/PainPage';
import MindfulnessPage from './pages/MindfulnessPage';
import BloodPressurePage from './pages/BloodPressurePage';
import HeartRatePage from './pages/HeartRatePage';
import WeightPage from './pages/WeightPage';
import StepsPage from './pages/StepsPage';
import WaterPage from './pages/WaterPage';
import CaloriesPage from './pages/CaloriesPage';
import MeditationPage from './pages/MeditationPage';
import StretchingPage from './pages/StretchingPage';
import ReadingPage from './pages/ReadingPage';
import ScreenTimePage from './pages/ScreenTimePage';

const Sidebar = () => (
  <div className="w-72 bg-white/80 backdrop-blur-xl border-r border-slate-200/60 h-screen fixed top-0 left-0 overflow-hidden flex flex-col shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-50">
    <div className="p-8 pb-4">
      <div className="flex items-center space-x-3 mb-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-sm">
          S
        </div>
        <h1 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-600 tracking-tight">SmartHealth</h1>
      </div>
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest pl-11">Pro Tracker</p>
    </div>
    
    <div className="flex-1 overflow-y-auto px-4 py-4 scrollbar-hide">
      <div className="mb-6 px-2">
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-2">Main Menu</h2>
        <NavLink 
          to="/dashboard" 
          className={({ isActive }) => 
            `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-slate-900 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
          }
        >
          <div className="w-2 h-2 rounded-full mr-3 bg-white/40"></div>
          Dashboard
        </NavLink>
      </div>

      <div className="px-2">
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-2">Wellness Modules</h2>
        
            <NavLink 
              to="/hydration" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Hydration
            </NavLink>

            <NavLink 
              to="/sleep" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Sleep
            </NavLink>

            <NavLink 
              to="/activity" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Activity
            </NavLink>

            <NavLink 
              to="/food" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Food
            </NavLink>

            <NavLink 
              to="/medication" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Medication
            </NavLink>

            <NavLink 
              to="/goals" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Goals
            </NavLink>

            <NavLink 
              to="/checkin" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              CheckIn
            </NavLink>

            <NavLink 
              to="/journal" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Journal
            </NavLink>

            <NavLink 
              to="/routine" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Routine
            </NavLink>

            <NavLink 
              to="/profile" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Profile
            </NavLink>

            <NavLink 
              to="/notes" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Notes
            </NavLink>

            <NavLink 
              to="/vitals" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Vitals
            </NavLink>

            <NavLink 
              to="/measurements" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Measurements
            </NavLink>

            <NavLink 
              to="/mood" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Mood
            </NavLink>

            <NavLink 
              to="/habits" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Habits
            </NavLink>

            <NavLink 
              to="/nutrition" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Nutrition
            </NavLink>

            <NavLink 
              to="/workouts" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Workouts
            </NavLink>

            <NavLink 
              to="/recovery" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Recovery
            </NavLink>

            <NavLink 
              to="/pain" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Pain
            </NavLink>

            <NavLink 
              to="/mindfulness" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Mindfulness
            </NavLink>

            <NavLink 
              to="/bloodpressure" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              BloodPressure
            </NavLink>

            <NavLink 
              to="/heartrate" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              HeartRate
            </NavLink>

            <NavLink 
              to="/weight" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Weight
            </NavLink>

            <NavLink 
              to="/steps" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Steps
            </NavLink>

            <NavLink 
              to="/water" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Water
            </NavLink>

            <NavLink 
              to="/calories" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Calories
            </NavLink>

            <NavLink 
              to="/meditation" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Meditation
            </NavLink>

            <NavLink 
              to="/stretching" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Stretching
            </NavLink>

            <NavLink 
              to="/reading" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              Reading
            </NavLink>

            <NavLink 
              to="/screentime" 
              className={({ isActive }) => 
                `flex items-center px-4 py-3 mb-1 text-sm font-semibold rounded-xl transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 translate-x-1' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'}`
              }
            >
              <div className="w-2 h-2 rounded-full mr-3 ${Math.random() > 0.5 ? 'bg-indigo-400' : 'bg-teal-400'} opacity-70"></div>
              ScreenTime
            </NavLink>
      </div>
    </div>
    
    <div className="p-6 border-t border-slate-100 bg-slate-50/50">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
        </div>
        <div>
          <p className="text-sm font-bold text-slate-800">Demo User</p>
          <p className="text-xs font-medium text-slate-500">Premium Plan</p>
        </div>
      </div>
    </div>
  </div>
);

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-blue-200">
    <Sidebar />
    <main className="ml-72 p-8 lg:p-12 transition-all duration-300">
      {children}
    </main>
  </div>
);

const App = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/hydration" element={<HydrationPage />} />
<Route path="/sleep" element={<SleepPage />} />
<Route path="/activity" element={<ActivityPage />} />
<Route path="/food" element={<FoodPage />} />
<Route path="/medication" element={<MedicationPage />} />
<Route path="/goals" element={<GoalsPage />} />
<Route path="/checkin" element={<CheckInPage />} />
<Route path="/journal" element={<JournalPage />} />
<Route path="/routine" element={<RoutinePage />} />
<Route path="/profile" element={<ProfilePage />} />
<Route path="/notes" element={<NotesPage />} />
<Route path="/vitals" element={<VitalsPage />} />
<Route path="/measurements" element={<MeasurementsPage />} />
<Route path="/mood" element={<MoodPage />} />
<Route path="/habits" element={<HabitsPage />} />
<Route path="/nutrition" element={<NutritionPage />} />
<Route path="/workouts" element={<WorkoutsPage />} />
<Route path="/recovery" element={<RecoveryPage />} />
<Route path="/pain" element={<PainPage />} />
<Route path="/mindfulness" element={<MindfulnessPage />} />
<Route path="/bloodpressure" element={<BloodPressurePage />} />
<Route path="/heartrate" element={<HeartRatePage />} />
<Route path="/weight" element={<WeightPage />} />
<Route path="/steps" element={<StepsPage />} />
<Route path="/water" element={<WaterPage />} />
<Route path="/calories" element={<CaloriesPage />} />
<Route path="/meditation" element={<MeditationPage />} />
<Route path="/stretching" element={<StretchingPage />} />
<Route path="/reading" element={<ReadingPage />} />
<Route path="/screentime" element={<ScreenTimePage />} />
          <Route path="*" element={
            <div className="p-20 text-center flex flex-col items-center justify-center h-[70vh]">
              <h1 className="text-6xl font-black text-slate-200 mb-4">404</h1>
              <p className="text-xl text-slate-600 font-medium">This module could not be found.</p>
            </div>
          } />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
