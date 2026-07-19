import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import { motion } from "framer-motion";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { Typography } from "@mui/material";
export function NewPassword() {
  const { t } = useTranslation();
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const userquery = new URLSearchParams(window.location.search);
  const token = userquery.get('token');
  const navigate = useNavigate();
  const pageVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -50 },
  };
  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (password !== repeatPassword) {
      alert(t('auth.passwordsNotMatch'));
      return;
    }
    axios.post(`/api/auth/new-password`, {
      password,
      token

    }).then(response => {
      const data = response.data
      if (data.success) {
        alert(t('auth.passwordUpdatedSuccess'))
        navigate('/login');
      } else {
        alert(t('auth.errorUpdatingPassword') + ': ' + data.error)
      }
    }).catch(error => {
      alert(t('auth.errorOccurred') + ': ' + error.message);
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
            {t('auth.newPassword')}
          </Typography>
          <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
            <div className="bg-white p-8 rounded shadow-md w-96">
              <form>
                <div className="mb-4">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">{t('auth.newPassword')}</label>
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ borderRadius: '16px', padding: '8px', width: '100%' }}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label htmlFor="repeat-password" className="block text-sm font-medium text-gray-700">{t('auth.repeatNewPassword')}</label>
                  <input
                    value={repeatPassword}
                    onChange={(e) => setRepeatPassword(e.target.value)}
                    type="password"
                    id="repeat-password"
                    style={{ borderRadius: '16px', padding: '8px', width: '100%' }}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    required
                  />
                </div>
                <button
                  onClick={handleSubmit}
                  type="submit"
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
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  onMouseOver={e => (e.currentTarget.style.background = 'rgba(0,0,0,0.08)')}
                  onMouseOut={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
                >
                  {t('auth.saveChanges')}
                </button>
              </form>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}