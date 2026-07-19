import React, { useState } from 'react';
import axios from 'axios';
import { motion } from "framer-motion";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Typography } from '@mui/material';

export function Reset() {
  const { t } = useTranslation();
  const pageVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -50 },
  };

  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate()
  function back() {
    navigate('/login');
  }
  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError('');
    setMessage('');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError(t('auth.enterValidEmail'));
      return;
    }
    axios.post(`/api/auth/check-email-exists`, { email })
      .then(res => {
        const data = res.data
        if (data.data.sucess) {
          setError(t('auth.notYetRegistered'));
        }
        return;
      })
      .catch(err => {
        setError(t('auth.errorCheckingEmail') + ': ' + (err.response?.data?.data?.error || err.message));
        return;
      });
    axios.post(`/api/auth/reset-password`, {
      email,
    }).then(response => {
      const data = response.data;
      if (data.success) {
        setMessage(t('auth.resetLinkSent'));
      } else {
        setError(t('auth.errorSendingResetLink') + ': ' + data.data.error);
      }
    }).catch(error => {
      setError(t('auth.errorOccurred') + ': ' + error.message);
    });
  }


  return (
    <motion.div
      className="p-10"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 1 }}
    >
      <Card elevation={0} style={{ padding: 24, borderRadius: 16, background: 'rgba(255,255,255,0.2)', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
        <CardContent style={{ borderRadius: 16, background: 'transparent' }}>
          <Typography variant="h5" component="h2" gutterBottom>
            {t('auth.resetPassword')}
          </Typography>
          <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
            <div className="bg-white p-8 rounded shadow-md w-96">
              <form>
                <div className="mb-4">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">{t('auth.email')}</label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    id="email"
                    style={{ borderRadius: '16px', padding: '8px', width: '100%' }}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    required
                  />
                  {error && <div style={{ color: 'red', marginTop: 8 }}>{error}</div>}
                  {message && <div style={{ color: 'green', marginTop: 8 }}>{message}</div>}
                </div>
                <button onClick={handleSubmit}
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  style={{
                    borderRadius: '16px',
                    padding: '8px',
                    width: '100%',
                    background: 'rgba(255,255,255,0.1)',
                    border: 'none',
                    color: '#222',
                    cursor: 'pointer',
                    transition: 'background 0.2s'
                  }}
                  onMouseOver={e => (e.currentTarget.style.background = 'rgba(0,0,0,0.08)')}
                  onMouseOut={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
                >
                  {t('auth.sendResetLink')}
                </button>
                <button onClick={back}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  style={{
                    borderRadius: '16px',
                    padding: '8px',
                    width: '100%',
                    background: 'rgba(255,255,255,0.1)',
                    border: 'none',
                    color: '#222',
                    cursor: 'pointer',
                    transition: 'background 0.2s'
                  }}
                  onMouseOver={e => (e.currentTarget.style.background = 'rgba(0,0,0,0.08)')}
                  onMouseOut={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
                >{t('auth.back')}</button>
              </form>
            </div>
          </div>
        </CardContent>
      </Card >
    </motion.div >
  );
}