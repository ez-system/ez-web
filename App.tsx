import React, { useState } from 'react';
import { Ecosystem } from './components/Ecosystem';
import { EzPlan } from './components/EzPlan';
import { EzScale } from './components/EzScale';
import { AppMode } from './types';

function App() {
  const [view, setView] = useState<AppMode>('ecosystem');

  const handleBackToHome = () => {
    setView('ecosystem');
    window.scrollTo(0, 0);
  };

  if (view === 'ezplan') {
    return <EzPlan onBack={handleBackToHome} />;
  }

  if (view === 'ezscale') {
    return <EzScale onBack={handleBackToHome} />;
  }

  return <Ecosystem onSelect={setView} />;
}

export default App;