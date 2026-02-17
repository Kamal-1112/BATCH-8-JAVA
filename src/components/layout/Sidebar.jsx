import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    Database,
    CalendarCheck,
    CheckCircle,
    History
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
    const { user } = useAuth();

    const menuItems = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['ADMIN', 'STAFF', 'STUDENT'] },
        { name: 'Users', path: '/users', icon: Users, roles: ['ADMIN'] },
        { name: 'Resources', path: '/resources', icon: Database, roles: ['ADMIN', 'STAFF', 'STUDENT'] },
        { name: 'All Bookings', path: '/admin/bookings', icon: CalendarCheck, roles: ['ADMIN', 'STAFF'] },
        { name: 'Approval Panel', path: '/admin/approval', icon: CheckCircle, roles: ['ADMIN', 'STAFF'] },
        { name: 'My Bookings', path: '/bookings/history', icon: History, roles: ['STUDENT'] },
    ];

    const filteredItems = menuItems.filter(item => item.roles.includes(user?.role));

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 border-r border-slate-200 bg-white">
            <div className="flex h-16 items-center border-b border-slate-200 px-6">
                <h1 className="text-xl font-bold text-primary-600">Campus RMS</h1>
            </div>

            <nav className="mt-6 space-y-1 px-3">
                {filteredItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors ${isActive
                                ? 'bg-primary-50 text-primary-600'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                            }`
                        }
                    >
                        <item.icon className="mr-3 h-5 w-5" />
                        {item.name}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
