import React, { useState } from 'react';
import { Shield, Home, User, ArrowRight, Check, Mail, Lock, UserCircle } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

export default function LoginPage({ onLogin }) {
    const [isRegistering, setIsRegistering] = useState(false);
    const [selectedRole, setSelectedRole] = useState(null);
    const [formData, setFormData] = useState({
        name: '', email: '', password: '', flatNumber: ''
    });

    const roles = [
        { id: 'ADMIN', title: 'Admin', icon: <Shield size={20} /> },
        { id: 'OWNER', title: 'Owner', icon: <Home size={20} /> },
        { id: 'TENANT', title: 'Tenant', icon: <User size={20} /> },
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        const endpoint = isRegistering ? '/auth/register' : '/auth/login';
        const body = isRegistering 
            ? { ...formData, role: selectedRole } 
            : { email: formData.email, password: formData.password };

        try {
            const res = await fetch(`${API_BASE}${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });
            const userData = await res.json();
            if (res.ok) {
                onLogin(userData);
            } else {
                alert(userData.message || "Authentication failed");
            }
        } catch (err) {
            console.error("Auth error", err);
            alert("Connection to server failed. Make sure your backend is running.");
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 bg-gradient-to-br from-indigo-50 to-white">
            <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
                <div className="p-8 md:p-10">
                    <div className="text-center mb-10">
                        <div className="bg-indigo-600 w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-200">
                            <Shield className="text-white" size={24} />
                        </div>
                        <h2 className="text-3xl font-black text-slate-800 tracking-tight italic">CivicEase</h2>
                        <p className="text-slate-400 font-medium mt-1">
                            {isRegistering ? 'Create your account' : 'Welcome back!'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Role Selection */}
                        <div className="flex justify-between bg-slate-100 p-1 rounded-2xl">
                            {roles.map((role) => (
                                <button
                                    key={role.id}
                                    type="button"
                                    onClick={() => setSelectedRole(role.id)}
                                    className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-xl text-xs font-bold transition-all ${
                                        selectedRole === role.id ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                                    }`}
                                >
                                    {role.icon}
                                    <span>{role.title}</span>
                                </button>
                            ))}
                        </div>

                        {isRegistering && (
                            <>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                                    <div className="relative">
                                        <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                        <input 
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                                            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                </div>
                                {selectedRole !== 'ADMIN' && (
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Flat Number</label>
                                        <div className="relative">
                                            <Home className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                            <input 
                                                required
                                                value={formData.flatNumber}
                                                onChange={(e) => setFormData({...formData, flatNumber: e.target.value})}
                                                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                                placeholder="e.g. A-101"
                                            />
                                        </div>
                                    </div>
                                )}
                            </>
                        )}

                        <div className="space-y-1">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input 
                                    required type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                    placeholder="name@company.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input 
                                    required type="password"
                                    value={formData.password}
                                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                                    className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <button 
                            disabled={!selectedRole}
                            type="submit" 
                            className="w-full bg-slate-900 hover:bg-black text-white py-4 rounded-2xl font-black text-sm flex items-center justify-center transition-all shadow-lg active:scale-95 disabled:opacity-50"
                        >
                            {isRegistering ? 'Create Account' : 'Sign In'}
                            <ArrowRight size={18} className="ml-2" />
                        </button>

                        <div className="text-center pt-4">
                            <button 
                                type="button"
                                onClick={() => setIsRegistering(!isRegistering)}
                                className="text-xs font-bold text-indigo-600 hover:underline"
                            >
                                {isRegistering ? 'Already have an account? Sign In' : "Don't have an account? Create one"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
