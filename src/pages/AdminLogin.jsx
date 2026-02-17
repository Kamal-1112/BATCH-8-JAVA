import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import AuthLayout from '../components/Shared/AuthLayout';
import Input from '../components/Shared/Input';
import Button from '../components/Shared/Button';
import { Shield, Key, LogIn } from 'lucide-react';
import { toast } from 'react-hot-toast';

const AdminLogin = () => {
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

            if (userData.role !== 'ADMIN') {
                toast.error('Access denied: Admins only');
                return;
            }

            localStorage.setItem('user', JSON.stringify(userData));
            localStorage.setItem('token', userData.token);
            toast.success('Admin authentication successful');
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
            title="Admin Portal"
            subtitle="Secure management access for system administrators"
            bgGradient="linear-gradient(135deg, var(--slate-800) 0%, var(--slate-900) 100%)"
        >
            <form onSubmit={handleSubmit} className="space-y-4" style={{ textAlign: 'left' }}>
                <div style={{ position: 'relative' }}>
                    <Shield size={18} style={{ position: 'absolute', right: '16px', top: '42px', color: 'var(--slate-400)' }} />
                    <Input
                        label="Administrator Email/ID"
                        placeholder="admin"
                        required
                        value={formData.identifier}
                        onChange={(e) => setFormData({ ...formData, identifier: e.target.value })}
                    />
                </div>
                <div style={{ position: 'relative' }}>
                    <Key size={18} style={{ position: 'absolute', right: '16px', top: '42px', color: 'var(--slate-400)' }} />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="••••••••"
                        required
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                </div>

                <div style={{
                    background: 'var(--slate-50)',
                    padding: 'var(--spacing-3)',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.75rem',
                    color: 'var(--slate-500)',
                    border: '1px solid var(--slate-200)',
                    marginBottom: 'var(--spacing-6)'
                }}>
                    <strong>Note:</strong> All administrative actions are logged and subject to security audit.
                </div>

                <Button type="submit" isLoading={isLoading} style={{
                    width: '100%',
                    padding: 'var(--spacing-4)',
                    borderRadius: 'var(--radius-xl)',
                    background: 'var(--slate-900)',
                    color: 'white'
                }}>
                    Enter Dashboard
                    {!isLoading && <LogIn size={18} style={{ marginLeft: 'var(--spacing-2)' }} />}
                </Button>
            </form>

            <div style={{ marginTop: 'var(--spacing-8)', textAlign: 'center' }}>
                <Link to="/login" style={{ fontSize: '0.875rem', color: 'var(--slate-500)', textDecoration: 'none', fontWeight: 600 }}>
                    ← Back to Student Login
                </Link>
            </div>
        </AuthLayout>
    );
};

export default AdminLogin;
