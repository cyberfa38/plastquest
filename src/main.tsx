import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { installApiTransport } from './services/apiTransport';
import { ThemeProvider } from './contexts/ThemeContext';
import OnboardingGate from './components/OnboardingGate';
import './styles.css';
import './styles.design-system.css';
import './styles.i18n.css';
import './styles.ios.css';

const AudioDock = React.lazy(() => import('./components/audio/AudioDock'));

type AudioTrackEvent = { title: string; language: string; trackId: string };

function AudioDockGate() {
  const [track, setTrack] = React.useState<AudioTrackEvent | null>(null);

  React.useEffect(() => {
    const loadDock = (event: Event) => {
      const detail = (event as CustomEvent<AudioTrackEvent>).detail;
      if (!detail?.title || !detail.trackId) return;
      setTrack(detail);
    };
    window.addEventListener('plastquest-audio-track', loadDock);
    return () => window.removeEventListener('plastquest-audio-track', loadDock);
  }, []);

  return track ? <React.Suspense fallback={null}><AudioDock initialTrack={track} /></React.Suspense> : null;
}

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
        <AudioDockGate />
      </ThemeProvider>
    </AppErrorBoundary>
  </React.StrictMode>
);
