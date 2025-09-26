
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import PetrovPage from './pages/PetrovPage';
import ArkhipovPage from './pages/ArkhipovPage';
import Navigation from './components/Navigation';

const App: React.FC = () => {
  return (
    <div className="bg-navy min-h-screen font-sans text-slate">
      <HashRouter>
        <Navigation />
        <main className="container mx-auto px-6 py-8 md:py-12">
          <Routes>
            <Route path="/" element={<Navigate to="/petrov" replace />} />
            <Route path="/petrov" element={<PetrovPage />} />
            <Route path="/arkhipov" element={<ArkhipovPage />} />
          </Routes>
        </main>
      </HashRouter>
    </div>
  );
};

export default App;
