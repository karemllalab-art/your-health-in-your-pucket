
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Activity, Meal, Mood } from '../types';

interface DashboardProps {
  activities: Activity[];
  meals: Meal[];
  mood: Mood | null;
}

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088FE', '#00C49F'];

const Dashboard: React.FC<DashboardProps> = ({ activities, meals, mood }) => {
  const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0);
  const totalDuration = activities.reduce((sum, activity) => sum + activity.duration, 0);

  const mealChartData = meals.map(meal => ({ name: meal.name, value: meal.calories }));
  const activityChartData = activities.map(activity => ({ name: activity.name, value: activity.duration }));

  return (
    <div className="p-4 space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-700">ملخصك اليومي</h2>
        <p className="text-gray-500">نظرة سريعة على تقدمك اليوم.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500">السعرات الحرارية</p>
          <p className="text-3xl font-bold text-emerald-500">{totalCalories}</p>
          <p className="text-sm text-gray-500">سعرة حرارية</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500">مدة النشاط</p>
          <p className="text-3xl font-bold text-sky-500">{totalDuration}</p>
          <p className="text-sm text-gray-500">دقيقة</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500">الحالة المزاجية</p>
          <p className="text-3xl font-bold text-amber-500">{mood || 'لم تحدد'}</p>
          <p className="text-sm text-gray-500">اليوم</p>
        </div>
      </div>

      {meals.length > 0 && (
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-lg mb-4 text-gray-700">السعرات الحرارية حسب الوجبة</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={mealChartData} layout="vertical">
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" width={80} tick={{ fill: '#4B5563' }} />
              <Tooltip cursor={{fill: 'rgba(239, 246, 255, 0.5)'}} />
              <Bar dataKey="value" fill="#34d399" background={{ fill: '#f0fdf4' }} radius={[0, 10, 10, 0]}>
                 {mealChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {activities.length > 0 && (
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-lg mb-4 text-gray-700">مدة الأنشطة (بالدقائق)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={activityChartData}>
              <XAxis dataKey="name" tick={{ fill: '#4B5563' }} />
              <YAxis tick={{ fill: '#4B5563' }} />
              <Tooltip cursor={{fill: 'rgba(239, 246, 255, 0.5)'}} />
              <Bar dataKey="value" fill="#38bdf8" background={{ fill: '#f0f9ff' }} radius={[10, 10, 0, 0]}>
                 {activityChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
