import React, { useState } from 'react';
import AdminDashboard from './components/AdminDashboard';
import ResidentDashboard from './components/ResidentDashboard';
import LoginPage from './components/LoginPage';

function App() {
    const [user, setUser] = useState(null); // Full user object from DB

    const handleLogin = (userData) => {
        setUser(userData);
    };

    const handleLogout = () => {
        setUser(null);
    };

    if (!user) {
        return <LoginPage onLogin={handleLogin} />;
    }

    return (
        <div className="min-h-screen bg-slate-50">
            {user.role === 'ADMIN' ? (
                <div className="relative">
                    <AdminDashboard user={user} />
                    <button 
                        onClick={handleLogout}
                        className="fixed top-4 right-4 bg-white/80 backdrop-blur-md border border-slate-200 text-slate-500 hover:text-red-600 px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-sm z-50"
                    >
                        Logout
                    </button>
                </div>
            ) : (
                <ResidentDashboard user={user} onLogout={handleLogout} />
            )}
        </div>
    );
}

export default App;
