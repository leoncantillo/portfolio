import { createRoot } from 'react-dom/client';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { PortfolioProvider } from './context/PortfolioContext.jsx';
import './styles/index.scss';
import './styles/reset.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <ThemeProvider>
    <PortfolioProvider>
      <App />
    </PortfolioProvider>
  </ThemeProvider>
);
