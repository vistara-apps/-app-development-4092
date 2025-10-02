import React from 'react';
import { AppProvider, useAppStore } from './store/AppStore.js';
import AppShell from './components/AppShell.jsx';
import ContentInput from './components/ContentInput.jsx';
import GenerationProgress from './components/GenerationProgress.jsx';
import ResultsGrid from './components/ResultsGrid.jsx';

const AppContent = () => {
  const { currentStep, error } = useAppStore();

  return (
    <AppShell variant="fullWidth">
      {error && (
        <div className="mb-6 bg-error/10 border border-error/20 text-error px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {currentStep === 'input' && <ContentInput />}
      {currentStep === 'generating' && <GenerationProgress />}
      {currentStep === 'results' && <ResultsGrid />}
    </AppShell>
  );
};

const App = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;