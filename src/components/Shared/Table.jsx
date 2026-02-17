import React from 'react';
import './Components.css';

const Table = ({ headers, data, renderRow, isLoading }) => {
    return (
        <div className="table-container">
            <div style={{ overflowX: 'auto' }}>
                <table className="custom-table">
                    <thead>
                        <tr>
                            {headers.map((header, idx) => (
                                <th key={idx}>{header}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            Array(5).fill(0).map((_, i) => (
                                <tr key={i}>
                                    <td colSpan={headers.length} style={{ padding: 'var(--spacing-6)', textAlign: 'center' }}>
                                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.75rem', color: 'var(--slate-400)' }}>
                                            <div className="animate-spin" style={{
                                                width: '1.25rem',
                                                height: '1.25rem',
                                                borderRadius: '50%',
                                                border: '2px solid var(--primary)',
                                                borderTopColor: 'transparent'
                                            }}></div>
                                            <span>Loading data...</span>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : data.length === 0 ? (
                            <tr>
                                <td colSpan={headers.length} style={{ padding: 'var(--spacing-10)', textAlign: 'center', color: 'var(--slate-500)' }}>
                                    No records found.
                                </td>
                            </tr>
                        ) : (
                            data.map((item, idx) => renderRow(item, idx))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Table;
