import React, { useEffect, useState } from 'react';
import './Processing.css';
import { uploadPrescription, getPrescriptionResults, PrescriptionResponse } from '../services/api';

interface ProcessingProps {
    file: File | null;
    patientData: any;
    onComplete: (data: PrescriptionResponse) => void;
}

export default function Processing({ file, patientData, onComplete }: ProcessingProps) {
    const [step, setStep] = useState(0);
    const [error, setError] = useState<string | null>(null);

    const steps = [
        "Uploading prescription...",
        "Extracting text (OCR)...",
        "Parsing medical data...",
        "Running validations..."
    ];

    useEffect(() => {
        let isMounted = true;

        const processFile = async () => {
            if (!file || !patientData) {
                setError('Missing file or patient data');
                return;
            }

            try {
                // Step 1: Upload and process
                setStep(0);
                const uploadResponse = await uploadPrescription({
                    file,
                    patient_id: patientData.patient_id || `P${Date.now()}`,
                    patient_name: patientData.patient_name,
                    mobile_number: patientData.mobile_number || '',
                    doctor_name: patientData.doctor_name,
                    date: patientData.date
                });

                if (!isMounted) return;

                // Visual progress through steps
                setStep(1);
                await new Promise(resolve => setTimeout(resolve, 800));

                if (!isMounted) return;
                setStep(2);
                await new Promise(resolve => setTimeout(resolve, 800));

                if (!isMounted) return;
                setStep(3);
                await new Promise(resolve => setTimeout(resolve, 800));

                // Step 2: Get results
                const results = await getPrescriptionResults(uploadResponse.prescription_id);

                if (isMounted) {
                    setStep(4); // Complete
                    setTimeout(() => onComplete(results), 500);
                }

            } catch (err) {
                console.error('Processing error:', err);
                if (isMounted) {
                    setError(err instanceof Error ? err.message : 'Processing failed');
                    // Show error for 2 seconds then proceed with mock data
                    setTimeout(() => {
                        if (isMounted) {
                            onComplete({
                                prescription_id: 'mock_id',
                                patient_id: patientData.patient_id || 'P000',
                                patient_name: patientData.patient_name,
                                mobile_number: patientData.mobile_number || '',
                                doctor_name: patientData.doctor_name,
                                date: patientData.date,
                                file: { filename: file?.name || '', local_path: '' },
                                status: 'failed',
                                extracted_data: { medicines: [] },
                                validation_alerts: [{
                                    type: 'connection_error',
                                    message: 'Failed to connect to backend. Please check if the server is running.',
                                    severity: 'high'
                                }],
                                created_at: new Date().toISOString(),
                                updated_at: new Date().toISOString()
                            });
                        }
                    }, 2000);
                }
            }
        };

        processFile();

        return () => { isMounted = false; };
    }, [file, patientData, onComplete]);

    return (
        <div className="processing-container">
            <div className="processing-card">
                <div className="processing-header">
                    <div className="processing-spinner-container">
                        <div className="processing-spinner-bg"></div>
                        <div className="processing-spinner-active"></div>
                    </div>
                    <h2 className="processing-title">Processing Prescription</h2>
                    <p className="processing-subtitle tracking-[0.2em]">Secure_Protocol // Intake_Active</p>
                </div>

                {error && (
                    <div className="mb-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                        <p className="text-red-400 text-sm">{error}</p>
                        <p className="text-slate-400 text-xs mt-1">Attempting fallback...</p>
                    </div>
                )}

                <div className="processing-steps">
                    {steps.map((label, index) => (
                        <div key={index} className="processing-step-item">
                            <div className={`processing-step-icon 
                ${step > index ? 'step-complete' :
                                    step === index ? 'step-active' : 'step-pending'}
              `}>
                                {step > index ? '✓' : step === index ? '•' : ''}
                            </div>
                            <span className={`processing-step-label font-mono text-xs tracking-wide ${step === index ? 'text-white' : step > index ? 'text-emerald-400' : 'text-slate-600'}`}>
                                {label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
