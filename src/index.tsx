import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import 'flag-icons/css/flag-icons.min.css';
import './i18n';
import './index.css';
import PageNotFound from './pages/404/404';
import { NewPassword } from './pages/auth/reset/newpasswd/NewPassword';
import Connector from './pages/connector/Connector';
import Welcome from './pages/welcome/welcome';
import Login from './pages/auth/login/login';
import Footer from './components/footer/footer';
import Header from './components/header/header';
import About from './pages/about/about';
import Logout from './pages/auth/logout/Logout';
import Register from './pages/auth/register/register';
import { Reset } from './pages/auth/reset/reset/reset';
import VerifyEmail from './pages/auth/verify/verify';
import Cv from './pages/cv/cv';
import Dashboard from './pages/dashboard/dashboard';
import { WorkBench } from './pages/experimental/graph';
import License from './pages/license/license';
import { Profile } from './pages/profile/Profile';
import Settings from './pages/settings/settings';
import TradeAdvisor from './pages/tradeadvisor/tradeadvisor';


const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

// Glass refraction effect - track mouse position on cards
if (typeof window !== 'undefined') {
  document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.MuiCard-root, div[class*="card"], div[class*="-card"]');
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      
      if (e.clientX >= rect.left && e.clientX <= rect.right &&
          e.clientY >= rect.top && e.clientY <= rect.bottom) {
        (card as HTMLElement).style.setProperty('--mouse-x', `${x}%`);
        (card as HTMLElement).style.setProperty('--mouse-y', `${y}%`);
      }
    });
  });
}

root.render(
  <React.StrictMode>

    <BrowserRouter>
      <Header />
      {/* Background video */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          background:'grey',
          width: '100vw',
          height: '100vh',
          zIndex: -1,
          overflow: 'hidden'
        }}
      >
      
      </div>
      <Routes>
        {/* Welcome page */}
        <Route index element={<Welcome />} />

        {/* Auth routes */}
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="logout" element={<Logout />} />

        {/* Main application routes */}
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="cv" element={<Cv />} />
        <Route path="settings" element={<Settings />} />
        <Route path="about" element={<About />} />
        <Route path="licenses" element={<License />} />
        <Route path="profile" element={<Profile />} />
        <Route path="verify-email" element={<VerifyEmail />} />
        <Route path="reset-password" element={<Reset />} />
        <Route path="new-password" element={<NewPassword />} />
        <Route path='TradeAdvisor' element={<TradeAdvisor />} />
        <Route path="workbench" element={<WorkBench />} />
        <Route path="connector" element={<Connector />} />
        {/* Catch-all route for 404 */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>

  </React.StrictMode>
);
