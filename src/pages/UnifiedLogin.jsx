import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthLayout from '../components/Shared/AuthLayout';
import Input from '../components/Shared/Input';
import Button from '../components/Shared/Button';
import { User, Shield, Briefcase, Lock, ArrowRight, ChevronLeft } from 'lucide-react';
import { toast } from 'react-hot-toast';
import api from '../services/api';

const UnifiedLogin = () => {
    const navigate = useNavigate();
    const [role, setRole] = useState(null); // 'STUDENT', 'STAFF', 'ADMIN'
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({ identifier: '', password: '' });

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const response = await api.post('/auth/login', {
                identifier: formData.identifier,
                password: formData.password
            });

            const userData = {
                token: response.data.token,
                role: response.data.role,
                name: response.data.name,
                email: response.data.email,
                identifier: response.data.identifier,
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${response.data.identifier}`
            };

            localStorage.setItem('user', JSON.stringify(userData));
            toast.success(`Welcome back, ${userData.name}!`);
            navigate('/dashboard');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Invalid credentials or connection error');
        } finally {
            setIsLoading(false);
        }
    };

    if (!role) {
        return (
            <AuthLayout
                title="Campus Portal"
                subtitle="Select your role to access the management system"
            >
                <div className="grid grid-cols-1 gap-4">
                    <button
                        onClick={() => setRole('STUDENT')}
                        className="card"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--spacing-4)',
                            cursor: 'pointer',
                            textAlign: 'left',
                            border: '1px solid var(--slate-200)',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        <div style={{ padding: 'var(--spacing-3)', background: 'var(--primary-light)', color: 'var(--primary)', borderRadius: 'var(--radius-xl)' }}>
                            <User size={24} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <h3 className="font-bold" style={{ color: 'var(--slate-800)' }}>Student Login</h3>
                            <p style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>Access resources & bookings</p>
                        </div>
                        <ArrowRight size={18} style={{ color: 'var(--slate-300)' }} />
                    </button>

                    <button
                        onClick={() => setRole('STAFF')}
                        className="card"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--spacing-4)',
                            cursor: 'pointer',
                            textAlign: 'left',
                            border: '1px solid var(--slate-200)',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        <div style={{ padding: 'var(--spacing-3)', background: 'var(--emerald-50)', color: 'var(--emerald-600)', borderRadius: 'var(--radius-xl)' }}>
                            <Briefcase size={24} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <h3 className="font-bold" style={{ color: 'var(--slate-800)' }}>Staff Portal</h3>
                            <p style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>Manage facilities & approvals</p>
                        </div>
                        <ArrowRight size={18} style={{ color: 'var(--slate-300)' }} />
                    </button>

                    <button
                        onClick={() => setRole('ADMIN')}
                        className="card"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--spacing-4)',
                            cursor: 'pointer',
                            textAlign: 'left',
                            background: 'var(--slate-900)',
                            color: 'white',
                            border: 'none',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        <div style={{ padding: 'var(--spacing-3)', background: 'rgba(255,255,255,0.1)', color: 'white', borderRadius: 'var(--radius-xl)' }}>
                            <Shield size={24} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <h3 className="font-bold">System Admin</h3>
                            <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>Audit & configuration</p>
                        </div>
                        <ArrowRight size={18} style={{ color: 'rgba(255,255,255,0.3)' }} />
                    </button>
                </div>
            </AuthLayout>
        );
    }

    const roleConfig = {
        STUDENT: { title: 'Student Login', color: 'var(--primary)' },
        STAFF: { title: 'Staff Portal', color: 'var(--emerald-600)' },
        ADMIN: { title: 'Admin Access', color: 'var(--slate-800)' }
    };

    return (
        <AuthLayout
            title={roleConfig[role].title}
            subtitle="Please enter your credentials to continue"
        >
            <button
                onClick={() => setRole(null)}
                style={{
                    position: 'absolute',
                    top: 'var(--spacing-6)',
                    left: 'var(--spacing-6)',
                    border: 'none',
                    background: 'transparent',
                    color: 'var(--slate-400)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    cursor: 'pointer',
                    fontSize: '0.875rem',
                    fontWeight: 600
                }}
            >
                <ChevronLeft size={16} />
                Back
            </button>

            <form onSubmit={handleLogin} className="space-y-4" style={{ textAlign: 'left' }}>
                <Input
                    label={role === 'STAFF' ? 'Staff ID' : role === 'ADMIN' ? 'Admin Email/ID' : 'Student ID'}
                    placeholder={role === 'ADMIN' ? 'admin' : 'Enter ID'}
                    required
                    value={formData.identifier}
                    onChange={(e) => setFormData({ ...formData, identifier: e.target.value })}
                />
                <Input
                    label="Password"
                    type="password"
                    placeholder="••••••••"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />

                <Button
                    type="submit"
                    isLoading={isLoading}
                    style={{
                        width: '100%',
                        marginTop: 'var(--spacing-4)',
                        backgroundColor: role === 'ADMIN' ? 'var(--slate-900)' : roleConfig[role].color
                    }}
                >
                    Sign In
                </Button>
            </form>
            <div style={{ marginTop: 'var(--spacing-8)', textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', color: 'var(--slate-500)' }}>
                    Don't have an account yet? {' '}
                    <Link
                        to={role === 'STAFF' ? "/register/staff" : "/register/student"}
                        style={{ color: role === 'STAFF' ? 'var(--emerald-600)' : 'var(--primary)', fontWeight: 700, textDecoration: 'none' }}
                    >
                        Create {role === 'STAFF' ? 'Staff' : 'Student'} Account
                    </Link>
                </p>
            </div>
        </AuthLayout>
    );
};

export default UnifiedLogin;
