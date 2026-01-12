import React from 'react';
import './Dashboard.css';

interface DashboardProps {
    onNavigate: (view: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
    return (
        <div className="container py-12 max-w-6xl mx-auto">
            <div className="mb-8">
                <h2 className="dashboard-title">Clinic Overview</h2>
                <p className="dashboard-subtitle">Today’s patient flow and prescription processing summary</p>
            </div>

            {/* Section 1: Summary Stats */}
            <div className="stats-grid">
                <div className="card">
                    <div className="stat-value text-white">42</div>
                    <div className="stat-label text-slate-400">Patients Today</div>
                </div>
                <div className="card">
                    <div className="stat-value text-white">38</div>
                    <div className="stat-label text-slate-400">Prescriptions Processed</div>
                </div>
                <div className="card border-amber-500/30">
                    <div className="stat-value text-amber-500 text-glow">5</div>
                    <div className="stat-label text-amber-200/70">With Alerts</div>
                </div>
                <div className="card">
                    <div className="stat-value text-slate-500">3</div>
                    <div className="stat-label text-slate-600">Pending Processing</div>
                </div>
            </div>

            {/* Section 2 & 3: Operational Tables */}
            <div className="tables-grid">
                {/* Operational Issues */}
                <div>
                    <h3 className="dashboard-section-title text-white mb-6">Operational Issues Today</h3>
                    <div className="table-container">
                        <table className="saas-table">
                            <thead>
                                <tr>
                                    <th>Issue Type</th>
                                    <th className="text-right">Count</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Dosage Warnings</td>
                                    <td className="text-right font-medium text-amber-500">12</td>
                                </tr>
                                <tr>
                                    <td>Interaction Alerts</td>
                                    <td className="text-right font-medium text-rose-500">8</td>
                                </tr>
                                <tr>
                                    <td>Unclear Handwriting</td>
                                    <td className="text-right font-medium text-slate-400">3</td>
                                </tr>
                                <tr>
                                    <td>Start Date Missing</td>
                                    <td className="text-right font-medium text-slate-400">1</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Common Medications */}
                <div>
                    <h3 className="dashboard-section-title text-white mb-6">Most Common Medications</h3>
                    <div className="table-container">
                        <table className="saas-table">
                            <thead>
                                <tr>
                                    <th>Medicine Name</th>
                                    <th className="text-right">Count</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="cell-primary text-emerald-400">Amoxicillin</td>
                                    <td className="text-right text-slate-400">145</td>
                                </tr>
                                <tr>
                                    <td className="cell-primary text-emerald-400">Lisinopril</td>
                                    <td className="text-right text-slate-400">98</td>
                                </tr>
                                <tr>
                                    <td className="cell-primary text-emerald-400">Metformin</td>
                                    <td className="text-right text-slate-400">82</td>
                                </tr>
                                <tr>
                                    <td className="cell-primary text-emerald-400">Atorvastatin</td>
                                    <td className="text-right text-slate-400">64</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Section 4: Quick Actions */}
            <div className="actions-row border-t border-white/5 mt-12">
                <button
                    onClick={() => onNavigate('upload')}
                    className="btn-primary text-xs tracking-[0.2em] px-8"
                >
                    INTAKE_NEW_PRESCRIPTION
                </button>
                <button
                    onClick={() => onNavigate('history')}
                    className="btn-secondary text-xs tracking-[0.2em] px-8"
                >
                    ACCESS_LEDGER_HISTORY
                </button>
            </div>
        </div>
    );
}
