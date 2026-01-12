import React from 'react';
import './Header.css';

interface HeaderProps {
    onNavigate: (view: string) => void;
    currentView: string;
}

export default function Header({ onNavigate, currentView }: HeaderProps) {
    return (
        <header className="header-container">
            <div className="header-content">
                <div
                    className="header-logo-container"
                    onClick={() => onNavigate('landing')}
                >
                    <span className="header-logo-text">MedScript</span>
                </div>
                <nav className="header-nav">
                    <button
                        className="header-nav-link"
                        onClick={() => onNavigate('landing')}
                    >
                        Product
                    </button>
                    <button
                        onClick={() => onNavigate('dashboard')}
                        className={`header-nav-link ${currentView === 'dashboard' ? 'active' : ''}`}
                    >
                        Overview
                    </button>
                    <button
                        onClick={() => onNavigate('history')}
                        className={`header-nav-link ${currentView === 'history' ? 'active' : ''}`}
                    >
                        History
                    </button>
                </nav>
            </div>
        </header>
    );
}
