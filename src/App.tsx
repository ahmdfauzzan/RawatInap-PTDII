import React, { useState, useEffect } from 'react';
import { PatientForm } from './components/PatientForm';
import { PatientList } from './components/PatientList';
import { usePatientStore } from './store/patientStore';
import { Activity } from 'lucide-react';

type View = 'list' | 'form';

function App() {
  const [currentView, setCurrentView] = useState<View>('list');
  
  // Menggunakan Zustand store
  const loadPatients = usePatientStore(state => state.loadPatients);

  // Load data pasien saat aplikasi pertama kali dibuka
  useEffect(() => {
    loadPatients();
  }, [loadPatients]);

  const handleAddPatient = () => {
    setCurrentView('form');
  };

  const handleCancelForm = () => {
    setCurrentView('list');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Activity className="w-8 h-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Sistem Rawat Inap</h1>
                <p className="text-sm text-gray-600">Modul Pasien Masuk</p>
              </div>
            </div>
            <nav className="hidden sm:flex space-x-4">
              <button
                onClick={() => setCurrentView('list')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'list'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Daftar Pasien
              </button>
              <button
                onClick={() => setCurrentView('form')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'form'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Tambah Pasien
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'form' ? (
          <PatientForm
            onCancel={handleCancelForm}
          />
        ) : (
          <PatientList
            onAddPatient={handleAddPatient}
          />
        )}
      </main>
    </div>
  );
}

export default App;