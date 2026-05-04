import React, { useState, useEffect } from 'react';
import { 
    Bell, CheckCircle, Clock, Plus, Trash2, Settings, 
    Megaphone, Users, Home, BarChart3, Search, X 
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('analytics');
    const [showAddFlat, setShowAddFlat] = useState(false);
    const [showBroadcast, setShowBroadcast] = useState(false);
    
    // State for real data
    const [flats, setFlats] = useState([]);
    const [invoices, setInvoices] = useState([]);
    const [announcements, setAnnouncements] = useState([]);
    const [maintenanceAmount, setMaintenanceAmount] = useState(1500);

    // Fetch all data on mount
    useEffect(() => {
        fetchFlats();
        fetchInvoices();
        fetchAnnouncements();
    }, []);

    const fetchFlats = async () => {
        try {
            const res = await fetch(`${API_BASE}/units`);
            const data = await res.json();
            setFlats(data);
        } catch (err) { console.error("Error fetching flats", err); }
    };

    const fetchInvoices = async () => {
        try {
            const res = await fetch(`${API_BASE}/admin/invoices`);
            const data = await res.json();
            setInvoices(data);
        } catch (err) { console.error("Error fetching invoices", err); }
    };

    const fetchAnnouncements = async () => {
        try {
            const res = await fetch(`${API_BASE}/announcements`);
            const data = await res.json();
            setAnnouncements(data);
        } catch (err) { console.error("Error fetching announcements", err); }
    };

    const handleAddFlat = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const flatData = {
            unit: formData.get('unit'),
            type: formData.get('type'),
            owner: formData.get('owner'),
            status: 'Vacant'
        };

        try {
            const res = await fetch(`${API_BASE}/units`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(flatData)
            });
            if (res.ok) {
                fetchFlats();
                setShowAddFlat(false);
            }
        } catch (err) { console.error("Error adding flat", err); }
    };

    const handleRemoveFlat = async (id) => {
        try {
            await fetch(`${API_BASE}/units/${id}`, { method: 'DELETE' });
            fetchFlats();
        } catch (err) { console.error("Error removing flat", err); }
    };

    const handleVerifyPayment = async (id) => {
        try {
            await fetch(`${API_BASE}/resident/pay/${id}`, { method: 'POST' });
            fetchInvoices();
        } catch (err) { console.error("Error verifying payment", err); }
    };

    const handlePostBroadcast = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const broadcastData = {
            title: formData.get('title'),
            content: formData.get('content'),
            category: 'Important'
        };

        try {
            const res = await fetch(`${API_BASE}/announcements`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(broadcastData)
            });
            if (res.ok) {
                fetchAnnouncements();
                setShowBroadcast(false);
            }
        } catch (err) { console.error("Error posting broadcast", err); }
    };

    // Calculate analytics from real data
    const totalCollected = invoices.filter(i => i.status === 'PAID').reduce((sum, i) => sum + i.amount, 0);
    const totalPending = invoices.filter(i => i.status === 'UNPAID').reduce((sum, i) => sum + i.amount, 0);

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-slate-300 p-6 flex flex-col hidden md:flex">
                <div className="flex items-center space-x-3 text-white mb-10">
                    <div className="bg-indigo-600 p-2 rounded-lg">
                        <Home size={20} />
                    </div>
                    <span className="text-xl font-bold tracking-tight italic">CivicEase</span>
                </div>

                <nav className="space-y-2 flex-1">
                    <button 
                        onClick={() => setActiveTab('analytics')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'analytics' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' : 'hover:bg-slate-800'}`}
                    >
                        <BarChart3 size={18} />
                        <span className="font-medium text-sm">Analytics</span>
                    </button>
                    <button 
                        onClick={() => setActiveTab('flats')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'flats' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' : 'hover:bg-slate-800'}`}
                    >
                        <Home size={18} />
                        <span className="font-medium text-sm">Manage Flats</span>
                    </button>
                    <button 
                        onClick={() => setActiveTab('billing')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'billing' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' : 'hover:bg-slate-800'}`}
                    >
                        <Clock size={18} />
                        <span className="font-medium text-sm">Billing Details</span>
                    </button>
                </nav>

                <div className="pt-6 border-t border-slate-800">
                    <button 
                        onClick={() => setShowBroadcast(true)}
                        className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-slate-800 transition-colors"
                    >
                        <Megaphone size={18} className="text-orange-400" />
                        <span className="font-medium text-sm text-orange-400">Broadcast</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-slate-800 transition-colors mt-2">
                        <Settings size={18} />
                        <span className="font-medium text-sm">Settings</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto">
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800 capitalize">{activeTab.replace('-', ' ')}</h1>
                        <p className="text-slate-500 mt-1">Society Management Portal Dashboard</p>
                    </div>
                </header>

                {activeTab === 'analytics' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
                            <div>
                                <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Collected</p>
                                <h3 className="text-3xl font-black text-slate-800 mt-1">${totalCollected}</h3>
                            </div>
                            <div className="h-14 w-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 border border-green-100">
                                <CheckCircle size={28} />
                            </div>
                        </div>
                        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
                            <div>
                                <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Pending</p>
                                <h3 className="text-3xl font-black text-slate-800 mt-1">${totalPending}</h3>
                            </div>
                            <div className="h-14 w-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 border border-orange-100">
                                <Clock size={28} />
                            </div>
                        </div>
                        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
                            <div>
                                <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Total Units</p>
                                <h3 className="text-3xl font-black text-slate-800 mt-1">{flats.length}</h3>
                            </div>
                            <div className="h-14 w-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 border border-indigo-100">
                                <Home size={28} />
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'flats' && (
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="px-8 py-6 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
                            <h2 className="text-xl font-bold text-slate-800">Society Inventory</h2>
                            <button 
                                onClick={() => setShowAddFlat(true)}
                                className="bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center hover:bg-black transition-all active:scale-95"
                            >
                                <Plus size={18} className="mr-2" />
                                Add New Flat
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                                    <tr>
                                        <th className="px-8 py-4">Unit</th>
                                        <th className="px-8 py-4">Owner</th>
                                        <th className="px-8 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {flats.map((flat) => (
                                        <tr key={flat.id} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="px-8 py-5 font-bold text-slate-800">{flat.unit}</td>
                                            <td className="px-8 py-5 text-slate-600 font-medium">{flat.owner}</td>
                                            <td className="px-8 py-5 text-right">
                                                <button onClick={() => handleRemoveFlat(flat.id)} className="text-slate-300 hover:text-red-600 p-2"><Trash2 size={18} /></button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'billing' && (
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="px-8 py-6 border-b border-slate-200 bg-slate-50/50">
                            <h2 className="text-xl font-bold text-slate-800">Payment Verification</h2>
                        </div>
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                                <tr>
                                    <th className="px-8 py-4">Unit</th>
                                    <th className="px-8 py-4">Status</th>
                                    <th className="px-8 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {invoices.map((inv) => (
                                    <tr key={inv.id}>
                                        <td className="px-8 py-5 font-bold text-slate-800">{inv.unit?.unit || 'N/A'}</td>
                                        <td className="px-8 py-5">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${inv.status === 'PAID' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                                {inv.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-5 text-right">
                                            {inv.status !== 'PAID' && (
                                                <button onClick={() => handleVerifyPayment(inv.id)} className="text-indigo-600 font-bold text-sm">Verify</button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </main>

            {/* Modals */}
            {showAddFlat && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-6">
                    <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl p-8">
                        <h3 className="text-2xl font-bold mb-6 text-slate-800">Add Flat</h3>
                        <form onSubmit={handleAddFlat} className="space-y-4">
                            <input name="unit" required placeholder="Unit (e.g. A-101)" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" />
                            <input name="owner" required placeholder="Owner Name" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" />
                            <select name="type" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl">
                                <option>3BHK</option><option>2BHK</option><option>1BHK</option>
                            </select>
                            <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold">Save Flat</button>
                            <button type="button" onClick={() => setShowAddFlat(false)} className="w-full py-2 text-slate-500 font-medium">Cancel</button>
                        </form>
                    </div>
                </div>
            )}

            {showBroadcast && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-6">
                    <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl p-8">
                        <h3 className="text-2xl font-bold mb-6 text-slate-800">New Broadcast</h3>
                        <form onSubmit={handlePostBroadcast} className="space-y-4">
                            <input name="title" required placeholder="Announcement Title" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" />
                            <textarea name="content" rows="4" required placeholder="Message content..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl resize-none"></textarea>
                            <button type="submit" className="w-full bg-orange-500 text-white py-4 rounded-xl font-bold">Broadcast to Residents</button>
                            <button type="button" onClick={() => setShowBroadcast(false)} className="w-full py-2 text-slate-500 font-medium">Cancel</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
