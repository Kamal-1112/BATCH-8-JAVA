import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import AuthLayout from '../components/Shared/AuthLayout';
import Input from '../components/Shared/Input';
import Button from '../components/Shared/Button';
import { Briefcase, Lock, ArrowRight } from 'lucide-react';
import { toast } from 'react-hot-toast';

const StaffLogin = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({ identifier: '', password: '' });

    const handleSubmit = async (e) => {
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
                phone: response.data.phone,
                identifier: response.data.identifier,
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${response.data.identifier}`
            };

            if (userData.role !== 'STAFF') {
                toast.error('Access denied: Staff only');
                return;
            }

            localStorage.setItem('user', JSON.stringify(userData));
            localStorage.setItem('token', userData.token);
            toast.success('Welcome back!');
            navigate('/dashboard');
        } catch (error) {
            console.error('Login error:', error);
            toast.error(error.response?.data?.message || 'Invalid credentials');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Staff Login"
            subtitle="Campus management portal for staff and faculty"
        >
            <form onSubmit={handleSubmit} className="space-y-4" style={{ textAlign: 'left' }}>
                <div style={{ position: 'relative' }}>
                    <Briefcase size={18} style={{ position: 'absolute', right: '16px', top: '42px', color: 'var(--slate-400)' }} />
                    <Input
                        label="Staff ID"
                        placeholder="e.g. STF-789"
                        required
                        value={formData.identifier}
                        onChange={(e) => setFormData({ ...formData, identifier: e.target.value })}
                    />
                </div>
                <div style={{ position: 'relative' }}>
                    <Lock size={18} style={{ position: 'absolute', right: '16px', top: '42px', color: 'var(--slate-400)' }} />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="••••••••"
                        required
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                </div>

                <div className="flex items-center justify-between" style={{ marginBottom: 'var(--spacing-4)' }}>
                    <label className="flex items-center gap-2" style={{ fontSize: '0.875rem', cursor: 'pointer' }}>
                        <input type="checkbox" style={{ accentColor: 'var(--primary)' }} />
                        <span style={{ color: 'var(--slate-600)', fontWeight: 500 }}>Remember me</span>
                    </label>
                </div>

                <Button type="submit" isLoading={isLoading} style={{ width: '100%', padding: 'var(--spacing-4)', borderRadius: 'var(--radius-xl)' }}>
                    Login to Portal
                    {!isLoading && <ArrowRight size={18} style={{ marginLeft: 'var(--spacing-2)' }} />}
                </Button>
            </form>

            <div style={{ marginTop: 'var(--spacing-8)', textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', color: 'var(--slate-500)' }}>
                    New staff member? {' '}
                    <Link to="/register/staff" style={{ color: 'var(--emerald-600)', fontWeight: 700, textDecoration: 'none' }}>
                        Sign Up Here
                    </Link>
                </p>
                <p style={{ fontSize: '0.875rem', color: 'var(--slate-500)', marginTop: 'var(--spacing-2)' }}>
                    Not a staff member? {' '}
                    <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 700, textDecoration: 'none' }}>
                        Student Login
                    </Link>
                </p>
            </div>
        </AuthLayout>
    );
};

export default StaffLogin;
