import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Box, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import Button from '../components/Shared/Button';
import Table from '../components/Shared/Table';
import StatusBadge from '../components/Shared/StatusBadge';
import api from '../services/api';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const StudentDashboard = () => {
    const [user, setUser] = useState({ name: 'Student' });
    const [isLoading, setIsLoading] = useState(true);
    const [myBookings, setMyBookings] = useState([]);
    const [stats, setStats] = useState([
        { label: 'Total Bookings', value: '0', icon: Box, color: 'var(--slate-600)' },
        { label: 'Pending', value: '0', icon: Clock, color: 'var(--amber-600)' },
        { label: 'Approved', value: '0', icon: CheckCircle2, color: 'var(--emerald-600)' },
        { label: 'Rejected', value: '0', icon: AlertCircle, color: 'var(--rose-600)' },
    ]);
    const navigate = useNavigate();

    const fetchStudentData = async () => {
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
                { label: 'Total Bookings', value: total.toString(), icon: Box, color: 'var(--slate-600)' },
                { label: 'Pending', value: pending.toString(), icon: Clock, color: 'var(--amber-600)' },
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
        fetchStudentData();
    }, []);

    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="card" style={{
                background: 'linear-gradient(135deg, var(--primary) 0%, #1d4ed8 100%)',
                color: 'white',
                padding: 'var(--spacing-8)',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{ position: 'relative', zIndex: 1, maxWidth: '600px' }}>
                    <h1 className="text-3xl font-extrabold mb-2">Welcome Back, {user.name?.split(' ')[0]}!</h1>
                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', lineHeight: '1.6' }}>
                        You have {stats[1].value} pending requests and {stats[2].value} approved bookings.
                    </p>
                    <div className="flex gap-4 mt-6">
                        <Button
                            onClick={() => navigate('/resources')}
                            style={{ background: 'white', color: 'var(--primary)', fontWeight: 700 }}>
                            <ArrowRight size={18} style={{ marginRight: '8px' }} />
                            Quick Booking
                        </Button>
                    </div>
                </div>
                <div style={{
                    position: 'absolute',
                    right: '-20px',
                    bottom: '-20px',
                    width: '300px',
                    height: '300px',
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: '50%',
                    filter: 'blur(60px)'
                }}></div>
            </div>

            {/* Summary Grid */}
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
                            variant="ghost" style={{ fontSize: '0.875rem', color: 'var(--primary)' }}>
                            View All History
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

                {/* Status Updates Feed */}
                <div className="space-y-4">
                    <h2 className="text-xl font-bold" style={{ color: 'var(--slate-800)' }}>Notifications & Updates</h2>
                    <div className="space-y-3">
                        <div className="card" style={{
                            padding: 'var(--spacing-4)',
                            borderLeft: `4px solid var(--primary)`
                        }}>
                            <div className="flex justify-between items-start mb-1">
                                <p className="font-bold text-sm" style={{ color: 'var(--slate-800)' }}>System Status: Optimal</p>
                                <span className="text-xs" style={{ color: 'var(--slate-400)' }}>Just now</span>
                            </div>
                            <p className="text-xs" style={{ color: 'var(--slate-500)', lineHeight: '1.4' }}>All campus resources are available for booking.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
