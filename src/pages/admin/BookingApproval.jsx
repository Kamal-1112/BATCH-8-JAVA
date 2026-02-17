import React, { useState } from 'react';
import { Check, X, Clock, User, Database } from 'lucide-react';
import { Card, Badge, Button } from '../../components/common';
import { toast } from 'react-hot-toast';

const BookingApproval = () => {
    const [bookings, setBookings] = useState([
        { id: '1', resource: 'Conference Room A', user: 'Bob Johnson', date: '2024-05-25', time: '10:00 - 12:00', status: 'PENDING' },
        { id: '2', resource: 'Projector Dell-01', user: 'Charlie Dean', date: '2024-05-26', time: '14:00 - 16:00', status: 'PENDING' },
        { id: '3', resource: 'Main Auditorium', user: 'Alice Smith', date: '2024-05-27', time: '09:00 - 17:00', status: 'PENDING' },
    ]);

    const handleAction = (id, newStatus) => {
        setBookings(bookings.filter(b => b.id !== id));
        toast.success(`Booking ${newStatus === 'APPROVED' ? 'Approved' : 'Rejected'} successfully`);
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Booking Approvals</h1>
                <p className="text-slate-500">Review and manage pending resource requests.</p>
            </div>

            <div className="grid gap-6">
                {bookings.length > 0 ? (
                    bookings.map((booking) => (
                        <Card key={booking.id} className="border-l-4 border-l-yellow-400">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                <div className="space-y-3">
                                    <div className="flex items-center space-x-2">
                                        <Badge color="yellow">PENDING</Badge>
                                        <span className="text-xs text-slate-400">ID: #{booking.id}</span>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                                        <div className="flex items-center text-slate-600 text-sm">
                                            <Database className="h-4 w-4 mr-2 text-slate-400" />
                                            <span className="font-medium text-slate-900">{booking.resource}</span>
                                        </div>
                                        <div className="flex items-center text-slate-600 text-sm">
                                            <User className="h-4 w-4 mr-2 text-slate-400" />
                                            {booking.user}
                                        </div>
                                        <div className="flex items-center text-slate-600 text-sm">
                                            <Clock className="h-4 w-4 mr-2 text-slate-400" />
                                            {booking.date} | {booking.time}
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-4 md:mt-0 flex space-x-3">
                                    <Button
                                        variant="outline"
                                        className="flex-1 md:flex-none text-red-600 border-red-200 hover:bg-red-50"
                                        onClick={() => handleAction(booking.id, 'REJECTED')}
                                    >
                                        <X className="h-4 w-4 mr-2" /> Reject
                                    </Button>
                                    <Button
                                        className="flex-1 md:flex-none bg-green-600 hover:bg-green-700"
                                        onClick={() => handleAction(booking.id, 'APPROVED')}
                                    >
                                        <Check className="h-4 w-4 mr-2" /> Approve
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))
                ) : (
                    <Card className="text-center py-12">
                        <div className="mx-auto h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                            <Check className="h-6 w-6 text-slate-400" />
                        </div>
                        <h3 className="text-lg font-medium text-slate-900">No Pending Requests</h3>
                        <p className="text-slate-500">All booking requests have been processed.</p>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default BookingApproval;
