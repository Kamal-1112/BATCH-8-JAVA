import React, { useState, useEffect } from 'react';
import { Plus, Calendar, Clock, User, Box, ShieldCheck, AlertCircle } from 'lucide-react';
import Button from '../components/Shared/Button';
import Input from '../components/Shared/Input';
import Table from '../components/Shared/Table';
import StatusBadge from '../components/Shared/StatusBadge';
import { toast } from 'react-hot-toast';
import api from '../services/api';

const Bookings = () => {
    const [bookings, setBookings] = useState([]);
    const [resources, setResources] = useState([]);
    // const [users, setUsers] = useState([]); // Reserved for future use
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const [bookingsRes, resourcesRes] = await Promise.all([
                api.get('/bookings'),
                api.get('/resources')
            ]);
            setBookings(bookingsRes.data);
            setResources(resourcesRes.data);

            // Only fetch users if needed (e.g. for Admin creating booking for others)
            // try {
            //     const usersRes = await api.get('/users');
            //     setUsers(usersRes.data);
            // } catch (e) {
            //     // Ignore if not authorized to see users
            // }
        } catch {
            toast.error('Failed to fetch data');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCreateBooking = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        const bookingRequest = {
            resource: { id: parseInt(data.resourceId) },
            date: data.bookingDate,
            timeSlot: data.timeSlot,
            purpose: data.purpose
        };

        try {
            await api.post('/bookings', bookingRequest);
            toast.success('Booking requested successfully!');
            setIsModalOpen(false);
            fetchData();
        } catch (error) {
            toast.error(error.message);
        }
    };

    const handleUpdateStatus = async (id, status, reason = '') => {
        try {
            await api.patch(`/bookings/${id}/status`, null, {
                params: { status, reason }
            });
            toast.success(`Booking ${status.toLowerCase()}`);
            fetchData();
        } catch (error) {
            toast.error(error.message);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md-flex-row items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold" style={{ color: 'var(--slate-800)' }}>Booking Management</h1>
                    <p style={{ color: 'var(--slate-500)', fontSize: '0.875rem' }}>Schedule and track resource usage</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)}>
                    <Plus size={20} />
                    Create New Booking
                </Button>
            </div>

            <div className="grid lg-grid-cols-4 gap-6">
                <div style={{ gridColumn: 'span 3' }} className="space-y-4">
                    <div className="card" style={{
                        padding: 'var(--spacing-4)',
                        borderLeft: '4px solid var(--primary)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-4)'
                    }}>
                        <div style={{
                            padding: 'var(--spacing-3)',
                            backgroundColor: 'var(--primary-light)',
                            color: 'var(--primary)',
                            borderRadius: 'var(--radius-xl)'
                        }}>
                            <Calendar size={20} />
                        </div>
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--slate-400)' }}>Total Bookings</p>
                            <h4 className="text-xl font-extrabold" style={{ color: 'var(--slate-800)' }}>{bookings.length}</h4>
                        </div>
                    </div>

                    <Table
                        headers={['User', 'Resource', 'Schedule', 'Status', 'Actions']}
                        data={bookings}
                        isLoading={isLoading}
                        renderRow={(booking) => (
                            <tr key={booking.id}>
                                <td>
                                    <div className="flex items-center gap-2">
                                        <User size={16} style={{ color: 'var(--slate-400)' }} />
                                        <span className="font-bold" style={{ color: 'var(--slate-700)' }}>{booking.user?.name}</span>
                                    </div>
                                </td>
                                <td>
                                    <div className="flex items-center gap-2">
                                        <Box size={16} style={{ color: 'var(--slate-400)' }} />
                                        <span className="font-semibold" style={{ color: 'var(--slate-600)' }}>{booking.resource?.name}</span>
                                    </div>
                                </td>
                                <td>
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--slate-500)' }}>
                                            <Calendar size={14} /> {booking.date}
                                        </div>
                                        <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--primary)' }}>
                                            <Clock size={14} /> {booking.timeSlot}
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <StatusBadge status={booking.status} />
                                </td>
                                <td>
                                    <div className="flex gap-2">
                                        {booking.status === 'PENDING' && (
                                            <>
                                                <button
                                                    onClick={() => handleUpdateStatus(booking.id, 'APPROVED')}
                                                    className="icon-btn" style={{ color: 'var(--primary)' }}>
                                                    Approve
                                                </button>
                                                <button
                                                    onClick={() => handleUpdateStatus(booking.id, 'REJECTED')}
                                                    className="icon-btn" style={{ color: 'var(--rose-600)' }}>
                                                    Reject
                                                </button>
                                            </>
                                        )}
                                        <button className="btn btn-ghost" style={{ fontSize: '0.75rem', padding: 'var(--spacing-1) var(--spacing-2)', color: 'var(--slate-400)' }}>Details</button>
                                    </div>
                                </td>
                            </tr>
                        )}
                    />
                </div>

                {/* Sidebar help */}
                <div className="space-y-4">
                    <div className="card" style={{ background: 'var(--primary)', color: 'white', position: 'relative', overflow: 'hidden', padding: 'var(--spacing-6)' }}>
                        <div style={{ position: 'relative', zIndex: 10 }}>
                            <ShieldCheck size={40} style={{ marginBottom: 'var(--spacing-4)', color: 'rgba(255,255,255,0.7)' }} />
                            <h3 className="text-lg font-bold mb-2">Booking Policy</h3>
                            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.9)', lineHeight: '1.6', fontWeight: '500' }}>
                                Make sure to provide exact time slots. All bookings are subject to approval by the department staff.
                            </p>
                        </div>
                        <div style={{ position: 'absolute', right: '-24px', bottom: '-24px', width: '128px', height: '128px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', filter: 'blur(32px)' }}></div>
                    </div>

                    <div className="card" style={{ background: 'var(--amber-50)', border: '1px solid var(--amber-200)', padding: 'var(--spacing-6)' }}>
                        <div className="flex items-center gap-2 mb-2 font-bold" style={{ color: 'var(--amber-700)' }}>
                            <AlertCircle size={18} />
                            Important Notice
                        </div>
                        <p style={{ fontSize: '0.75rem', color: 'var(--amber-700)', opacity: 0.8, fontWeight: '500', lineHeight: '1.6' }}>
                            Resources cannot be booked for more than 4 consecutive hours without special permission.
                        </p>
                    </div>
                </div>
            </div>

            {isModalOpen && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(4px)' }} onClick={() => setIsModalOpen(false)}></div>
                    <div className="card" style={{ position: 'relative', width: '100%', maxWidth: '512px', padding: 0, overflow: 'hidden' }}>
                        <div style={{ padding: 'var(--spacing-6)', borderBottom: '1px solid var(--slate-100)', display: 'flex', justifyContent: 'between', alignItems: 'center' }}>
                            <div>
                                <h3 className="text-xl font-bold" style={{ color: 'var(--slate-800)' }}>New Booking</h3>
                                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--slate-400)' }}>Request Resource Access</p>
                            </div>
                        </div>
                        <form onSubmit={handleCreateBooking} style={{ padding: 'var(--spacing-6)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
                            <div className="input-group">
                                <label className="input-label">Select Resource</label>
                                <select name="resourceId" className="form-input" required>
                                    <option value="">Choose a resource...</option>
                                    {resources.map(res => (
                                        <option key={res.id} value={res.id}>{res.name} ({res.type})</option>
                                    ))}
                                </select>
                            </div>
                            <Input label="Booking Date" name="bookingDate" type="date" required />
                            <Input label="Time Slot" name="timeSlot" placeholder="e.g. 10:00 AM - 12:00 PM" required />
                            <Input label="Purpose" name="purpose" placeholder="e.g. Project Meeting" required />

                            <div className="flex gap-3" style={{ paddingTop: 'var(--spacing-4)' }}>
                                <Button variant="secondary" onClick={() => setIsModalOpen(false)} style={{ flex: 1 }}>Discard</Button>
                                <Button type="submit" style={{ flex: 1 }}>Submit Request</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Bookings;
