import React from 'react';

interface HeaderProps {
  user: string | null;
}

const Header: React.FC<HeaderProps> = ({ user }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {user ? (
            <div className="text-lg text-gray-700 w-full text-center">
              مرحباً, <span className="font-bold text-sky-600">{user}</span>
            </div>
        ) : (
          <h1 className="text-2xl font-bold text-sky-600 text-center w-full">صحتي في جيبي</h1>
        )}
      </div>
    </header>
  );
};

export default Header;