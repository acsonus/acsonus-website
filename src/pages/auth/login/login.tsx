import React, { useState } from 'react';
import './login.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';

const Login: React.FC = () => {
    const { t } = useTranslation();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const pageVariants = {
        initial: { opacity: 0, y: 100 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, x: -100 },
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        axios.post(`/api/auth/login`, {
            email,
            password

        }, {
            withCredentials: true  // Enable credentials to send/receive cookies
        }).then(response => {
            const data = response.data;
            if (data.data.success) {
                localStorage.setItem('loggedIn', 'true');
                localStorage.setItem('userId', data.data.userId);
                localStorage.setItem('userEmail', email);
                // Extract username from email (before @) as fallback
                const username = data.data.userName || email.split('@')[0];
                localStorage.setItem('userName', username);
                navigate('/dashboard');
            } else {
                alert(t('auth.loginFailed') + ': ' + data.data.error);
            }

        }).catch(error => {
            alert(t('auth.errorOccurred') + ':' + (error.response?.data?.error ?? error.message));

        });
    };

    return (
        <motion.div className="p-10"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 1 }}>
            <Card elevation={0} style={{ padding: 24, borderRadius: 16, background: 'rgba(255,255,255,0.2)', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
                <CardContent style={{ borderRadius: 16, background: 'transparent' }}>
                    <Typography variant="h5" component="h2" gutterBottom>
                        {t('auth.login')}
                    </Typography>
                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label htmlFor="email">{t('auth.email')}</label>
                            <input
                                type="text"
                                id="email"
                                name="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                style={{ borderRadius: '16px', padding: '8px', width: '100%' }}
                            />
                        </div>
                        <div className="input-group">
                            <label htmlFor="password">{t('auth.password')}</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                style={{ borderRadius: '16px', padding: '8px', width: '100%' }}
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            style={{
                                borderRadius: '16px',
                                padding: '8px',
                                width: '100%',
                                background: 'rgba(255,255,255,0.1)',
                                border: 'none',
                                color: '#222',
                                cursor: 'pointer',
                                transition: 'background 0.5s'
                            }}
                            onMouseOver={e => (e.currentTarget.style.background = 'rgba(0,0,0,0.08)')}
                            onMouseOut={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
                        >
                            {t('auth.login')}
                        </button>
                    </form>
                    <p>{t('auth.dontHaveAccount')} <Link to="/register">{t('auth.registerHere')}</Link></p>
                    <p><Link to="/reset-password">{t('auth.forgotPassword')}</Link></p>

                </CardContent>
            </Card>
        </motion.div>
    );
};

export default Login;