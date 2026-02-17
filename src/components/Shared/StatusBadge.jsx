import React from 'react';
import './Components.css';

const StatusBadge = ({ status }) => {
    const getBadgeClass = () => {
        const s = status?.toLowerCase();
        if (['active', 'approved', 'staff'].includes(s)) return 'badge-active';
        if (['inactive', 'rejected'].includes(s)) return 'badge-inactive';
        if (s === 'pending') return 'badge-pending';
        if (s === 'student') return 'badge-student';
        return 'badge-default';
    };

    return (
        <span className={`badge ${getBadgeClass()}`}>
            {status}
        </span>
    );
};

export default StatusBadge;
