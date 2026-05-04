import React, { useState, useEffect } from 'react';
import { 
    CreditCard, History, Bell, LogOut, CheckCircle, Clock, 
    ArrowRight, User, Phone, Download, ShieldCheck
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

export default function ResidentDashboard({ user, onLogout }) {
    const [invoices, setInvoices] = useState([]);
    const [announcements, setAnnouncements] = useState([]);
    const [showPaymentSuccess, setShowPaymentSuccess] = useState(false);
    const [loading, setLoading] = useState(true);

    const unitId = user?.unit?.id || 1;
    const flatNumber = user?.unit?.unit || 'N/A';
    const role = user?.role || 'RESIDENT';

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [invRes, annRes] = await Promise.all([
                fetch(`${API_BASE}/resident/unit/${unitId}/invoices`),
                fetch(`${API_BASE}/announcements`)
            ]);
            const invData = await invRes.json();
            const annData = await annRes.json();
            setInvoices(invData);
            setAnnouncements(annData);
        } catch (err) { console.error("Error fetching resident data", err); }
        setLoading(false);
    };

    const handlePayNow = async (invoiceId) => {
        try {
            const res = await fetch(`${API_BASE}/resident/pay/${invoiceId}`, { method: 'POST' });
            if (res.ok) {
                setShowPaymentSuccess(true);
                fetchData();
                setTimeout(() => setShowPaymentSuccess(false), 5000);
            }
        } catch (err) { console.error("Error paying invoice", err); }
    };

    const currentBill = invoices.find(inv => inv.status === 'UNPAID');
    const paidHistory = invoices.filter(inv => inv.status === 'PAID');

    if (loading) return <div className="flex items-center justify-center min-h-screen font-bold text-slate-400">Loading your dashboard...</div>;

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            {/* Navbar */}
            <nav className="bg-white border-b border-slate-200 px-8 py-5 flex justify-between items-center shadow-sm sticky top-0 z-30">
                <div className="flex items-center space-x-4">
                    <div className="bg-indigo-600 p-2.5 rounded-xl shadow-lg shadow-indigo-200">
                        <ShieldCheck className="text-white" size={24} />
                    </div>
                    <span className="text-2xl font-black text-slate-800 tracking-tight italic">CivicEase</span>
                    <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black rounded-full uppercase tracking-widest border border-indigo-100">
                        {role}
                    </span>
                </div>
                <button onClick={onLogout} className="flex items-center text-slate-400 hover:text-red-600 text-sm font-bold"><LogOut size={18} className="mr-2" /> Logout</button>
            </nav>

            <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full">
                <div className="mb-10">
                    <h1 className="text-4xl font-black text-slate-800">Resident Portal</h1>
                    <p className="text-slate-400 mt-2 font-medium">Unit {flatNumber} Dashboard</p>
                </div>

                {showPaymentSuccess && (
                    <div className="mb-10 bg-indigo-600 text-white px-8 py-5 rounded-2xl flex items-center justify-between shadow-xl animate-in fade-in slide-in-from-top-6 duration-500">
                        <div className="flex items-center">
                            <CheckCircle size={32} className="text-indigo-200 mr-6" />
                            <div><p className="text-xl font-bold">Payment Recorded!</p><p className="text-indigo-100 opacity-80 font-medium">Your balance is updated.</p></div>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-8 space-y-8">
                        {/* Current Bill */}
                        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden border-b-8 border-b-indigo-600">
                            <div className="p-10 flex flex-col md:flex-row items-center justify-between">
                                {currentBill ? (
                                    <>
                                        <div className="text-center md:text-left">
                                            <span className="text-orange-500 text-xs font-bold uppercase tracking-widest">Pending</span>
                                            <div className="flex items-baseline space-x-2 mt-1">
                                                <span className="text-5xl font-black text-slate-800">${currentBill.amount}</span>
                                                <span className="text-slate-400 font-bold text-lg">/ {currentBill.billingMonth}</span>
                                            </div>
                                        </div>
                                        <button onClick={() => handlePayNow(currentBill.id)} className="bg-slate-900 hover:bg-black text-white px-12 py-5 rounded-2xl font-black text-lg flex items-center group active:scale-95">Pay Now <ArrowRight size={24} className="ml-3 group-hover:translate-x-2 transition-transform" /></button>
                                    </>
                                ) : (
                                    <div className="text-center w-full py-4 text-green-600 font-bold flex flex-col items-center"><CheckCircle size={48} className="mb-2" /> All bills are settled!</div>
                                )}
                            </div>
                        </div>

                        {/* Payment History */}
                        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                            <div className="px-10 py-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                                <h2 className="text-xl font-black text-slate-800 flex items-center"><History size={24} className="mr-3 text-indigo-600" /> History</h2>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-white text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-100">
                                        <tr><th className="px-10 py-6">Month</th><th className="px-10 py-6">Amount</th><th className="px-10 py-6">Status</th><th className="px-10 py-6 text-right">Receipt</th></tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {paidHistory.map((item) => (
                                            <tr key={item.id}>
                                                <td className="px-10 py-6 font-bold text-slate-800">{item.billingMonth}</td>
                                                <td className="px-10 py-6 text-slate-600 font-bold">${item.amount}</td>
                                                <td className="px-10 py-6 text-green-600 font-bold">PAID</td>
                                                <td className="px-10 py-6 text-right"><button className="inline-flex items-center space-x-2 bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-500 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest"><Download size={14} /> <span>PDF</span></button></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Announcements */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
                            <div className="flex items-center space-x-3 mb-6"><div className="bg-orange-500 p-2 rounded-lg"><Bell size={18} /></div><h3 className="text-xl font-black italic tracking-tight">Society Alerts</h3></div>
                            <div className="space-y-6">
                                {announcements.length > 0 ? announcements.map(ann => (
                                    <div key={ann.id} className="border-l-2 border-orange-500 pl-4">
                                        <p className="text-[10px] font-black text-orange-400 uppercase tracking-[0.2em] mb-1">{ann.category || 'Announcement'}</p>
                                        <p className="text-sm font-bold text-white">{ann.title}</p>
                                        <p className="text-xs text-slate-400 mt-2 leading-relaxed font-medium">{ann.content}</p>
                                    </div>
                                )) : <p className="text-slate-500 text-sm">No new announcements.</p>}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
