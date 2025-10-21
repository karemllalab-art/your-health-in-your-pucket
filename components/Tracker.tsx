
import React, { useState } from 'react';
import { Activity, Meal, Mood } from '../types';

interface TrackerProps {
  addActivity: (activity: Omit<Activity, 'id'>) => void;
  addMeal: (meal: Omit<Meal, 'id'>) => void;
  setMood: (mood: Mood) => void;
  currentMood: Mood | null;
}

const MoodSelector: React.FC<{ setMood: (mood: Mood) => void; currentMood: Mood | null; }> = ({ setMood, currentMood }) => {
    const moods = [
        { mood: Mood.Happy, emoji: '😊' },
        { mood: Mood.Energetic, emoji: '⚡️' },
        { mood: Mood.Neutral, emoji: '😐' },
        { mood: Mood.Tired, emoji: '😴' },
        { mood: Mood.Sad, emoji: '😔' },
    ];

    return (
        <div className="flex justify-around items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            {moods.map(({ mood, emoji }) => (
                <button
                    key={mood}
                    onClick={() => setMood(mood)}
                    className={`text-4xl p-2 rounded-full transition-transform transform ${currentMood === mood ? 'bg-sky-100 scale-125' : 'hover:scale-110'}`}
                    title={mood}
                >
                    {emoji}
                </button>
            ))}
        </div>
    );
};

const Tracker: React.FC<TrackerProps> = ({ addActivity, addMeal, setMood, currentMood }) => {
  const [activityName, setActivityName] = useState('');
  const [activityDuration, setActivityDuration] = useState('');
  const [mealName, setMealName] = useState('');
  const [mealCalories, setMealCalories] = useState('');

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (activityName && activityDuration) {
      addActivity({ name: activityName, duration: parseInt(activityDuration, 10) });
      setActivityName('');
      setActivityDuration('');
    }
  };

  const handleAddMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (mealName && mealCalories) {
      addMeal({ name: mealName, calories: parseInt(mealCalories, 10) });
      setMealName('');
      setMealCalories('');
    }
  };

  return (
    <div className="p-4 space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="font-bold text-lg mb-4 text-gray-700">كيف تشعر اليوم؟</h3>
        <MoodSelector setMood={setMood} currentMood={currentMood} />
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="font-bold text-lg mb-4 text-gray-700">إضافة نشاط بدني</h3>
        <form onSubmit={handleAddActivity} className="space-y-4">
          <input
            type="text"
            value={activityName}
            onChange={(e) => setActivityName(e.target.value)}
            placeholder="اسم النشاط (مثال: جري)"
            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none"
          />
          <input
            type="number"
            value={activityDuration}
            onChange={(e) => setActivityDuration(e.target.value)}
            placeholder="المدة (بالدقائق)"
            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none"
          />
          <button type="submit" className="w-full bg-sky-500 text-white font-bold py-3 px-6 rounded-full shadow-md hover:bg-sky-600 transition-all transform hover:scale-105">
            إضافة نشاط
          </button>
        </form>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="font-bold text-lg mb-4 text-gray-700">إضافة وجبة</h3>
        <form onSubmit={handleAddMeal} className="space-y-4">
          <input
            type="text"
            value={mealName}
            onChange={(e) => setMealName(e.target.value)}
            placeholder="اسم الوجبة (مثال: سلطة دجاج)"
            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-emerald-300 outline-none"
          />
          <input
            type="number"
            value={mealCalories}
            onChange={(e) => setMealCalories(e.target.value)}
            placeholder="السعرات الحرارية"
            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-emerald-300 outline-none"
          />
          <button type="submit" className="w-full bg-emerald-400 text-white font-bold py-3 px-6 rounded-full shadow-md hover:bg-emerald-500 transition-all transform hover:scale-105">
            إضافة وجبة
          </button>
        </form>
      </div>
    </div>
  );
};

export default Tracker;
