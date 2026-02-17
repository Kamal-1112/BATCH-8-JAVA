import React from 'react';
import {
    Users as UsersIcon,
    Database as ResourcesIcon,
    Calendar as BookingsIcon,
    ArrowUpRight
} from 'lucide-react';
import { Card, Badge } from '../../components/common';

// eslint-disable-next-line no-unused-vars
const StatCard = ({ title, value, icon: IconComp, color }) => (
    <Card className="flex items-center justify-between">
        <div>
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
        </div>
        <div className={`rounded-full p-3 ${color}`}>
            <IconComp className="h-6 w-6" />
        </div>
    </Card>
);

const Dashboard = () => {
    const stats = [
        { title: 'Total Users', value: '1,284', icon: UsersIcon, color: 'bg-blue-100 text-blue-600' },
        { title: 'Total Resources', value: '42', icon: ResourcesIcon, color: 'bg-purple-100 text-purple-600' },
        { title: 'Active Bookings', value: '18', icon: BookingsIcon, color: 'bg-green-100 text-green-600' },
    ];

    const recentBookings = [
        { id: '1', resource: 'Conference Room A', user: 'Alice Smith', date: '2024-05-20', status: 'APPROVED' },
        { id: '2', resource: 'Projector #4', user: 'Bob Johnson', date: '2024-05-21', status: 'PENDING' },
        { id: '3', resource: 'Lab 201', user: 'Charlie Brown', date: '2024-05-22', status: 'REJECTED' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
                <p className="text-slate-500">Welcome to the Campus Resource Management System.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {stats.map((stat) => (
                    <StatCard key={stat.title} {...stat} />
                ))}
            </div>

            <Card title="Recent Bookings">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                            <tr>
                                <th className="px-4 py-3 font-semibold">Resource</th>
                                <th className="px-4 py-3 font-semibold">User</th>
                                <th className="px-4 py-3 font-semibold">Date</th>
                                <th className="px-4 py-3 font-semibold">Status</th>
                                <th className="px-4 py-3 font-semibold">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {recentBookings.map((booking) => (
                                <tr key={booking.id} className="hover:bg-slate-50">
                                    <td className="px-4 py-3 font-medium text-slate-900">{booking.resource}</td>
                                    <td className="px-4 py-3 text-slate-600">{booking.user}</td>
                                    <td className="px-4 py-3 text-slate-600">{booking.date}</td>
                                    <td className="px-4 py-3">
                                        <Badge color={
                                            booking.status === 'APPROVED' ? 'green' :
                                                booking.status === 'PENDING' ? 'yellow' : 'red'
                                        }>
                                            {booking.status}
                                        </Badge>
                                    </td>
                                    <td className="px-4 py-3">
                                        <button className="text-primary-600 hover:text-primary-700">
                                            <ArrowUpRight className="h-4 w-4" />
                                        </button>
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

export default Dashboard;
