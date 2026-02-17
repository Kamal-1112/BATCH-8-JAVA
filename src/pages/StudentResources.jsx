import React, { useState, useEffect } from 'react';
import { Search, Filter, Box, MapPin, Users, Calendar, Clock, Sparkles } from 'lucide-react';
import Button from '../components/Shared/Button';
import Input from '../components/Shared/Input';
import StatusBadge from '../components/Shared/StatusBadge';
import { toast } from 'react-hot-toast';
import api from '../services/api';

const StudentResources = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');
    const [availabilityFilter, setAvailabilityFilter] = useState('All');
    const [showBookingModal, setShowBookingModal] = useState(false);
    const [selectedResource, setSelectedResource] = useState(null);
    const [bookingData, setBookingData] = useState({ date: '', slot: '' });
    const [resources, setResources] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchResources = async () => {
        setIsLoading(true);
        try {
            const response = await api.get('/resources');
            setResources(response.data.map(res => ({
                ...res,
                image: `https://images.unsplash.com/photo-1541339907198-e08759dfc3ef?w=400&q=80&sig=${res.id}`
            })));
        } catch {
            toast.error('Failed to load resources');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchResources();
    }, []);

    const filteredResources = resources.filter(res => {
        const matchesSearch = res.name?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = typeFilter === 'All' || res.type === typeFilter;
        const matchesAvailability = availabilityFilter === 'All' || res.status === availabilityFilter;
        return matchesSearch && matchesType && matchesAvailability;
    });

    const handleBookingSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.post('/bookings', {
                resource: { id: selectedResource.id },
                date: bookingData.date,
                slot: bookingData.slot
            });
            toast.success('Booking request sent! Status: PENDING');
            setShowBookingModal(false);
            setBookingData({ date: '', slot: '' });
        } catch (error) {
            toast.error(error.message || 'Submission failed');
        }
    };

    return (
        <div className="space-y-6">
            {/* Header & Search */}
            <div className="flex flex-col md-flex-row md-items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-black" style={{ color: 'var(--slate-800)' }}>Available Resources</h1>
                    <p className="text-sm" style={{ color: 'var(--slate-500)' }}>Explore campus facilities and request bookings</p>
                </div>
            </div>

            {/* Filters Bar */}
            <div className="card" style={{ padding: 'var(--spacing-4)', display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-4)', alignItems: 'center' }}>
                <div style={{ flex: 1, minWidth: '200px' }}>
                    <div className="search-bar" style={{ width: '100%', margin: 0 }}>
                        <Search size={18} style={{ color: 'var(--slate-400)' }} />
                        <input
                            type="text"
                            placeholder="Search by name..."
                            className="search-input"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="flex gap-2">
                    <Filter size={16} style={{ color: 'var(--slate-400)' }} />
                    <select
                        className="form-input"
                        style={{ padding: '6px 12px', fontSize: '13px' }}
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                    >
                        <option value="All">All Types</option>
                        <option value="Lab">Lab</option>
                        <option value="Classroom">Classroom</option>
                        <option value="Hall">Hall</option>
                        <option value="Laboratory">Laboratory</option>
                        <option value="Meeting Room">Meeting Room</option>
                        <option value="Event Hall">Event Hall</option>
                    </select>
                </div>

                <div className="flex gap-2">
                    <select
                        className="form-input"
                        style={{ padding: '6px 12px', fontSize: '13px' }}
                        value={availabilityFilter}
                        onChange={(e) => setAvailabilityFilter(e.target.value)}
                    >
                        <option value="All">Status</option>
                        <option value="AVAILABLE">Available</option>
                        <option value="OCCUPIED">Occupied</option>
                    </select>
                </div>
            </div>

            {/* Grid Display */}
            {isLoading ? (
                <div className="flex justify-center p-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
            ) : (
                <div className="grid lg-grid-cols-3 md-grid-cols-2 gap-6">
                    {filteredResources.map(resource => (
                        <div key={resource.id} className="card overflow-hidden group">
                            <div style={{ height: '160px', overflow: 'hidden', position: 'relative' }}>
                                <img src={resource.image} alt={resource.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                <div style={{ position: 'absolute', top: '12px', right: '12px' }}>
                                    <StatusBadge status={resource.status} />
                                </div>
                            </div>
                            <div style={{ padding: 'var(--spacing-5)' }}>
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-bold text-lg" style={{ color: 'var(--slate-800)' }}>{resource.name}</h3>
                                    <span className="text-xs font-bold px-2 py-1 rounded" style={{ background: 'var(--slate-100)', color: 'var(--slate-600)' }}>{resource.type}</span>
                                </div>

                                <div className="space-y-2 mb-4">
                                    <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--slate-500)' }}>
                                        <MapPin size={14} />
                                        <span>{resource.location}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--slate-500)' }}>
                                        <Users size={14} />
                                        <span>Capacity: {resource.capacity}</span>
                                    </div>
                                </div>

                                <Button
                                    variant={resource.status === 'AVAILABLE' ? 'primary' : 'secondary'}
                                    disabled={resource.status !== 'AVAILABLE'}
                                    style={{ width: '100%' }}
                                    onClick={() => {
                                        setSelectedResource(resource);
                                        setShowBookingModal(true);
                                    }}
                                >
                                    {resource.status === 'AVAILABLE' ? 'Request Booking' : 'Not Available'}
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Booking Modal */}
            {showBookingModal && (
                <div className="modal-overlay">
                    <div className="modal-content animate-fade-in" style={{ maxWidth: '480px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-6)' }}>
                            <h2 className="text-xl font-bold">Request Booking</h2>
                            <button onClick={() => setShowBookingModal(false)} className="icon-btn">×</button>
                        </div>

                        <div className="card" style={{ background: 'var(--slate-50)', marginBottom: 'var(--spacing-6)', display: 'flex', gap: 'var(--spacing-4)', alignItems: 'center' }}>
                            <div style={{ background: 'var(--primary)', color: 'white', padding: '10px', borderRadius: '12px' }}>
                                <Sparkles size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase">Resource</p>
                                <p className="font-bold text-slate-800">{selectedResource.name}</p>
                            </div>
                        </div>

                        <form onSubmit={handleBookingSubmit} className="space-y-4">
                            <Input
                                label="Preferred Date"
                                type="date"
                                required
                                value={bookingData.date}
                                onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                            />

                            <div className="input-group">
                                <label className="input-label">Time Slot</label>
                                <select
                                    className="form-input"
                                    required
                                    value={bookingData.slot}
                                    onChange={(e) => setBookingData({ ...bookingData, slot: e.target.value })}
                                >
                                    <option value="">Select a slot</option>
                                    <option value="Morning (09:00 - 12:00)">Morning (09:00 - 12:00)</option>
                                    <option value="Afternoon (13:00 - 16:00)">Afternoon (13:00 - 16:00)</option>
                                    <option value="Evening (17:00 - 20:00)">Evening (17:00 - 20:00)</option>
                                </select>
                            </div>

                            <div className="flex gap-4 mt-8">
                                <Button variant="secondary" style={{ flex: 1 }} onClick={() => setShowBookingModal(false)}>Cancel</Button>
                                <Button type="submit" variant="primary" style={{ flex: 1 }}>Submit Request</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudentResources;
