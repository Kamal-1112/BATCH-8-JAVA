import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Box, Plus, CheckCircle2, AlertCircle, Sparkles, Building2 } from 'lucide-react';
import Button from '../components/Shared/Button';
import Table from '../components/Shared/Table';
import StatusBadge from '../components/Shared/StatusBadge';
import { toast } from 'react-hot-toast';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const StaffDashboard = () => {
    const [user, setUser] = useState({ name: 'Staff Member' });
    const [isLoading, setIsLoading] = useState(true);
    const [myBookings, setMyBookings] = useState([]);
    const [stats, setStats] = useState([
        { label: 'Total Bookings', value: '0', icon: Calendar, color: 'var(--primary)' },
        { label: 'Pending Requests', value: '0', icon: Clock, color: 'var(--amber-600)' },
        { label: 'Approved', value: '0', icon: CheckCircle2, color: 'var(--emerald-600)' },
        { label: 'Rejected', value: '0', icon: AlertCircle, color: 'var(--rose-600)' },
    ]);
    const navigate = useNavigate();

    const fetchStaffData = async () => {
        setIsLoading(true);
        try {
            const response = await api.get('/bookings/my');
            const bookings = response.data;
            setMyBookings(bookings.slice(0, 5));

            const total = bookings.length;
            const pending = bookings.filter(b => b.status === 'PENDING').length;
            const approved = bookings.filter(b => b.status === 'APPROVED').length;
            const rejected = bookings.filter(b => b.status === 'REJECTED').length;

            setStats([
                { label: 'Total Bookings', value: total.toString(), icon: Calendar, color: 'var(--primary)' },
                { label: 'Pending Requests', value: pending.toString(), icon: Clock, color: 'var(--amber-600)' },
                { label: 'Approved', value: approved.toString(), icon: CheckCircle2, color: 'var(--emerald-600)' },
                { label: 'Rejected', value: rejected.toString(), icon: AlertCircle, color: 'var(--rose-600)' },
            ]);
        } catch {
            toast.error('Failed to load dashboard data');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) setUser(JSON.parse(storedUser));
        fetchStaffData();
    }, []);

    return (
        <div className="space-y-8">
            {/* Staff Welcome Section */}
            <div className="card" style={{
                background: 'linear-gradient(135deg, var(--emerald-600) 0%, #059669 100%)',
                color: 'white',
                padding: 'var(--spacing-8)',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{ position: 'relative', zIndex: 1, maxWidth: '600px' }}>
                    <div className="flex items-center gap-2 mb-2">
                        <Sparkles size={18} style={{ color: 'rgba(255,255,255,0.7)' }} />
                        <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.8)' }}>Faculty Dashboard</span>
                    </div>
                    <h1 className="text-3xl font-extrabold mb-1">Welcome, Prof. {user.name?.split(' ')[1] || user.name}!</h1>
                    <p className="text-sm font-semibold opacity-80 mb-4">Role: {user.role || 'Staff Member'}</p>
                    <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                        You have {stats[1].value} pending requests and {stats[2].value} confirmed classes this week. Need a resource for your department?
                    </p>
                    <div className="flex gap-4 mt-6">
                        <Button
                            onClick={() => navigate('/bookings')}
                            style={{ background: 'white', color: 'var(--emerald-600)', fontWeight: 800 }}>
                            <Plus size={18} style={{ marginRight: '8px' }} />
                            Create Booking
                        </Button>
                        <Button variant="ghost" style={{ color: 'white', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)' }}>
                            <Building2 size={18} style={{ marginRight: '8px' }} />
                            Dept. Activity
                        </Button>
                    </div>
                </div>
                <div style={{
                    position: 'absolute',
                    right: '-30px',
                    bottom: '-30px',
                    width: '320px',
                    height: '320px',
                    background: 'rgba(255,255,255,0.08)',
                    borderRadius: '50%',
                    filter: 'blur(50px)'
                }}></div>
            </div>

            {/* Stats Grid */}
            <div className="grid lg-grid-cols-4 md-grid-cols-2 gap-6">
                {stats.map((stat, idx) => (
                    <div key={idx} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--slate-500)' }}>{stat.label}</p>
                            <div style={{ color: stat.color, backgroundColor: `${stat.color}10`, padding: '6px', borderRadius: '10px' }}>
                                <stat.icon size={18} />
                            </div>
                        </div>
                        <h4 className="text-3xl font-black" style={{ color: 'var(--slate-800)' }}>{isLoading ? '...' : stat.value}</h4>
                    </div>
                ))}
            </div>

            <div className="grid lg-grid-cols-3 gap-8">
                {/* Upcoming Table */}
                <div style={{ gridColumn: 'span 2' }} className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold" style={{ color: 'var(--slate-800)' }}>My Recent Bookings</h2>
                        <Button
                            onClick={() => navigate('/bookings')}
                            variant="ghost" style={{ fontSize: '0.875rem', color: 'var(--emerald-600)' }}>
                            View All
                        </Button>
                    </div>
                    <Table
                        headers={['Resource', 'Date', 'Time', 'Status']}
                        data={myBookings}
                        isLoading={isLoading}
                        renderRow={(booking) => (
                            <tr key={booking.id}>
                                <td style={{ fontWeight: 600, color: 'var(--slate-800)' }}>{booking.resource?.name}</td>
                                <td style={{ color: 'var(--slate-600)', fontSize: '0.875rem' }}>{booking.date}</td>
                                <td style={{ color: 'var(--slate-600)', fontSize: '0.875rem' }}>{booking.timeSlot}</td>
                                <td><StatusBadge status={booking.status} /></td>
                            </tr>
                        )}
                    />
                </div>

                {/* Notifications */}
                <div className="space-y-4">
                    <h2 className="text-xl font-bold" style={{ color: 'var(--slate-800)' }}>System Updates</h2>
                    <div className="space-y-3">
                        <div className="card" style={{
                            padding: 'var(--spacing-4)',
                            borderLeft: `4px solid var(--emerald-500)`
                        }}>
                            <p className="font-bold text-sm mb-1" style={{ color: 'var(--slate-800)' }}>Optimal System Status</p>
                            <p className="text-xs italic mb-2" style={{ color: 'var(--slate-500)' }}>All campus resources are currently available for booking.</p>
                            <span className="text-xs font-bold" style={{ color: 'var(--slate-400)' }}>Just now</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StaffDashboard;
