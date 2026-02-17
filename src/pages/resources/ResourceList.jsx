import React, { useState } from 'react';
import { Search, Filter, Plus, Edit2, Trash2 } from 'lucide-react';
import { Card, Badge, Button, Input } from '../../components/common';
import { useAuth } from '../../context/AuthContext';

const ResourceList = () => {
    const { user } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');

    const resources = [
        { id: '1', name: 'Conference Room A', type: 'Room', capacity: 12, status: 'AVAILABLE' },
        { id: '2', name: 'Projector Dell-01', type: 'Equipment', capacity: 1, status: 'OCCUPIED' },
        { id: '3', name: 'Main Auditorium', type: 'Hall', capacity: 500, status: 'MAINTENANCE' },
        { id: '4', name: 'Lab 101', type: 'Lab', capacity: 30, status: 'AVAILABLE' },
    ];

    const filteredResources = resources.filter(res =>
        res.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        (filterType === 'All' || res.type === filterType)
    );

    const isAdminOrStaff = ['ADMIN', 'STAFF'].includes(user?.role);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Resources</h1>
                    <p className="text-slate-500">View and manage campus resources.</p>
                </div>
                {isAdminOrStaff && (
                    <Button className="flex items-center">
                        <Plus className="mr-2 h-4 w-4" /> Add Resource
                    </Button>
                )}
            </div>

            <Card>
                <div className="flex flex-col space-y-4 md:flex-row md:items-center md:space-x-4 md:space-y-0">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input
                            placeholder="Search resources..."
                            className="pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center space-x-2">
                        <Filter className="h-4 w-4 text-slate-400" />
                        <select
                            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                        >
                            <option value="All">All Types</option>
                            <option value="Room">Room</option>
                            <option value="Equipment">Equipment</option>
                            <option value="Hall">Hall</option>
                            <option value="Lab">Lab</option>
                        </select>
                    </div>
                </div>
            </Card>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredResources.map((res) => (
                    <Card key={res.id} className="relative group">
                        {isAdminOrStaff && (
                            <div className="absolute right-4 top-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="rounded-full p-2 bg-slate-100 text-slate-600 hover:bg-primary-100 hover:text-primary-600 transition-colors">
                                    <Edit2 className="h-4 w-4" />
                                </button>
                                <button className="rounded-full p-2 bg-slate-100 text-slate-600 hover:bg-red-100 hover:text-red-600 transition-colors">
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>
                        )}
                        <div className="mb-4">
                            <Badge color={res.type === 'Room' ? 'blue' : res.type === 'Hall' ? 'purple' : 'green'}>
                                {res.type}
                            </Badge>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900">{res.name}</h3>
                        <div className="mt-4 space-y-2 text-sm text-slate-600">
                            <div className="flex justify-between">
                                <span>Capacity:</span>
                                <span className="font-semibold">{res.capacity} {res.type === 'Equipment' ? 'Unit' : 'Persons'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Status:</span>
                                <Badge color={
                                    res.status === 'AVAILABLE' ? 'green' :
                                        res.status === 'OCCUPIED' ? 'red' : 'yellow'
                                }>
                                    {res.status}
                                </Badge>
                            </div>
                        </div>
                        <div className="mt-6">
                            <Button
                                variant={res.status === 'AVAILABLE' ? 'primary' : 'outline'}
                                className="w-full"
                                disabled={res.status !== 'AVAILABLE'}
                            >
                                {res.status === 'AVAILABLE' ? 'Book Now' : 'Currently Unavailable'}
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default ResourceList;
