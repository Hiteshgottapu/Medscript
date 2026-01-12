import React from 'react';
import './Landing.css';

interface LandingProps {
    onStart: () => void;
}

export default function Landing({ onStart }: LandingProps) {
    return (
        <div className="landing-wrapper">

            {/* Hero Section */}
            <section className="landing-hero container text-center flex flex-col items-center">
                <div className="max-w-5xl">
                    <h1 className="hero-headline text-glow">
                        Digitize handwritten prescriptions with <br />
                        <span className="text-gradient">Precision AI Validation</span>
                    </h1>
                    <p className="hero-subtext mx-auto">
                        A clinical-grade platform that converts handwritten medical notes into structured data, identifies dosage anomalies, and ensures patient safety.
                    </p>
                    <div className="hero-cta-group justify-center">
                        <button
                            onClick={onStart}
                            className="btn-primary text-base px-10 py-4"
                        >
                            Get Started Now
                        </button>
                        <button className="btn-secondary px-10 py-4 flex items-center gap-2">
                            Watch Demo
                        </button>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="landing-section container">
                <h2 className="section-title">A Seamless Clinical Workflow</h2>
                <div className="steps-grid">
                    <StepItem
                        icon={<IconUpload />}
                        title="01_CAPTURE"
                        desc="Upload a high-resolution image of any handwritten or printed prescription document."
                    />
                    <StepItem
                        icon={<IconScan />}
                        title="02_EXTRACT"
                        desc="Our proprietary AI models parse medications, dosages, and patient instructions instantly."
                    />
                    <StepItem
                        icon={<IconCheck />}
                        title="03_VALIDATE"
                        desc="Cross-reference with medical databases to flag potential interactions or dosage errors."
                    />
                </div>
            </section>

            {/* Key Benefits Section */}
            <section className="landing-section container">
                <h2 className="section-title">Engineered for Safety</h2>
                <div className="benefits-grid">
                    <BenefitCard
                        title="Error Mitigation"
                        desc="Eliminate the 25% of medication errors caused by poor handwriting and manual transcription."
                    />
                    <BenefitCard
                        title="Modular Scaling"
                        desc="Designed to integrate directly with existing Hospital Management Systems (HMS) via API."
                    />
                    <BenefitCard
                        title="Real-time Alerts"
                        desc="Instant visual flagging of high-risk drug combinations or unusual frequency patterns."
                    />
                </div>
            </section>

            {/* Security Section */}
            <section className="landing-section security-section">
                <div className="container">
                    <div className="security-content">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Built for Medical Data Privacy</h2>
                        <p className="text-slate-600 leading-relaxed text-base mb-10 max-w-2xl mx-auto">
                            MedScript is designed with privacy-first architecture to ensure sensitive medical data is handled securely and responsibly.
                        </p>
                        <div className="security-points">
                            <div className="security-point">
                                <svg className="security-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                </svg>
                                <span>Encrypted data handling in transit and at rest</span>
                            </div>
                            <div className="security-point">
                                <svg className="security-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                                </svg>
                                <span>No unnecessary data retention</span>
                            </div>
                            <div className="security-point">
                                <svg className="security-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="9" cy="7" r="4"></circle>
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                </svg>
                                <span>Access restricted to authorized users only</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="footer-content">
                    <div className="footer-logo">MedScript_Sys</div>
                    <div className="footer-links">
                        <span className="footer-link">Documentation</span>
                        <span className="footer-link">API_Registry</span>
                        <span className="footer-link">Privacy_Policy</span>
                        <span className="footer-link">Terms_v1.2</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}

function StepItem({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
    return (
        <div className="step-card group">
            <div className="step-icon-wrapper">
                {icon}
            </div>
            <h3 className="step-title font-mono text-emerald-500 text-sm tracking-[0.2em]">{title}</h3>
            <p className="step-desc">{desc}</p>
        </div>
    );
}

function BenefitCard({ title, desc }: { title: string, desc: string }) {
    return (
        <div className="benefit-card">
            <h3 className="benefit-title">{title}</h3>
            <p className="benefit-desc">{desc}</p>
        </div>
    );
}

// Simple internal SVG icons to avoid external dependencies for now
function IconUpload() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="17 8 12 3 7 8"></polyline>
            <line x1="12" y1="3" x2="12" y2="15"></line>
        </svg>
    )
}

function IconScan() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 7V5a2 2 0 0 1 2-2h2"></path>
            <path d="M17 3h2a2 2 0 0 1 2 2v2"></path>
            <path d="M21 17v2a2 2 0 0 1-2 2h-2"></path>
            <path d="M7 21H5a2 2 0 0 1-2-2v-2"></path>
            <rect x="7" y="7" width="10" height="10" rx="1"></rect>
        </svg>
    )
}

function IconCheck() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
    )
}
