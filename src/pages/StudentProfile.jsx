import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, Lock, Save, Camera } from 'lucide-react';
import Input from '../components/Shared/Input';
import Button from '../components/Shared/Button';
import { toast } from 'react-hot-toast';
import api from '../services/api';

const StudentProfile = () => {
    const [user, setUser] = useState({ name: '', role: '', email: '', avatar: '' });
    const [formData, setFormData] = useState({ phone: '', password: '', confirmPassword: '' });
    const [isUpdating, setIsUpdating] = useState(false);

    const fetchProfile = async () => {
        try {
            const response = await api.get('/profile');
            setUser(response.data);
            setFormData(prev => ({ ...prev, phone: response.data.phone || '' }));
        } catch {
            toast.error('Failed to load profile');
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const handleUpdate = async (e) => {
        e.preventDefault();
        if (formData.password && formData.password !== formData.confirmPassword) {
            return toast.error('Passwords do not match');
        }

        setIsUpdating(true);
        try {
            const updatePayload = {
                phone: formData.phone
            };
            if (formData.password) {
                updatePayload.password = formData.password;
            }

            await api.patch('/profile', updatePayload);
            toast.success('Profile updated successfully');
            setFormData(prev => ({ ...prev, password: '', confirmPassword: '' }));
            fetchProfile();
        } catch (error) {
            toast.error(error.message || 'Update failed');
        } finally {
            setIsUpdating(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h1 className="text-2xl font-black" style={{ color: 'var(--slate-800)' }}>My Profile</h1>
                <p className="text-sm" style={{ color: 'var(--slate-500)' }}>Manage your personal information and security</p>
            </div>

            <div className="card space-y-8">
                {/* Profile Header */}
                <div className="flex items-center gap-6 pb-8 border-b border-slate-100">
                    <div style={{ position: 'relative' }}>
                        <div style={{
                            width: '100px',
                            height: '100px',
                            borderRadius: '50%',
                            border: '4px solid var(--slate-50)',
                            background: 'var(--primary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white'
                        }}>
                            <User size={40} />
                        </div>
                        <button className="icon-btn" style={{ position: 'absolute', bottom: 0, right: 0, background: 'var(--primary)', color: 'white', border: '2px solid white' }}>
                            <Camera size={14} />
                        </button>
                    </div>
                    <div>
                        <h2 className="text-xl font-bold" style={{ color: 'var(--slate-800)' }}>{user.name}</h2>
                        <span className="badge badge-student" style={{ marginTop: '4px', display: 'inline-block' }}>{user.role}</span>
                    </div>
                </div>

                <form onSubmit={handleUpdate} className="grid gap-6">
                    <div className="grid md-grid-cols-2 gap-6">
                        <Input
                            label="Full Name"
                            disabled
                            value={user.name || ''}
                            placeholder="Your Name"
                        />
                        <Input
                            label="Email Address"
                            disabled
                            value={user.email || ''}
                            placeholder="email@campus.edu"
                        />
                    </div>

                    <div className="grid md-grid-cols-2 gap-6">
                        <Input
                            label="Phone Number"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+1 (555) 000-0000"
                        />
                        <div className="p-4 bg-slate-50 rounded-xl" style={{ border: '1px solid var(--slate-100)' }}>
                            <p className="text-xs font-bold text-slate-400 uppercase mb-2">Role Management</p>
                            <p className="text-sm text-slate-500 italic">Roles can only be changed by System Administrators.</p>
                        </div>
                    </div>

                    <hr style={{ border: 'none', borderTop: '1px solid var(--slate-100)', margin: 'var(--spacing-4) 0' }} />

                    <div className="space-y-4">
                        <h3 className="font-bold text-slate-700">Change Password</h3>
                        <div className="grid md-grid-cols-2 gap-6">
                            <Input
                                label="New Password"
                                type="password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                placeholder="••••••••"
                            />
                            <Input
                                label="Confirm Password"
                                type="password"
                                value={formData.confirmPassword}
                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end mt-4">
                        <Button type="submit" isLoading={isUpdating} style={{ padding: 'var(--spacing-3) var(--spacing-8)' }}>
                            <Save size={18} style={{ marginRight: '8px' }} />
                            Save Changes
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default StudentProfile;
