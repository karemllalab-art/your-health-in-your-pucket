
import React, { useState } from 'react';
import { Reminder } from '../types';

interface RemindersProps {
    reminders: Reminder[];
    addReminder: (reminder: Omit<Reminder, 'id'>) => void;
    deleteReminder: (id: number) => void;
}

const Reminders: React.FC<RemindersProps> = ({ reminders, addReminder, deleteReminder }) => {
    const [text, setText] = useState('');
    const [time, setTime] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (text && time) {
            addReminder({ text, time });
            setText('');
            setTime('');
        }
    };

    return (
        <div className="p-4 space-y-6">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-700">التذكيرات</h2>
                <p className="text-gray-500">لا تفوت أي موعد أو جرعة دواء.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-lg mb-4 text-gray-700">إضافة تذكير جديد</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="نص التذكير (مثال: موعد الطبيب)"
                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none"
                    />
                    <input
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none"
                    />
                    <button type="submit" className="w-full bg-sky-500 text-white font-bold py-3 px-6 rounded-full shadow-md hover:bg-sky-600 transition-all transform hover:scale-105">
                        إضافة تذكير
                    </button>
                </form>
            </div>

            <div className="space-y-4">
                {reminders.length === 0 ? (
                     <p className="text-center text-gray-500 p-4">لا توجد تذكيرات حاليًا.</p>
                ) : (
                    reminders.map(reminder => (
                        <div key={reminder.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
                            <div>
                                <p className="font-semibold text-gray-800">{reminder.text}</p>
                                <p className="text-sm text-sky-600">{reminder.time}</p>
                            </div>
                            <button onClick={() => deleteReminder(reminder.id)} className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-100 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Reminders;
