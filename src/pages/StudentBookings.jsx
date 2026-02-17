import React, { useState, useEffect } from 'react';
import { Calendar, Trash2, Clock, AlertTriangle, ArrowLeft } from 'lucide-react';
import Table from '../components/Shared/Table';
import StatusBadge from '../components/Shared/StatusBadge';
import Button from '../components/Shared/Button';
import { toast } from 'react-hot-toast';
import api from '../services/api';

const StudentBookings = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [bookings, setBookings] = useState([]);

    const fetchMyBookings = async () => {
        setIsLoading(true);
        try {
            const response = await api.get('/bookings/my');
            setBookings(response.data);
        } catch {
            toast.error('Failed to load your bookings');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchMyBookings();
    }, []);

    const handleCancelBooking = async (id) => {
        if (window.confirm('Are you sure you want to cancel this booking?')) {
            toast.loading('Cancelling...', { id: 'cancel' });
            try {
                // Assuming status update to CANCELLED
                await api.patch(`/bookings/${id}/status?status=CANCELLED`);
                toast.success('Booking cancelled successfully', { id: 'cancel' });
                fetchMyBookings();
            } catch {
                toast.error('Failed to cancel booking', { id: 'cancel' });
            }
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-black" style={{ color: 'var(--slate-800)' }}>My Bookings</h1>
                    <p className="text-sm" style={{ color: 'var(--slate-500)' }}>Manage and track your resource requests</p>
                </div>
            </div>

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <Table
                    headers={['Resource', 'Date', 'Time Slot', 'Status', 'Actions']}
                    data={bookings}
                    isLoading={isLoading}
                    renderRow={(booking) => (
                        <tr key={booking.id}>
                            <td style={{ fontWeight: 600, color: 'var(--slate-800)' }}>{booking.resource?.name || 'Unknown'}</td>
                            <td style={{ color: 'var(--slate-600)', fontSize: '0.875rem' }}>{booking.date}</td>
                            <td style={{ color: 'var(--slate-600)', fontSize: '0.875rem' }}>{booking.slot}</td>
                            <td><StatusBadge status={booking.status} /></td>
                            <td>
                                {booking.status === 'PENDING' && (
                                    <button
                                        onClick={() => handleCancelBooking(booking.id)}
                                        className="icon-btn"
                                        title="Cancel Booking"
                                        style={{ color: 'var(--rose-600)', background: 'var(--rose-50)' }}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                )}
                            </td>
                        </tr>
                    )}
                />
            </div>

            {/* Note about rules */}
            <div className="card" style={{
                background: 'var(--amber-50)',
                border: '1px solid var(--amber-100)',
                display: 'flex',
                gap: 'var(--spacing-4)',
                color: 'var(--amber-800)'
            }}>
                <AlertTriangle size={24} style={{ flexShrink: 0 }} />
                <div>
                    <p className="text-sm font-bold">Cancellation Policy</p>
                    <p className="text-xs" style={{ marginTop: '4px', opacity: 0.9 }}>
                        You can only cancel bookings that are still in <strong>PENDING</strong> status.
                        Once approved or rejected, bookings cannot be modified manually. Please contact the administrator for special requests.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default StudentBookings;
