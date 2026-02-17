import React, { useState } from 'react';
import { User, LogOut, Bell } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const [showDropdown, setShowDropdown] = useState(false);

    return (
        <nav className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-8 shadow-sm">
            <div className="flex items-center">
                <span className="text-sm font-medium text-slate-500">Welcome back, </span>
                <span className="ml-1 text-sm font-semibold text-slate-900">{user?.name}</span>
            </div>

            <div className="flex items-center space-x-4">
                <button className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
                    <Bell className="h-5 w-5" />
                </button>

                <div className="relative">
                    <button
                        onClick={() => setShowDropdown(!showDropdown)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-primary-600 focus:outline-none"
                    >
                        <User className="h-5 w-5" />
                    </button>

                    {showDropdown && (
                        <div className="absolute right-0 mt-2 w-48 rounded-md border border-slate-200 bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5">
                            <div className="px-4 py-2 text-xs text-slate-400">Signed in as {user?.email}</div>
                            <button
                                onClick={logout}
                                className="flex w-full items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                            >
                                <LogOut className="mr-2 h-4 w-4" />
                                Sign Out
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
