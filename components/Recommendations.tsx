
import React, { useState } from 'react';
import { Activity, Meal, Mood } from '../types';
import { getRecommendations } from '../services/geminiService';

interface RecommendationsProps {
  activities: Activity[];
  meals: Meal[];
  mood: Mood | null;
}

const Recommendations: React.FC<RecommendationsProps> = ({ activities, meals, mood }) => {
  const [recommendations, setRecommendations] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGetRecommendations = async () => {
    setIsLoading(true);
    setRecommendations('');
    const result = await getRecommendations({ activities, meals, mood });
    setRecommendations(result);
    setIsLoading(false);
  };

  return (
    <div className="p-4 space-y-6">
       <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-700">توصيات مخصصة لك</h2>
        <p className="text-gray-500">احصل على نصائح ذكية بناءً على بياناتك اليومية.</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <button
          onClick={handleGetRecommendations}
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-sky-400 to-emerald-400 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'جاري إنشاء النصائح...' : 'احصل على توصياتي'}
        </button>
      </div>

      {isLoading && (
        <div className="flex justify-center items-center p-6">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500"></div>
        </div>
      )}

      {recommendations && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-lg mb-4 text-gray-700">نصائح اليوم</h3>
          <div 
            className="prose prose-sm max-w-none text-gray-600 whitespace-pre-wrap"
            dangerouslySetInnerHTML={{ __html: recommendations.replace(/\n/g, '<br />') }}
          />
        </div>
      )}
    </div>
  );
};

export default Recommendations;
