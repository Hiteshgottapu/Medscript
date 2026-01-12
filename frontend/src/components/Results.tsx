import React from 'react';
import './Results.css';
import { PrescriptionResponse, Medicine, ValidationAlert } from '../services/api';

interface ResultsProps {
    data: PrescriptionResponse | null;
    onReset?: () => void;
}

export default function Results({ data, onReset }: ResultsProps) {
    if (!data) {
        return (
            <div className="container py-12">
                <p className="text-white">No data available</p>
            </div>
        );
    }

    const medicines = data.extracted_data?.medicines || [];
    const alerts = data.validation_alerts || [];

    return (
        <div className="container py-12">
            {/* Header */}
            <div className="mb-8 flex items-end justify-between border-b border-white/10 pb-6">
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight text-glow">Validation Results</h2>
                    <p className="text-slate-400 mt-2 font-mono text-xs tracking-wide">Structured data and validation checks from uploaded prescription.</p>
                </div>
                <div className="flex gap-3">
                    <button className="btn-secondary">
                        Download JSON
                    </button>
                    <button className="btn-primary flex items-center gap-2">
                        <span>Download PDF</span>
                    </button>
                </div>
            </div>

            <div className="grid md:grid-cols-12 gap-8">
                {/* Left Column: Clinical Data */}
                <div className="md:col-span-8 space-y-8">

                    {/* Details Card */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Prescription Details</h3>
                        <div className="card-flat bg-white/5 border border-white/10">
                            <div className="grid sm:grid-cols-3 gap-6">
                                <div>
                                    <span className="input-label">Patient Name</span>
                                    <span className="text-lg font-medium text-white">{data.patient_name}</span>
                                </div>
                                <div>
                                    <span className="input-label">Doctor Name</span>
                                    <span className="text-lg font-medium text-white">{data.doctor_name}</span>
                                </div>
                                <div>
                                    <span className="input-label">Date Prescribed</span>
                                    <span className="text-lg font-medium text-white">{data.date}</span>
                                </div>
                            </div>
                            {data.mobile_number && (
                                <div className="mt-4 pt-4 border-t border-white/10">
                                    <span className="input-label">Mobile Number</span>
                                    <span className="text-lg font-medium text-white">{data.mobile_number}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Medications Table */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Extracted Medications</h3>
                        {medicines.length > 0 ? (
                            <div className="table-container">
                                <table className="saas-table">
                                    <thead>
                                        <tr>
                                            <th>Medicine Name</th>
                                            <th>Dosage</th>
                                            <th>Frequency</th>
                                            <th>Duration</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {medicines.map((med: Medicine, idx: number) => (
                                            <tr key={idx}>
                                                <td className="cell-primary text-emerald-300">
                                                    {med.name}
                                                </td>
                                                <td className="text-slate-300">{med.dosage || 'N/A'}</td>
                                                <td className="text-slate-300">{med.frequency || 'N/A'}</td>
                                                <td className="text-slate-300">{med.duration || 'N/A'}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="card-flat bg-white/5 border border-white/10 text-center py-8">
                                <p className="text-slate-400">No medications extracted from prescription</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column: Validation Alerts */}
                <div className="md:col-span-4 space-y-6">
                    <h3 className="text-lg font-semibold text-white">Validation Alerts</h3>

                    <div className="space-y-4">
                        {alerts.length > 0 ? (
                            alerts.map((alert: ValidationAlert, idx: number) => (
                                <div key={idx} className={`
                                    ${alert.severity === 'high' ? 'alert-card-amber' :
                                        alert.severity === 'medium' ? 'alert-card-blue' :
                                            'alert-card-blue'}
                                `}>
                                    <div className="alert-header flex items-start gap-4 mb-2">
                                        <span className={`mt-0.5 ${alert.severity === 'high' ? 'text-amber-500' :
                                                alert.severity === 'medium' ? 'text-blue-500' :
                                                    'text-slate-500'
                                            }`}>
                                            {alert.severity === 'high' ? <IconWarning /> : <IconInfo />}
                                        </span>
                                        <span className="alert-label">{alert.type.replace(/_/g, ' ').toUpperCase()}</span>
                                    </div>
                                    <p className="alert-text pl-9">
                                        {alert.message}
                                    </p>
                                </div>
                            ))
                        ) : (
                            <div className="card-flat bg-emerald-500/10 border border-emerald-500/30">
                                <div className="flex items-center gap-3">
                                    <span className="text-emerald-400">✓</span>
                                    <span className="text-emerald-300 font-medium">No validation issues detected</span>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="pt-8">
                        <button onClick={onReset} className="upload-another-btn">
                            _Intake_Another_Script
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function IconWarning() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
            <path d="M12 9v4" />
            <path d="M12 17h.01" />
        </svg>
    )
}

function IconInfo() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" />
            <path d="M12 8h.01" />
        </svg>
    )
}
