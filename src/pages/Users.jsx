import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, Filter } from 'lucide-react';
import Button from '../components/Shared/Button';
import Input from '../components/Shared/Input';
import Table from '../components/Shared/Table';
import StatusBadge from '../components/Shared/StatusBadge';
import { toast } from 'react-hot-toast';
import api from '../services/api';

const Users = () => {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);

    const fetchUsers = async () => {
        setIsLoading(true);
        try {
            const response = await api.get('/users');
            setUsers(response.data);
        } catch {
            toast.error('Failed to fetch users');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const filteredUsers = users.filter(user =>
    (user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;
        try {
            await api.delete(`/users/${id}`);
            toast.success('User deleted successfully');
            fetchUsers();
        } catch (error) {
            toast.error(error.message);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const userData = Object.fromEntries(formData.entries());

        try {
            if (editingUser) {
                await api.put(`/users/${editingUser.id}`, userData);
                toast.success('User updated successfully');
            } else {
                // Registration should normally happen through Register.jsx
                // But if Admin adds user, we might need a specific endpoint or use register
                await api.post('/auth/register', userData);
                toast.success('User created successfully');
            }
            setIsModalOpen(false);
            setEditingUser(null);
            fetchUsers();
        } catch (error) {
            toast.error(error.message);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md-flex-row items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold" style={{ color: 'var(--slate-800)' }}>User Management</h1>
                    <p style={{ color: 'var(--slate-500)', fontSize: '0.875rem' }}>Manage campus students and staff members</p>
                </div>
                <Button onClick={() => { setEditingUser(null); setIsModalOpen(true); }} style={{ width: '100%' }}>
                    <Plus size={20} />
                    Add New User
                </Button>
            </div>

            {/* Filters & Search */}
            <div className="card" style={{ padding: 'var(--spacing-4)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
                <div style={{ position: 'relative', flex: 1 }}>
                    <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--slate-400)' }} size={18} />
                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="form-input"
                        style={{ paddingLeft: '40px' }}
                    />
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" style={{ flex: 1 }}>
                        <Filter size={18} />
                        Filters
                    </Button>
                </div>
            </div>

            {/* Users Table */}
            <Table
                headers={['Name', 'Identifier', 'Role', 'Status', 'Actions']}
                data={filteredUsers}
                isLoading={isLoading}
                renderRow={(user) => (
                    <tr key={user.id}>
                        <td>
                            <div className="flex items-center gap-3">
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    backgroundColor: 'var(--primary-light)',
                                    color: 'var(--primary)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 'bold'
                                }}>
                                    {user.name?.charAt(0) || 'U'}
                                </div>
                                <div className="flex flex-col">
                                    <div className="font-bold" style={{ color: 'var(--slate-800)' }}>{user.name}</div>
                                    <div className="text-xs font-medium" style={{ color: 'var(--slate-400)' }}>{user.email}</div>
                                </div>
                            </div>
                        </td>
                        <td className="text-sm font-medium" style={{ color: 'var(--slate-600)' }}>{user.identifier}</td>
                        <td>
                            <StatusBadge status={user.role} />
                        </td>
                        <td>
                            <StatusBadge status="ACTIVE" /> {/* Backend User model doesn't have status yet, default to ACTIVE */}
                        </td>
                        <td>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => { setEditingUser(user); setIsModalOpen(true); }}
                                    className="icon-btn"
                                >
                                    <Edit2 size={18} />
                                </button>
                                <button
                                    onClick={() => handleDelete(user.id)}
                                    className="icon-btn"
                                    style={{ color: 'var(--rose-600)' }}
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </td>
                    </tr>
                )}
            />

            {/* User Modal */}
            {isModalOpen && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(4px)' }} onClick={() => setIsModalOpen(false)}></div>
                    <div className="card" style={{ position: 'relative', width: '100%', maxWidth: '448px', padding: 0, overflow: 'hidden' }}>
                        <div style={{ padding: 'var(--spacing-6)', borderBottom: '1px solid var(--slate-100)' }}>
                            <h3 className="text-xl font-bold" style={{ color: 'var(--slate-800)' }}>{editingUser ? 'Edit User' : 'Add New User'}</h3>
                            <p style={{ fontSize: '0.875rem', color: 'var(--slate-500)' }}>Fill in the details below</p>
                        </div>
                        <form onSubmit={handleSave} style={{ padding: 'var(--spacing-6)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
                            <Input label="Full Name" name="name" defaultValue={editingUser?.name} required placeholder="e.g. John Doe" />
                            <Input label="Email Address" name="email" type="email" defaultValue={editingUser?.email} required placeholder="e.g. john@example.com" />
                            <Input label="Identifier (Roll No/Staff ID)" name="identifier" defaultValue={editingUser?.identifier} required placeholder="e.g. STU001" />
                            {!editingUser && <Input label="Password" name="password" type="password" required placeholder="Temporary password" />}
                            <div className="input-group">
                                <label className="input-label">Role</label>
                                <select name="role" defaultValue={editingUser?.role || 'STUDENT'} className="form-input">
                                    <option value="STUDENT">Student</option>
                                    <option value="STAFF">Staff</option>
                                    <option value="ADMIN">Admin</option>
                                </select>
                            </div>
                            <div className="flex gap-3" style={{ paddingTop: 'var(--spacing-4)' }}>
                                <Button variant="secondary" onClick={() => setIsModalOpen(false)} style={{ flex: 1 }}>Cancel</Button>
                                <Button type="submit" style={{ flex: 1 }}>Save Changes</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Users;
