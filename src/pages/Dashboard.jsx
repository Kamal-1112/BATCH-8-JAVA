import React, { useState, useEffect } from 'react';
import { Users as UsersIcon, Box, CalendarCheck, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';
import StatusBadge from '../components/Shared/StatusBadge';
import api from '../services/api';
import { toast } from 'react-hot-toast';

const Dashboard = () => {
    const [stats, setStats] = useState([
        { label: 'Total Users', value: '0', icon: UsersIcon, color: 'blue' },
        { label: 'Total Resources', value: '0', icon: Box, color: 'emerald' },
        { label: 'Active Bookings', value: '0', icon: CalendarCheck, color: 'amber' },
        { label: 'Pending Requests', value: '0', icon: Clock, color: 'rose' },
    ]);
    const [recentActivities, setRecentActivities] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchDashboardData = async () => {
        setIsLoading(true);
        try {
            const [usersRes, resourcesRes, bookingsRes] = await Promise.all([
                api.get('/users'),
                api.get('/resources'),
                api.get('/bookings')
            ]);

            const usersCount = usersRes.data.length;
            const resourcesCount = resourcesRes.data.length;
            const bookingsCount = bookingsRes.data.length;
            const pendingCount = bookingsRes.data.filter(b => b.status === 'PENDING').length;

            setStats([
                { label: 'Total Users', value: usersCount.toString(), icon: UsersIcon, color: 'blue' },
                { label: 'Total Resources', value: resourcesCount.toString(), icon: Box, color: 'emerald' },
                { label: 'Active Bookings', value: bookingsCount.toString(), icon: CalendarCheck, color: 'amber' },
                { label: 'Pending Requests', value: pendingCount.toString(), icon: Clock, color: 'rose' },
            ]);

            // Map bookings to activities
            const activities = bookingsRes.data.slice(0, 5).map(b => ({
                id: b.id,
                type: 'BOOKING',
                user: b.user?.name || 'Unknown',
                action: `Requested ${b.resource?.name || 'Resource'}`,
                time: new Date(b.date).toLocaleDateString(),
                status: b.status
            }));
            setRecentActivities(activities);

        } catch {
            toast.error('Failed to load dashboard data');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold" style={{ color: 'var(--slate-800)' }}>Welcome Back, Admin</h1>
                <p style={{ color: 'var(--slate-500)', fontSize: '0.875rem' }}>Here's what's happening on your campus today</p>
            </div>

            {/* Stats Grid */}
            <div className="grid md-grid-cols-2 lg-grid-cols-4 gap-6">
                {stats.map((stat, idx) => {
                    const colorMap = {
                        blue: 'var(--primary)',
                        emerald: 'var(--emerald-600)',
                        amber: 'var(--amber-600)',
                        rose: 'var(--rose-600)'
                    };
                    const bgColorMap = {
                        blue: 'var(--primary-light)',
                        emerald: 'var(--emerald-50)',
                        amber: 'var(--amber-50)',
                        rose: 'var(--rose-50)'
                    };
                    return (
                        <div key={idx} className="card">
                            <div style={{
                                padding: 'var(--spacing-3)',
                                width: 'fit-content',
                                borderRadius: 'var(--radius-xl)',
                                marginBottom: 'var(--spacing-4)',
                                backgroundColor: bgColorMap[stat.color],
                                color: colorMap[stat.color]
                            }}>
                                <stat.icon size={24} />
                            </div>
                            <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--slate-400)' }}>{stat.label}</p>
                            <h3 className="text-3xl font-extrabold" style={{ color: 'var(--slate-800)' }}>{isLoading ? '...' : stat.value}</h3>
                        </div>
                    );
                })}
            </div>

            <div className="grid lg-grid-cols-3 gap-8">
                {/* Recent Activity */}
                <div style={{ gridColumn: 'span 2' }}>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold flex items-center gap-2" style={{ color: 'var(--slate-800)' }}>
                            <TrendingUp size={20} style={{ color: 'var(--primary)' }} />
                            Recent System Activity
                        </h3>
                        <button className="btn btn-ghost" style={{ fontSize: '0.75rem', padding: 'var(--spacing-1) var(--spacing-2)', color: 'var(--primary)' }}>View All</button>
                    </div>

                    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                        {isLoading ? (
                            <div className="p-12 text-center text-slate-400">Loading activities...</div>
                        ) : recentActivities.length === 0 ? (
                            <div className="p-12 text-center text-slate-400">No recent activity</div>
                        ) : recentActivities.map((activity, idx) => (
                            <div key={activity.id} style={{
                                padding: 'var(--spacing-6)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'between',
                                borderBottom: idx !== recentActivities.length - 1 ? '1px solid var(--slate-50)' : 'none'
                            }}>
                                <div className="flex items-center gap-4" style={{ flex: 1 }}>
                                    <div style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: 'var(--radius-xl)',
                                        backgroundColor: 'var(--slate-50)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        border: '1px solid var(--slate-100)'
                                    }}>
                                        {activity.type === 'BOOKING' && <CalendarCheck style={{ color: 'var(--amber-600)' }} size={20} />}
                                        {activity.type === 'USER' && <UsersIcon style={{ color: 'var(--primary)' }} size={20} />}
                                        {activity.type === 'RESOURCE' && <Box style={{ color: 'var(--emerald-600)' }} size={20} />}
                                    </div>
                                    <div>
                                        <h4 className="font-bold" style={{ color: 'var(--slate-800)', marginBottom: '4px' }}>{activity.action}</h4>
                                        <p className="text-xs font-bold uppercase tracking-tighter" style={{ color: 'var(--slate-400)' }}>by {activity.user} • {activity.time}</p>
                                    </div>
                                </div>
                                <StatusBadge status={activity.status} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-4">
                    <h3 className="font-bold" style={{ color: 'var(--slate-800)' }}>System Overview</h3>
                    <div className="card" style={{ background: 'var(--slate-900)', color: 'white', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ position: 'relative', zIndex: 1, padding: 'var(--spacing-4)' }}>
                            <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--emerald-600)' }}>
                                <CheckCircle2 size={14} />
                                System Status: Optimal
                            </div>
                            <h4 className="text-2xl font-bold mb-6" style={{ fontStyle: 'italic', lineHeight: '1.2' }}>Everything is running smoothly today.</h4>
                            <ul className="space-y-4 mb-8" style={{ listStyle: 'none' }}>
                                <li className="flex items-center gap-3 text-sm font-medium" style={{ color: 'var(--slate-300)' }}>
                                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--emerald-600)' }}></div>
                                    Database Synced
                                </li>
                                <li className="flex items-center gap-3 text-sm font-medium" style={{ color: 'var(--slate-300)' }}>
                                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--emerald-600)' }}></div>
                                    Security Patch v4.2 Active
                                </li>
                            </ul>
                            <button className="btn btn-primary" style={{ width: '100%', background: 'white', color: 'var(--slate-900)' }}>
                                Download System Report
                            </button>
                        </div>
                        {/* Abstract Background elements */}
                        <div style={{ position: 'absolute', top: 0, right: 0, width: '128px', height: '128px', background: 'rgba(5, 150, 105, 0.2)', borderRadius: '50%', filter: 'blur(32px)', transform: 'translate(40px, -40px)' }}></div>
                        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '96px', height: '96px', background: 'rgba(37, 99, 235, 0.2)', borderRadius: '50%', filter: 'blur(32px)', transform: 'translate(-40px, 40px)' }}></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
