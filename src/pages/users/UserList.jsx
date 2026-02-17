import React, { useState } from 'react';
import { Search, Filter, Plus, Edit2, Trash2, Mail, Shield } from 'lucide-react';
import { Card, Badge, Button, Input } from '../../components/common';

const UserList = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterRole, setFilterRole] = useState('All');

    const users = [
        { id: '1', name: 'John Doe', email: 'admin@campus.com', role: 'ADMIN', status: 'ACTIVE' },
        { id: '2', name: 'Alice Smith', email: 'alice.staff@campus.com', role: 'STAFF', status: 'ACTIVE' },
        { id: '3', name: 'Bob Johnson', email: 'bob.student@campus.com', role: 'STUDENT', status: 'ACTIVE' },
        { id: '4', name: 'Charlie Dean', email: 'charlie.student@campus.com', role: 'STUDENT', status: 'INACTIVE' },
    ];

    const filteredUsers = users.filter(u =>
        (u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase())) &&
        (filterRole === 'All' || u.role === filterRole)
    );

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
                    <p className="text-slate-500">Manage campus system users and their roles.</p>
                </div>
                <Button className="flex items-center">
                    <Plus className="mr-2 h-4 w-4" /> Add User
                </Button>
            </div>

            <Card>
                <div className="flex flex-col space-y-4 md:flex-row md:items-center md:space-x-4 md:space-y-0">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input
                            placeholder="Search by name or email..."
                            className="pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center space-x-2">
                        <Filter className="h-4 w-4 text-slate-400" />
                        <select
                            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
                            value={filterRole}
                            onChange={(e) => setFilterRole(e.target.value)}
                        >
                            <option value="All">All Roles</option>
                            <option value="ADMIN">Admin</option>
                            <option value="STAFF">Staff</option>
                            <option value="STUDENT">Student</option>
                        </select>
                    </div>
                </div>
            </Card>

            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                            <tr>
                                <th className="px-4 py-3 font-semibold">User</th>
                                <th className="px-4 py-3 font-semibold">Role</th>
                                <th className="px-4 py-3 font-semibold">Status</th>
                                <th className="px-4 py-3 font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredUsers.map((u) => (
                                <tr key={u.id} className="hover:bg-slate-50">
                                    <td className="px-4 py-3">
                                        <div className="flex items-center">
                                            <div className="h-10 w-10 flex-shrink-0 rounded-full bg-slate-100 flex items-center justify-center">
                                                <span className="text-sm font-semibold text-slate-500">{u.name.charAt(0)}</span>
                                            </div>
                                            <div className="ml-4">
                                                <div className="font-medium text-slate-900">{u.name}</div>
                                                <div className="text-slate-500 text-xs flex items-center mt-0.5">
                                                    <Mail className="h-3 w-3 mr-1" /> {u.email}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center text-slate-600">
                                            <Shield className="h-3 w-3 mr-1.5 text-slate-400" />
                                            {u.role}
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <Badge color={u.status === 'ACTIVE' ? 'green' : 'gray'}>
                                            {u.status}
                                        </Badge>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex space-x-2">
                                            <button className="text-slate-400 hover:text-primary-600">
                                                <Edit2 className="h-4 w-4" />
                                            </button>
                                            <button className="text-slate-400 hover:text-red-600">
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default UserList;
