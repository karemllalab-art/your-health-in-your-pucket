import { GoogleGenAI } from "@google/genai";
import { Activity, Meal, Mood } from '../types';

// Fix: Removed explicit API_KEY check to align with guidelines that assume it's pre-configured.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface UserData {
  activities: Activity[];
  meals: Meal[];
  mood: Mood | null;
}

export const getRecommendations = async ({ activities, meals, mood }: UserData): Promise<string> => {
  const activitySummary = activities.map(a => `${a.name} (${a.duration} دقيقة)`).join(', ') || 'لا يوجد نشاط مسجل';
  const mealSummary = meals.map(m => `${m.name} (${m.calories} سعرة حرارية)`).join(', ') || 'لا يوجد طعام مسجل';
  const moodSummary = mood || 'لم يتم تحديد الحالة المزاجية';

  const prompt = `
    أنت مدرب صحي ولياقة بدنية خبير في تطبيق "صحتي في جيبي". بناءً على بيانات المستخدم اليومية التالية، قدم نصائح مخصصة ومحفزة لتحسين صحته. يجب أن تكون النصائح سهلة التطبيق وعملية، ومكتوبة بلغة عربية ودودة ومشجعة.

    بيانات اليوم:
    - النشاط البدني: ${activitySummary}
    - الوجبات: ${mealSummary}
    - الحالة المزاجية: ${moodSummary}

    قدم توصياتك في شكل نقاط واضحة ومنظمة، مع عناوين لكل قسم (مثلاً: "نصائح التغذية"، "مقترحات للتمارين"، "لصحة نفسية أفضل").
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating recommendations:", error);
    return "عذرًا، حدث خطأ أثناء إنشاء التوصيات. يرجى المحاولة مرة أخرى.";
  }
};
