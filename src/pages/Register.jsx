import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useParams } from 'react-router-dom';
import AuthLayout from '../components/Shared/AuthLayout';
import Input from '../components/Shared/Input';
import Button from '../components/Shared/Button';
import { User, Mail, Lock, BookOpen, GraduationCap, ArrowRight, UserPlus } from 'lucide-react';
import { toast } from 'react-hot-toast';
import api from '../services/api';

const Register = () => {
    const { type } = useParams();
    const navigate = useNavigate();
    const [role, setRole] = useState(type?.toUpperCase() === 'STAFF' ? 'STAFF' : 'STUDENT');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (type) {
            setRole(type.toUpperCase() === 'STAFF' ? 'STAFF' : 'STUDENT');
        }
    }, [type]);

    const [formData, setFormData] = useState({
        name: '',
        identifier: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });

    const handleRoleSelect = (selectedRole) => {
        setRole(selectedRole);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            return toast.error('Passwords do not match');
        }

        setIsLoading(true);
        try {
            console.log('Submitting registration:', { name: formData.name, identifier: formData.identifier, email: formData.email, role });
            const response = await api.post('/auth/register', {
                name: formData.name,
                identifier: formData.identifier,
                email: formData.email,
                phone: formData.phone,
                password: formData.password,
                role: role
            });
            console.log('Registration successful:', response.data);
            toast.success('Account created successfully! Please sign in.');
            navigate('/login');
        } catch (error) {
            console.error('Registration error:', error);
            console.error('Error details:', { message: error.message, response: error.response });
            toast.error(error.message || 'Registration failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthLayout
            title={role === 'STAFF' ? 'Staff Registration' : 'Student Registration'}
            subtitle={role === 'STAFF' ? 'Create your faculty access account' : 'Join our student resource community'}
        >
            {/* Role Selection Tabs */}
            {!type && (
                <div className="flex gap-2 p-1 bg-slate-100 rounded-xl mb-8">
                    <button
                        type="button"
                        onClick={() => handleRoleSelect('STUDENT')}
                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${role === 'STUDENT'
                            ? 'bg-white text-primary shadow-sm'
                            : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        <GraduationCap size={18} />
                        Student
                    </button>
                    <button
                        type="button"
                        onClick={() => handleRoleSelect('STAFF')}
                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${role === 'STAFF'
                            ? 'bg-white text-emerald-600 shadow-sm'
                            : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        <BookOpen size={18} />
                        Staff
                    </button>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" style={{ textAlign: 'left' }}>
                <Input
                    label="Full Name"
                    placeholder="Enter your full name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />

                <div className="grid grid-cols-1 md-grid-cols-2 gap-4">
                    <Input
                        label={role === 'STUDENT' ? 'Student ID' : 'Staff ID'}
                        placeholder={role === 'STUDENT' ? 'e.g. ST12345' : 'e.g. STF789'}
                        required
                        value={formData.identifier}
                        onChange={(e) => setFormData({ ...formData, identifier: e.target.value })}
                    />
                    <Input
                        label="Campus Email"
                        type="email"
                        placeholder="email@campus.edu"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                </div>

                <div className="mb-4">
                    <Input
                        label="Phone Number"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                </div>

                <div className="grid grid-cols-1 md-grid-cols-2 gap-4">
                    <Input
                        label="Password"
                        type="password"
                        placeholder="••••••••"
                        required
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                    <Input
                        label="Confirm Password"
                        type="password"
                        placeholder="••••••••"
                        required
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    />
                </div>

                <div className="pt-4">
                    <Button
                        type="submit"
                        isLoading={isLoading}
                        style={{
                            width: '100%',
                            padding: 'var(--spacing-4)',
                            borderRadius: 'var(--radius-xl)',
                            backgroundColor: role === 'STUDENT' ? 'var(--primary)' : 'var(--emerald-600)'
                        }}
                    >
                        Create {role === 'STUDENT' ? 'Student' : 'Staff'} Account
                        {!isLoading && <UserPlus size={18} style={{ marginLeft: 'var(--spacing-2)' }} />}
                    </Button>
                </div>
            </form>

            <div style={{ marginTop: 'var(--spacing-8)', textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', color: 'var(--slate-500)' }}>
                    Already have an account? {' '}
                    <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 700, textDecoration: 'none' }}>
                        Sign In
                    </Link>
                </p>
            </div>
        </AuthLayout>
    );
};

export default Register;
