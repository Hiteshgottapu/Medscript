import React from 'react';
import './History.css';

interface HistoryItem {
    id: number;
    date: string;
    patientId: string;
    patientName: string;
    mobileNumber: string;
    status: 'Completed' | 'Verified' | 'Pending' | 'Failed';
}

export default function History({ onNavigate }: { onNavigate?: (page: string) => void }) {
    // Demonstration data with new fields
    const history: HistoryItem[] = [
        {
            id: 1,
            date: '2024-01-09',
            patientId: 'PID-10294',
            patientName: 'Sarah Connor',
            mobileNumber: '(555) 012-3456',
            status: 'Completed'
        },
        {
            id: 2,
            date: '2024-01-08',
            patientId: 'PID-10293',
            patientName: 'John Doe',
            mobileNumber: '(555) 012-3499',
            status: 'Verified'
        },
        {
            id: 3,
            date: '2024-01-08',
            patientId: 'PID-10292',
            patientName: 'Mike Ross',
            mobileNumber: '(555) 012-8821',
            status: 'Pending'
        },
        {
            id: 4,
            date: '2024-01-07',
            patientId: 'PID-10290',
            patientName: 'Jane Smith',
            mobileNumber: '(555) 012-1102',
            status: 'Failed'
        },
    ];

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'Completed': return 'badge-success';
            case 'Verified': return 'badge-primary';
            case 'Pending': return 'badge-warning';
            case 'Failed': return 'badge-error';
            default: return 'badge-neutral';
        }
    };

    return (
        <div className="container py-12 max-w-6xl mx-auto">
            <div className="mb-8">
                <h2 className="history-title">Upload History</h2>
                <p className="history-subtitle">Previously processed prescriptions with patient identifiers and validation status</p>
            </div>

            {history.length > 0 ? (
                <div className="table-container">
                    <table className="saas-table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Patient ID</th>
                                <th>Patient Name</th>
                                <th>Mobile Number</th>
                                <th>Status</th>
                                <th className="text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {history.map((item) => (
                                <tr key={item.id}>
                                    <td className="font-medium text-slate-300">
                                        {item.date}
                                    </td>
                                    <td className="font-mono text-xs text-slate-500">
                                        {item.patientId}
                                    </td>
                                    <td className="cell-primary text-white">
                                        {item.patientName}
                                    </td>
                                    <td className="text-slate-400">
                                        {item.mobileNumber}
                                    </td>
                                    <td>
                                        <span className={`badge ${getStatusStyle(item.status)}`}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="text-right">
                                        <button className="btn-ghost text-emerald-400 hover:text-emerald-300 text-xs py-1 px-3 uppercase tracking-wide">View</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="history-empty-state">
                    <p className="history-empty-text">No prescriptions uploaded yet.</p>
                    <p className="history-empty-subtext">Upload a prescription to begin validation.</p>
                    <button
                        onClick={() => onNavigate && onNavigate('upload')}
                        className="btn-primary px-10 py-3"
                    >
                        Upload Prescription
                    </button>
                </div>
            )}
        </div>
    );
}
