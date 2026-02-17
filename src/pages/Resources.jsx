import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, Box, Layers, Building2, Monitor } from 'lucide-react';
import Button from '../components/Shared/Button';
import Input from '../components/Shared/Input';
import Table from '../components/Shared/Table';
import StatusBadge from '../components/Shared/StatusBadge';
import { toast } from 'react-hot-toast';
import api from '../services/api';

const Resources = () => {
    const [resources, setResources] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filterType, setFilterType] = useState('ALL');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingResource, setEditingResource] = useState(null);

    const fetchResources = async () => {
        setIsLoading(true);
        try {
            const response = await api.get('/resources');
            setResources(response.data);
        } catch {
            toast.error('Failed to fetch resources');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchResources();
    }, []);

    const filteredResources = resources.filter(res =>
        filterType === 'ALL' || res.type === filterType
    );

    const getTypeIcon = (type) => {
        switch (type) {
            case 'LAB': return <Layers size={18} />;
            case 'CLASSROOM': return <Building2 size={18} />;
            case 'COMPUTER': return <Monitor size={18} />;
            default: return <Box size={18} />;
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this resource?')) return;
        try {
            await api.delete(`/resources/${id}`);
            toast.success('Resource deleted');
            fetchResources();
        } catch (error) {
            toast.error(error.message);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        try {
            if (editingResource) {
                await api.put(`/resources/${editingResource.id}`, data);
                toast.success('Resource updated');
            } else {
                await api.post('/resources', { ...data, status: 'AVAILABLE' });
                toast.success('Resource added');
            }
            setIsModalOpen(false);
            fetchResources();
        } catch (error) {
            toast.error(error.message);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md-flex-row items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold" style={{ color: 'var(--slate-800)' }}>Resource Management</h1>
                    <p style={{ color: 'var(--slate-500)', fontSize: '0.875rem' }}>Manage campus facilities and equipments</p>
                </div>
                <Button onClick={() => { setEditingResource(null); setIsModalOpen(true); }}>
                    <Plus size={20} />
                    Add Resource
                </Button>
            </div>

            <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                {['ALL', 'LAB', 'CLASSROOM', 'EVENT HALL', 'COMPUTER'].map((type) => (
                    <button
                        key={type}
                        onClick={() => setFilterType(type)}
                        className={`btn ${filterType === type ? 'btn-primary' : 'btn-outline'}`}
                        style={{ fontSize: '0.75rem', padding: '0.5rem 1rem' }}
                    >
                        {type}
                    </button>
                ))}
            </div>

            <div className="grid md-grid-cols-2 lg-grid-cols-3 gap-6">
                {isLoading ? (
                    Array(3).fill(0).map((_, i) => (
                        <div key={i} className="card" style={{ height: '192px', animation: 'pulse 1.5s infinite linear' }}></div>
                    ))
                ) : filteredResources.length === 0 ? (
                    <div className="card md-col-span-2 lg-col-span-3 text-center py-12">
                        <p style={{ color: 'var(--slate-400)' }}>No resources found</p>
                    </div>
                ) : filteredResources.map((res) => (
                    <div key={res.id} className="card" style={{ padding: 'var(--spacing-6)' }}>
                        <div className="flex justify-between items-start mb-4">
                            <div style={{
                                padding: 'var(--spacing-3)',
                                backgroundColor: 'var(--primary-light)',
                                color: 'var(--primary)',
                                borderRadius: 'var(--radius-xl)'
                            }}>
                                {getTypeIcon(res.type)}
                            </div>
                            <div className="flex gap-1" style={{ visibility: 'visible' }}>
                                <button onClick={() => { setEditingResource(res); setIsModalOpen(true); }} className="icon-btn">
                                    <Edit2 size={16} />
                                </button>
                                <button onClick={() => handleDelete(res.id)} className="icon-btn" style={{ color: 'var(--rose-600)' }}>
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                        <h3 className="font-bold text-lg mb-1" style={{ color: 'var(--slate-800)' }}>{res.name}</h3>
                        <p className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: 'var(--slate-400)' }}>{res.type}</p>

                        <div className="flex items-center justify-between" style={{ paddingTop: 'var(--spacing-4)', borderTop: '1px solid var(--slate-50)' }}>
                            <div className="flex flex-col">
                                <span className="text-xs font-bold uppercase tracking-tighter" style={{ color: 'var(--slate-400)' }}>Capacity</span>
                                <span className="font-extrabold" style={{ color: 'var(--slate-700)' }}>{res.capacity} People</span>
                            </div>
                            <StatusBadge status={res.status} />
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(4px)' }} onClick={() => setIsModalOpen(false)}></div>
                    <div className="card" style={{ position: 'relative', width: '100%', maxWidth: '448px', padding: 0, overflow: 'hidden' }}>
                        <div style={{ padding: 'var(--spacing-6)', borderBottom: '1px solid var(--slate-100)' }}>
                            <h3 className="text-xl font-bold" style={{ color: 'var(--slate-800)' }}>{editingResource ? 'Edit Resource' : 'Add Resource'}</h3>
                        </div>
                        <form onSubmit={handleSave} style={{ padding: 'var(--spacing-6)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
                            <Input label="Resource Name" name="name" defaultValue={editingResource?.name} required placeholder="e.g. Lab 202" />
                            <div className="input-group">
                                <label className="input-label">Type</label>
                                <select name="type" defaultValue={editingResource?.type || 'LAB'} className="form-input">
                                    <option value="LAB">Lab</option>
                                    <option value="CLASSROOM">Classroom</option>
                                    <option value="EVENT HALL">Event Hall</option>
                                    <option value="COMPUTER">Computer</option>
                                </select>
                            </div>
                            <Input label="Capacity" name="capacity" type="number" defaultValue={editingResource?.capacity} required placeholder="Max people" />
                            <div className="flex gap-3" style={{ paddingTop: 'var(--spacing-4)' }}>
                                <Button variant="secondary" onClick={() => setIsModalOpen(false)} style={{ flex: 1 }}>Cancel</Button>
                                <Button type="submit" style={{ flex: 1 }}>Save Resource</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            <style>
                {`
                @keyframes pulse {
                    0% { opacity: 0.5; }
                    50% { opacity: 1; }
                    100% { opacity: 0.5; }
                }
                `}
            </style>
        </div>
    );
};

export default Resources;
