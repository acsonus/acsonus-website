import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';

function useQuery() {
    return new URLSearchParams(useLocation().search);
}

function VerifyEmail() {
    const { t } = useTranslation();
    const query = useQuery();
    const navigate = useNavigate();
    const [code, setCode] = useState<string | null>(null);
    const [status, setStatus] = useState<'pending' | 'success' | 'error'>('pending');
    const [message, setMessage] = useState('');
    const [isButtonDisabled, setIsButtonDisabled] = useState(false);
    useEffect(() => {
        const token = query.get('token');
        if (!token) {
            setStatus('error');
            setMessage(t('auth.noVerificationCode'));
            return;
        }
        else {
            setCode(token);
        }
    }, []);


    // Call backend API to verify the code
    async function clickVerify() {
        console.log("Verifying email...");
        if (code) {
            setIsButtonDisabled(true);
            axios
                .post(`/api/auth/verify-email`, { token: code })
                .then(res => {
                    const data = res.data;
                    if (data.data.success) {
                        setStatus('success');
                        setMessage(t('auth.emailVerifiedSuccess'));
                        setTimeout(() => navigate('/login'), 3000);
                    } else {
                        setStatus('error');
                        setTimeout(() => setIsButtonDisabled(false), 3000);
                        setMessage(data.error || t('auth.verificationFailed'));
                        setIsButtonDisabled(false);
                    }
                })
                .catch(() => {
                    console.error('Catch block called failed.');
                    setStatus('error');
                    setMessage(t('auth.verificationFailed'));
                    setTimeout(() => setIsButtonDisabled(false), 3000);
                });
        }
    }

    return (
        <div className="verify-container">
            <div className="verify-card">
                <h1>{t('auth.emailVerification')}</h1>
                {status === 'pending' && <p>{t('auth.verifyingEmail')}</p>}
                {status === 'success' && <p className="success">{message}</p>}
                {status === 'error' && <p className="error">{message}</p>}
            </div>

            <button id="verifyBtn" style={{ backgroundColor: isButtonDisabled ? '#cccccc' : '#007bff', color: isButtonDisabled ? '#888888' : '#ffffff', cursor: isButtonDisabled ? 'not-allowed' : 'pointer', border: '1px solid #bbbbbb' }} onClick={clickVerify} disabled={isButtonDisabled}>
                {isButtonDisabled ? t('auth.pleaseWait') : t('auth.verifyEmail')}
            </button>
        </div>
    );
}

export default VerifyEmail;