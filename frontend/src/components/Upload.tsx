import React, { useState } from 'react';
import './Upload.css';

interface UploadProps {
    onProcess: (file: File, patientData: any) => void;
}

export default function Upload({ onProcess }: UploadProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [patientData, setPatientData] = useState({
        patient_id: '',
        patient_name: '',
        mobile_number: '',
        doctor_name: '',
        date: new Date().toISOString().split('T')[0]
    });

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => setIsDragging(false);

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileUpload = () => {
        if (file && patientData.patient_name && patientData.doctor_name) {
            onProcess(file, patientData);
        }
    };

    const isFormValid = file && patientData.patient_name && patientData.doctor_name;

    return (
        <div className="upload-wrapper">
            <div className="upload-inner">
                <h2 className="upload-title uppercase font-mono tracking-[0.2em] text-sm text-emerald-500 mb-12">System // Intake_Module</h2>

                {/* Patient Information Form */}
                <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="input-label">Patient ID</label>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="P001"
                            value={patientData.patient_id}
                            onChange={(e) => setPatientData({ ...patientData, patient_id: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="input-label">Patient Name *</label>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="John Doe"
                            value={patientData.patient_name}
                            onChange={(e) => setPatientData({ ...patientData, patient_name: e.target.value })}
                            required
                        />
                    </div>
                    <div>
                        <label className="input-label">Mobile Number</label>
                        <input
                            type="tel"
                            className="input-field"
                            placeholder="1234567890"
                            value={patientData.mobile_number}
                            onChange={(e) => setPatientData({ ...patientData, mobile_number: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="input-label">Doctor Name *</label>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="Dr. Smith"
                            value={patientData.doctor_name}
                            onChange={(e) => setPatientData({ ...patientData, doctor_name: e.target.value })}
                            required
                        />
                    </div>
                    <div>
                        <label className="input-label">Date</label>
                        <input
                            type="date"
                            className="input-field"
                            value={patientData.date}
                            onChange={(e) => setPatientData({ ...patientData, date: e.target.value })}
                        />
                    </div>
                </div>

                <div
                    className={`upload-dropzone group
            ${isDragging ? 'upload-dropzone-active' : 'upload-dropzone-inactive'}
            ${file ? 'upload-dropzone-filled' : ''}
          `}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                >
                    {file ? (
                        <div className="upload-drop-content">
                            <div className="upload-file-icon">📄</div>
                            <p className="upload-filename font-mono">{file.name}</p>
                            <p className="text-slate-500 text-xs mb-4">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                            <button
                                onClick={(e) => { e.stopPropagation(); setFile(null); }}
                                className="upload-remove-btn"
                            >
                                Discard File
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="upload-placeholder-icon">⌬</div>
                            <p className="upload-placeholder-text">
                                Drop Prescription Batch
                            </p>
                            <p className="upload-placeholder-subtext">SUPPORTED: PDF_RAW, JPG_HIGH_RES, PNG_SCAN</p>
                            <label className="upload-label btn-secondary px-8 py-3">
                                Manual Select
                                <input
                                    type="file"
                                    className="upload-input-hidden"
                                    accept=".jpg,.jpeg,.png,.pdf"
                                    onChange={(e) => {
                                        if (e.target.files && e.target.files[0]) {
                                            setFile(e.target.files[0])
                                        }
                                    }}
                                />
                            </label>
                        </>
                    )}
                </div>

                {file && (
                    <div className="upload-actions">
                        <button
                            onClick={handleFileUpload}
                            disabled={!isFormValid}
                            className={`upload-submit-btn btn-primary py-4 text-glow ${!isFormValid ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            Intake & Decode_
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
