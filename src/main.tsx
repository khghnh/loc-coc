import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles/global.css';

// Không dùng StrictMode: thư viện lật trang (page-flip) thao tác DOM trực tiếp, không chịu được mount hai lần.
createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
