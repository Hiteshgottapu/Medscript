import React, { useState } from 'react';
import Header from './components/Header';
import Landing from './components/Landing';
import Upload from './components/Upload';
import Processing from './components/Processing';
import Results from './components/Results';
import History from './components/History';
import Dashboard from './components/Dashboard';

function App() {
    const [view, setView] = useState('landing');
    const [file, setFile] = useState<File | null>(null);
    const [patientData, setPatientData] = useState<any>(null);
    const [results, setResults] = useState(null);

    const handleStart = () => setView('upload');

    const handleUpload = (uploadedFile: File, data: any) => {
        setFile(uploadedFile);
        setPatientData(data);
        setView('processing');
    };

    const handleProcessingComplete = (data: any) => {
        setResults(data);
        setView('results');
    };

    return (
        <div className="min-h-screen">
            <Header onNavigate={setView} currentView={view} />
            <main>
                {view === 'landing' && <Landing onStart={handleStart} />}
                {view === 'upload' && <Upload onProcess={handleUpload} />}
                {view === 'processing' && <Processing file={file} patientData={patientData} onComplete={handleProcessingComplete} />}
                {view === 'results' && <Results data={results} onReset={() => setView('upload')} />}
                {view === 'history' && <History onNavigate={setView} />}
                {view === 'dashboard' && <Dashboard onNavigate={setView} />}
            </main>
        </div>
    );
}

export default App;

