import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ThemeProvider } from './contexts/ThemeContext';
import OnboardingGate from './components/OnboardingGate';
import './styles.css';
import './styles.i18n.css';
import './styles.ios.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <OnboardingGate>
        <App />
      </OnboardingGate>
    </ThemeProvider>
  </React.StrictMode>
);
