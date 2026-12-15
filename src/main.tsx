import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { installApiTransport } from './services/apiTransport';
import { ThemeProvider } from './contexts/ThemeContext';
import OnboardingGate from './components/OnboardingGate';
import AudioDock from './components/audio/AudioDock';
import './styles.css';
import './styles.design-system.css';
import './styles.i18n.css';
import './styles.ios.css';

class AppErrorBoundary extends React.Component<React.PropsWithChildren, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Keep diagnostics in the browser console; never expose technical details to learners.
    console.error('PLASTQUEST render failure', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main role="alert" className="page" style={{ minHeight: '70vh', display: 'grid', alignContent: 'center', gap: 16, padding: 24, color: 'var(--text)' }}>
          <div>
            <p className="eyebrow">PLASTQUEST</p>
            <h1>We could not open this screen</h1>
            <p>Your learning progress is safe. Please try reopening the screen.</p>
          </div>
          <button className="ai-oral-start" onClick={() => window.location.reload()}>Reload PLASTQUEST</button>
        </main>
      );
    }
    return this.props.children;
  }
}

installApiTransport();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <ThemeProvider>
        <OnboardingGate>
          <App />
        </OnboardingGate>
        <AudioDock />
      </ThemeProvider>
    </AppErrorBoundary>
  </React.StrictMode>
);
