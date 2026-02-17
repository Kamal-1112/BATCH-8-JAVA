import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { Card, Input, Button } from '../../components/common';

const BookingForm = ({ onCancel, onSuccess }) => {
    const [formData, setFormData] = useState({
        date: '',
        startTime: '',
        endTime: '',
        reason: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        // Simulate validation
        if (formData.startTime >= formData.endTime) {
            toast.error('End time must be after start time');
            return;
        }

        toast.success('Booking request submitted successfully!');
        if (onSuccess) onSuccess();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Date"
                    type="date"
                    required
                    value={formData.date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
                <div className="grid grid-cols-2 gap-2">
                    <Input
                        label="Start Time"
                        type="time"
                        required
                        value={formData.startTime}
                        onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    />
                    <Input
                        label="End Time"
                        type="time"
                        required
                        value={formData.endTime}
                        onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    />
                </div>
            </div>
            <Input
                label="Purpose of Booking"
                placeholder="Brief description of why you need this resource"
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
            />
            <div className="flex justify-end space-x-3 mt-6">
                <Button variant="outline" type="button" onClick={onCancel}>
                    Cancel
                </Button>
                <Button type="submit">
                    Confirm Request
                </Button>
            </div>
        </form>
    );
};

export default BookingForm;
