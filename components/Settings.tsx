import React, { useState } from 'react';
import { User } from '../types';

interface SettingsProps {
    user: User;
    onUpdateUser: (updatedUser: User) => boolean;
    onLogout: () => void;
}

const Settings: React.FC<SettingsProps> = ({ user, onUpdateUser, onLogout }) => {
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [notifications, setNotifications] = useState(user.notifications);

    const handlePasswordChange = (e: React.FormEvent) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            alert('كلمتا المرور الجديدتان غير متطابقتين.');
            return;
        }
        if (user.password !== oldPassword) {
            alert('كلمة المرور القديمة غير صحيحة.');
            return;
        }
        onUpdateUser({ ...user, password: newPassword });
        alert('تم تغيير كلمة المرور بنجاح.');
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
    };

    const handleNotificationToggle = () => {
        const newNotificationState = !notifications;
        setNotifications(newNotificationState);
        onUpdateUser({ ...user, notifications: newNotificationState });
    };

    return (
        <div className="p-4 space-y-6">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-700">الإعدادات</h2>
                <p className="text-gray-500">إدارة حسابك وتفضيلاتك.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-lg mb-4 text-gray-700">معلومات الحساب</h3>
                <div className="space-y-2 text-sm">
                    <p><span className="font-semibold">الاسم:</span> {user.username}</p>
                    <p><span className="font-semibold">البريد الإلكتروني:</span> {user.email}</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-lg mb-4 text-gray-700">تغيير كلمة المرور</h3>
                <form onSubmit={handlePasswordChange} className="space-y-4">
                    <input
                        type="password"
                        value={oldPassword}
                        onChange={(e) => setOldPassword(e.target.value)}
                        placeholder="كلمة المرور الحالية"
                        required
                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none"
                    />
                    <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="كلمة المرور الجديدة"
                        required
                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none"
                    />
                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="تأكيد كلمة المرور الجديدة"
                        required
                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none"
                    />
                    <button type="submit" className="w-full bg-sky-500 text-white font-bold py-3 px-4 rounded-full shadow-md hover:bg-sky-600 transition-all transform hover:scale-105">
                        تحديث كلمة المرور
                    </button>
                </form>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                 <h3 className="font-bold text-lg mb-4 text-gray-700">التفضيلات</h3>
                 <div className="flex items-center justify-between">
                    <span className="text-gray-700">تفعيل الإشعارات</span>
                    <label htmlFor="toggle" className="flex items-center cursor-pointer">
                        <div className="relative">
                        <input id="toggle" type="checkbox" className="sr-only" checked={notifications} onChange={handleNotificationToggle} />
                        <div className="block bg-gray-200 w-14 h-8 rounded-full"></div>
                        <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition ${notifications ? 'transform translate-x-full bg-sky-500' : ''}`}></div>
                        </div>
                    </label>
                </div>
            </div>

             <div className="p-2">
                <button onClick={onLogout} className="w-full bg-red-500 text-white font-bold py-3 px-6 rounded-full shadow-md hover:bg-red-600 transition-all transform hover:scale-105">
                    تسجيل الخروج
                </button>
            </div>
        </div>
    );
};

export default Settings;
