import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { BarChart3, Box, CalendarCheck, LogOut, Menu, X, Bell, Search, User, Sparkles } from 'lucide-react';
import { toast } from 'react-hot-toast';
import './Components.css';

const StaffLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [user] = useState(() => {
        const storedUser = localStorage.getItem('user');
        return storedUser ? JSON.parse(storedUser) : null;
    });
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }
    }, [user, navigate]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        toast.success('Logged out successfully');
        navigate('/login');
    };

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: BarChart3 },
        { name: 'View Resources', path: '/resources', icon: Box },
        { name: 'My Bookings', path: '/bookings', icon: CalendarCheck },
        { name: 'My Profile', path: '/profile', icon: User },
    ];

    const getPageTitle = () => {
        const item = navItems.find(item => item.path === location.pathname);
        return item ? item.name : 'Staff Portal';
    };

    if (!user) return <div style={{ padding: '20px', color: 'var(--slate-800)' }}>Initializing Staff Portal...</div>;

    return (
        <div className="layout">
            {/* Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="sidebar-overlay lg-hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
                <div className="flex flex-col h-full">
                    {/* Logo */}
                    <div className="sidebar-header">
                        <div className="logo-container">
                            <div className="logo-box" style={{ background: 'var(--emerald-600)' }}>S</div>
                            <div>
                                <h1 className="font-extrabold text-lg" style={{ color: 'var(--slate-800)', lineHeight: '1.2' }}>Staff</h1>
                                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--slate-400)' }}>PORTAL</p>
                            </div>
                        </div>
                        <button onClick={() => setIsSidebarOpen(false)} className="icon-btn lg-hidden">
                            <X size={20} />
                        </button>
                    </div>

                    {/* Nav Links */}
                    <nav className="nav-list">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                                onClick={() => setIsSidebarOpen(false)}
                            >
                                <item.icon size={20} />
                                <span className="font-semibold">{item.name}</span>
                            </NavLink>
                        ))}
                    </nav>

                    {/* Footer */}
                    <div className="sidebar-footer">
                        <button
                            onClick={handleLogout}
                            className="btn btn-ghost"
                            style={{ width: '100%', justifyContent: 'flex-start', color: 'var(--rose-600)' }}
                        >
                            <LogOut size={20} />
                            <span className="font-semibold text-sm">Logout</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="main-content">
                {/* Top Navbar */}
                <header className="header">
                    <div className="header-left">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="icon-btn lg-hidden"
                        >
                            <Menu size={24} />
                        </button>
                        <h2 className="text-xl font-bold lg-block hidden" style={{ color: 'var(--slate-800)' }}>
                            {getPageTitle()}
                        </h2>
                    </div>

                    {/* Actions */}
                    <div className="header-right">
                        <div className="search-bar">
                            <Search size={18} style={{ color: 'var(--slate-400)' }} />
                            <input
                                type="text"
                                placeholder="Search inventory..."
                                className="search-input"
                            />
                        </div>
                        <button className="icon-btn">
                            <Bell size={20} />
                            <span className="notification-dot"></span>
                        </button>
                        <div className="divider-v"></div>
                        <div className="user-profile">
                            <div className="user-info">
                                <p className="text-sm font-bold" style={{ color: 'var(--slate-800)' }}>{user.name}</p>
                                <p className="text-xs font-semibold uppercase" style={{ color: 'var(--emerald-600)', letterSpacing: '0.05em' }}>Faculty</p>
                            </div>
                            <img
                                src={user.avatar}
                                alt="Avatar"
                                className="avatar"
                                style={{ border: '2px solid var(--emerald-100)' }}
                            />
                        </div>
                    </div>
                </header>

                <main className="page-container">
                    <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default StaffLayout;
