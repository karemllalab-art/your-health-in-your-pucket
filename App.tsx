import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import Tracker from './components/Tracker';
import Recommendations from './components/Recommendations';
import Reminders from './components/Reminders';
import Settings from './components/Settings';
import Login from './components/Login';
import { Activity, Meal, Mood, Reminder, Tab, User } from './types';

// NOTE: Storing user data in localStorage is for demonstration purposes only.
// In a real production application, you must use a secure backend database and authentication service.
const getStoredUsers = (): { [email: string]: User } => {
  const users = localStorage.getItem('healthAppUsers');
  return users ? JSON.parse(users) : {};
};

const getStoredUserEmail = (): string | null => {
    return localStorage.getItem('healthAppCurrentUserEmail');
};

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  
  // Sample initial data
  const [activities, setActivities] = useState<Activity[]>([
    { id: 1, name: 'مشي صباحي', duration: 30 },
    { id: 2, name: 'تمارين تمدد', duration: 15 },
  ]);
  const [meals, setMeals] = useState<Meal[]>([
    { id: 1, name: 'فطور شوفان', calories: 350 },
    { id: 2, name: 'غداء دجاج مشوي', calories: 500 },
  ]);
  const [mood, setMood] = useState<Mood | null>(Mood.Happy);
  const [reminders, setReminders] = useState<Reminder[]>([
      {id: 1, text: 'شرب الماء', time: '09:00'},
      {id: 2, text: 'تناول الفيتامينات', time: '10:00'},
  ]);

  useEffect(() => {
    const storedUserEmail = getStoredUserEmail();
    if (storedUserEmail) {
      const users = getStoredUsers();
      const user = users[storedUserEmail];
      if (user) {
        setCurrentUser(user);
      }
    }
  }, []);

  const handleLogin = (userEmail: string) => {
    const users = getStoredUsers();
    setCurrentUser(users[userEmail]);
    localStorage.setItem('healthAppCurrentUserEmail', userEmail);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('healthAppCurrentUserEmail');
    setCurrentUser(null);
  };
  
  const handleUpdateUser = (updatedUser: User): boolean => {
      const users = getStoredUsers();
      users[updatedUser.email] = updatedUser;
      localStorage.setItem('healthAppUsers', JSON.stringify(users));
      setCurrentUser(updatedUser);
      return true;
  }

  const addActivity = (activity: Omit<Activity, 'id'>) => {
    setActivities(prev => [...prev, { ...activity, id: Date.now() }]);
    alert('تمت إضافة النشاط بنجاح!');
  };

  const addMeal = (meal: Omit<Meal, 'id'>) => {
    setMeals(prev => [...prev, { ...meal, id: Date.now() }]);
    alert('تمت إضافة الوجبة بنجاح!');
  };
  
  const addReminder = (reminder: Omit<Reminder, 'id'>) => {
    setReminders(prev => [...prev, { ...reminder, id: Date.now() }].sort((a, b) => a.time.localeCompare(b.time)));
  };

  const deleteReminder = (id: number) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  const renderContent = () => {
    if (!currentUser) return null;
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard activities={activities} meals={meals} mood={mood} />;
      case 'tracker':
        return <Tracker addActivity={addActivity} addMeal={addMeal} setMood={setMood} currentMood={mood} />;
      case 'recommendations':
        return <Recommendations activities={activities} meals={meals} mood={mood} />;
      case 'reminders':
        return <Reminders reminders={reminders} addReminder={addReminder} deleteReminder={deleteReminder}/>;
      case 'settings':
        return <Settings user={currentUser} onUpdateUser={handleUpdateUser} onLogout={handleLogout} />;
      default:
        return <Dashboard activities={activities} meals={meals} mood={mood} />;
    }
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-sky-50/50 text-gray-800">
      <Header user={currentUser.username} />
      <main className="pb-20 pt-4 max-w-lg mx-auto">
        {renderContent()}
      </main>
      <Footer activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;