import React, { useState } from 'react';
import { Clock, Calendar, Database, Search } from 'lucide-react';
import { Card, Badge, Input, Button } from '../../components/common';

const BookingHistory = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const history = [
        { id: '1', resource: 'Conference Room A', date: '2024-05-20', time: '10:00 - 12:00', status: 'APPROVED' },
        { id: '2', resource: 'Projector Dell-01', date: '2024-05-18', time: '14:00 - 16:00', status: 'REJECTED', reason: 'Maintenance' },
        { id: '3', resource: 'Lab 101', date: '2024-05-15', time: '09:00 - 11:00', status: 'APPROVED' },
        { id: '4', resource: 'Conference Room B', date: '2024-05-25', time: '11:00 - 13:00', status: 'PENDING' },
    ];

    const filteredHistory = history.filter(h =>
        h.resource.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">My Bookings</h1>
                    <p className="text-slate-500">Track your resource requests and booking history.</p>
                </div>
            </div>

            <Card>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                        placeholder="Search bookings by resource name..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </Card>

            <div className="grid gap-4">
                {filteredHistory.map((item) => (
                    <Card key={item.id} className="hover:border-primary-200 transition-colors">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                            <div className="flex items-start space-x-4">
                                <div className={`rounded-lg p-3 ${item.status === 'APPROVED' ? 'bg-green-50 text-green-600' :
                                        item.status === 'PENDING' ? 'bg-yellow-50 text-yellow-600' : 'bg-red-50 text-red-600'
                                    }`}>
                                    <Database className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 text-lg">{item.resource}</h3>
                                    <div className="flex flex-wrap gap-4 mt-1 text-sm text-slate-500">
                                        <div className="flex items-center">
                                            <Calendar className="h-4 w-4 mr-1 text-slate-400" />
                                            {item.date}
                                        </div>
                                        <div className="flex items-center">
                                            <Clock className="h-4 w-4 mr-1 text-slate-400" />
                                            {item.time}
                                        </div>
                                    </div>
                                    {item.reason && (
                                        <p className="mt-2 text-xs text-red-500 font-medium italic">Reason: {item.reason}</p>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-center justify-between md:justify-end md:space-x-6">
                                <Badge color={
                                    item.status === 'APPROVED' ? 'green' :
                                        item.status === 'PENDING' ? 'yellow' : 'red'
                                }>
                                    {item.status}
                                </Badge>
                                {item.status === 'PENDING' && (
                                    <button className="text-sm font-medium text-red-600 hover:text-red-700">Cancel Request</button>
                                )}
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default BookingHistory;
