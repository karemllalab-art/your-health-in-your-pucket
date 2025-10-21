import React, { useState, useEffect } from 'react';
import { User } from '../types';

interface LoginProps {
  onLogin: (userEmail: string) => void;
}

// NOTE: Storing user data in localStorage is for demonstration purposes only.
// In a real production application, you must use a secure backend database and authentication service.
const getStoredUsers = (): { [email: string]: User } => {
  const users = localStorage.getItem('healthAppUsers');
  return users ? JSON.parse(users) : {};
};

const storeUsers = (users: { [email: string]: User }) => {
    localStorage.setItem('healthAppUsers', JSON.stringify(users));
};

type View = 'login' | 'register' | 'verify' | 'forgotPassword' | 'resetPassword' | 'loginVerify';

const VerificationCodeDisplay: React.FC<{ email: string, code: string, title: string }> = ({ email, code, title }) => (
    <div className="bg-sky-50 border border-sky-200 text-sky-800 text-sm rounded-lg p-4 mb-6 text-right">
        <p className="font-bold">{title}</p>
        <p>لقد أرسلنا رمز التحقق إلى <span className="font-mono">{email}</span></p>
        <p className="mt-2">للراحة، يتم عرض الرمز أدناه:</p>
        <p className="text-2xl font-bold tracking-widest text-center my-2 bg-white py-2 rounded">{code}</p>
    </div>
);

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [view, setView] = useState<View>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [code, setCode] = useState('');
  
  const [pendingUser, setPendingUser] = useState<Omit<User, 'notifications'> | null>(null);
  const [verificationCode, setVerificationCode] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    // In a real application, you would initialize EmailJS with your Public Key.
    // This is a placeholder for demonstration as we don't have a real key here.
    // (window as any).emailjs.init({ publicKey: "YOUR_PUBLIC_KEY" });
    console.log("EmailJS would be initialized here if a public key was available.");
  }, []);

  const sendVerificationEmail = async (to_email: string, to_name: string, code: string) => {
    // This function simulates sending an email using EmailJS.
    console.log(`Simulating sending email to ${to_email} with code ${code} for user ${to_name}.`);
    
    // In a real application, you would uncomment and configure the following code block.
    // You would need to sign up for EmailJS, create an email template, and get your service/template IDs.
    /*
    if ((window as any).emailjs) {
        try {
            const templateParams = {
                to_name: to_name,
                to_email: to_email,
                verification_code: code,
            };
            // Replace with your actual Service ID and Template ID from your EmailJS account.
            await (window as any).emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams);
            console.log('Verification email sent successfully via EmailJS!');
        } catch (error) {
            console.error('Failed to send verification email via EmailJS:', error);
            setError('فشل إرسال البريد الإلكتروني للتحقق. يرجى المحاولة مرة أخرى.');
        }
    } else {
        console.warn('EmailJS SDK not loaded.');
    }
    */
  };


  const handleRegisterAttempt = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const users = getStoredUsers();
    if (users[email]) {
      setError('هذا البريد الإلكتروني مسجل بالفعل.');
      return;
    }
    
    const newPendingUser = { username, email, password };
    const newVerificationCode = String(Math.floor(100000 + Math.random() * 900000));
    
    await sendVerificationEmail(email, username, newVerificationCode);

    setPendingUser(newPendingUser);
    setVerificationCode(newVerificationCode);
    setView('verify');
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (code === verificationCode && pendingUser) {
        const users = getStoredUsers();
        users[pendingUser.email] = { ...pendingUser, notifications: true };
        storeUsers(users);
        onLogin(pendingUser.email);
    } else {
        setError('رمز التحقق غير صحيح.');
    }
  };
  
  const handleLoginAttempt = async (e: React.FormEvent) => {
      e.preventDefault();
      setError('');
      const users = getStoredUsers();
      const user = users[email];
      if (user && user.password === password) {
          const newVerificationCode = String(Math.floor(100000 + Math.random() * 900000));
          await sendVerificationEmail(email, user.username, newVerificationCode);
          setVerificationCode(newVerificationCode);
          setView('loginVerify');
          setPassword(''); // Clear password for security
      } else {
          setError('البريد الإلكتروني أو كلمة المرور غير صحيحة.');
      }
  };

  const handleLoginVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (code === verificationCode) {
        onLogin(email);
    } else {
        setError('رمز التحقق غير صحيح.');
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
      e.preventDefault();
      setError('');
      const users = getStoredUsers();
      const user = users[email];
      if (!user) {
          setError('لم يتم العثور على حساب بهذا البريد الإلكتروني.');
          return;
      }
      const newVerificationCode = String(Math.floor(100000 + Math.random() * 900000));
      await sendVerificationEmail(email, user.username, newVerificationCode);
      setVerificationCode(newVerificationCode);
      setView('resetPassword');
  };

  const handleResetPassword = (e: React.FormEvent) => {
      e.preventDefault();
      setError('');
      if (code !== verificationCode) {
          setError('رمز التحقق غير صحيح.');
          return;
      }
      const users = getStoredUsers();
      users[email].password = password; // Set new password
      storeUsers(users);
      alert('تم تحديث كلمة المرور بنجاح. يمكنك الآن تسجيل الدخول.');
      setPassword('');
      setCode('');
      setView('login');
  };

  const renderContent = () => {
    switch (view) {
        case 'login': return (
            <form onSubmit={handleLoginAttempt} className="space-y-4">
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="البريد الإلكتروني" required className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none" />
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="كلمة المرور" required className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none" />
                <button type="submit" className="w-full bg-sky-500 text-white font-bold py-3 px-6 rounded-full shadow-md hover:bg-sky-600 transition-all transform hover:scale-105">تسجيل الدخول</button>
                <div className="text-center text-sm">
                    <button type="button" onClick={() => { setError(''); setView('forgotPassword'); }} className="text-sky-600 hover:underline">نسيت كلمة السر؟</button>
                    <span className="mx-2 text-gray-400">|</span>
                    <button type="button" onClick={() => { setError(''); setView('register'); }} className="text-sky-600 hover:underline">إنشاء حساب جديد</button>
                </div>
            </form>
        );
        case 'register': return (
            <form onSubmit={handleRegisterAttempt} className="space-y-4">
                <input type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="الاسم" required className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none" />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="البريد الإلكتروني" required className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none" />
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="كلمة المرور" required className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none" />
                <button type="submit" className="w-full bg-emerald-500 text-white font-bold py-3 px-6 rounded-full shadow-md hover:bg-emerald-600 transition-all transform hover:scale-105">إنشاء حساب</button>
                <div className="text-center text-sm">
                    <button type="button" onClick={() => { setError(''); setView('login'); }} className="text-sky-600 hover:underline">لدي حساب بالفعل</button>
                </div>
            </form>
        );
        case 'verify': return (
             <form onSubmit={handleVerify} className="space-y-4">
                <VerificationCodeDisplay email={email} code={verificationCode} title="التحقق من حسابك" />
                <input type="text" value={code} onChange={e => setCode(e.target.value)} placeholder="أدخل رمز التحقق" required className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none text-center tracking-widest" />
                <button type="submit" className="w-full bg-emerald-500 text-white font-bold py-3 px-6 rounded-full shadow-md hover:bg-emerald-600 transition-all transform hover:scale-105">تحقق</button>
            </form>
        );
        case 'loginVerify': return (
             <form onSubmit={handleLoginVerify} className="space-y-4">
                <VerificationCodeDisplay email={email} code={verificationCode} title="التحقق من تسجيل الدخول" />
                <input type="text" value={code} onChange={e => setCode(e.target.value)} placeholder="أدخل رمز التحقق" required className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none text-center tracking-widest" />
                <button type="submit" className="w-full bg-sky-500 text-white font-bold py-3 px-6 rounded-full shadow-md hover:bg-sky-600 transition-all transform hover:scale-105">تأكيد</button>
            </form>
        );
        case 'forgotPassword': return (
             <form onSubmit={handleForgotPassword} className="space-y-4">
                <p className="text-sm text-center text-gray-600">أدخل بريدك الإلكتروني لإرسال رمز إعادة تعيين كلمة المرور.</p>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="البريد الإلكتروني" required className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none" />
                <button type="submit" className="w-full bg-sky-500 text-white font-bold py-3 px-6 rounded-full shadow-md hover:bg-sky-600 transition-all transform hover:scale-105">إرسال الرمز</button>
                 <div className="text-center text-sm">
                    <button type="button" onClick={() => { setError(''); setView('login'); }} className="text-sky-600 hover:underline">العودة لتسجيل الدخول</button>
                </div>
            </form>
        );
        case 'resetPassword': return (
            <form onSubmit={handleResetPassword} className="space-y-4">
                <VerificationCodeDisplay email={email} code={verificationCode} title="إعادة تعيين كلمة المرور" />
                <input type="text" value={code} onChange={e => setCode(e.target.value)} placeholder="أدخل رمز التحقق" required className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none text-center tracking-widest" />
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="كلمة المرور الجديدة" required className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none" />
                <button type="submit" className="w-full bg-emerald-500 text-white font-bold py-3 px-6 rounded-full shadow-md hover:bg-emerald-600 transition-all transform hover:scale-105">تعيين كلمة المرور الجديدة</button>
            </form>
        );
        default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-sky-50/50 flex flex-col justify-center items-center p-4">
      <div className="max-w-sm w-full">
        <h1 className="text-3xl font-bold text-sky-600 text-center mb-2">صحتي في جيبي</h1>
        <p className="text-center text-gray-500 mb-8">رفيقك اليومي للصحة واللياقة</p>
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
           {error && <p className="text-red-500 text-sm text-center mb-4 bg-red-50 p-3 rounded-lg">{error}</p>}
           {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Login;