import { useState, useEffect } from 'react';
import './App.css';
import { Tabs } from './components/Tabs';
import { LitView } from './views/LitView';
import { StencilView } from './views/StencilView';

// Import web components
// Note: These will need to be built first
// Run: npm run build:lit && npm run build:stencil

function App() {
  const [activeView, setActiveView] = useState<'lit' | 'stencil'>('lit');
  const [componentsLoaded, setComponentsLoaded] = useState(false);

  useEffect(() => {
    // Load Lit components
    import('lit-components')
      .then(() => {
        console.log('Lit components loaded');
        return import('stencil-components/loader');
      })
      .then(({ defineCustomElements }) => {
        defineCustomElements();
        console.log('Stencil components loaded');
        setComponentsLoaded(true);
      })
      .catch(err => {
        console.error('Error loading components:', err);
        console.log('Please run: npm run build:lit && npm run build:stencil');
      });
  }, []);

  const tabs = [
    { id: 'lit', label: 'Lit Components', icon: '⚡' },
    { id: 'stencil', label: 'Stencil Components', icon: '⚛️' },
  ];

  if (!componentsLoaded) {
    return (
      <div className="app">
        <div className="loading-container">
          <h2>Loading Web Components...</h2>
          <p>Make sure to build the components first:</p>
          <code>npm run build:lit && npm run build:stencil</code>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Web Components Comparison</h1>
        <p className="app-subtitle">Lit vs Stencil - 1000 Users Performance Test</p>
      </header>

      <Tabs
        tabs={tabs}
        defaultTab="lit"
        onTabChange={(tabId) => setActiveView(tabId as 'lit' | 'stencil')}
      />

      <div className="view-container">
        {activeView === 'lit' ? <LitView /> : <StencilView />}
      </div>
    </div>
  );
}

export default App;
