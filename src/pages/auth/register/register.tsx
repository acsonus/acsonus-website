import axios from 'axios';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './register.css';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';

const steps = [
    'email',
    'name',
    'surname',
    'username',
    'password',
    'repeatPassword',
    'dob',
    //'sex',
    //'photo'
];
const pageVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -50 },
};

const Register = () => {
    const { t } = useTranslation();
    const fieldLabels = {
        email: t('auth.enterEmail'),
        name: t('auth.enterName'),
        surname: t('auth.enterSurname'),
        username: t('auth.enterUsername'),
        password: t('auth.enterPassword'),
        repeatPassword: t('auth.repeatPassword'),
        dob: t('auth.dateOfBirth'),
        //sex: 'Sex',
        //photo: 'Photo'
    };

    const fieldTypes = {
        email: 'email',
        name: 'text',
        surname: 'text',
        username: 'text',
        password: 'password',
        repeatPassword: 'password',
        dob: 'date',
        //sex: 'select',
        //photo: 'file'
    };
    const [formData, setFormData] = useState({
        name: '',
        surname: '',
        username: '',
        password: '',
        repeatPassword: '',
        dob: '',
        email: '',
        sex: '',
        photo: null
    });
    const [step, setStep] = useState(0);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData({
            ...formData,
            [name]: files ? files[0] : value
        });
        setError('');
    };

    const handleNext = async (e) => {
        e.preventDefault();
        // Validation of the username
        if (step === 0) {
            // Check if email already exists
            try {
                const res = await axios.post(`/api/auth/check-email-exists`, {
                    email: formData.email
                });
                const data = res.data;
                console.log(res.data.data);
                if (!data.data.success) {
                    setError(t('auth.emailAlreadyRegistered'));
                    return;
                }
            } catch (err) {
                setError(t('auth.couldNotValidateEmail'));
                return;
            }
        }
        if (step === 3) {
            try {

                const res = await axios.post(`/api/auth/check-username-exists`, {
                    username: formData.username
                });
                const data = res.data;
                if (!data.data.success) {
                    setError(t('auth.usernameAlreadyTaken'));
                    return;
                }
                
            } catch (err) {
                setError(t('auth.couldNotValidateUsername'));
                return;
            }
        }
        const field = steps[step];
        if (!formData[field] || (field === 'password' && formData.password.length < 6)) {
            setError(t('auth.fieldRequired') + (field === 'password' ? ' (' + t('auth.minChars') + ')' : ''));
            return;
        }
        if (field === 'repeatPassword' && formData.password !== formData.repeatPassword) {
            setError(t('auth.passwordsNotMatch'));
            return;
        }
        setStep(step + 1);
    };

    const handleBack = () => {
        setError('');
        setStep(step - 1);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        //validation of birthdate
        if (field === 'dob') {
            const dobDate = new Date(formData.dob);
            const now = new Date();
            const minDate = new Date(now.getFullYear() - 100, now.getMonth(), now.getDate());
            const maxDate = new Date(now.getFullYear() - 3, now.getMonth(), now.getDate());
            if (dobDate < minDate || dobDate > maxDate) {
                setError(t('auth.invalidDob'));
                return;
            }
        }
        axios.post(`/api/auth/register`, {
            name: formData.name,
            surname: formData.surname,
            dob: formData.dob,
            email: formData.email,
            username: formData.username,
            password: formData.password,
            sex: formData.sex
        })
            .then(response => {
                alert(t('auth.registrationSuccess'));
                window.location.href = '/';
            })
            .catch(error => {
                setError(t('auth.errorOccurred') + ':' + error.response.data.error);
                console.error(error);
            });
    };

    const field = steps[step];
    const isLastStep = step === steps.length - 1;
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
                    <form onSubmit={isLastStep ? handleSubmit : handleNext} className="registerForm" style={{ maxWidth: 400, boxShadow: 'none', border: 'none', background: 'none' }}>
                        <h2>{t('auth.tellUsInfo')}</h2>
                        <div style={{ marginBottom: 24 }}>

                            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
                                {steps.map((_, idx) => (
                                    <span
                                        key={idx}
                                        style={{
                                            display: 'inline-block',
                                            width: 12,
                                            height: 12,
                                            borderRadius: '50%',
                                            margin: '0 4px',
                                            background: idx <= step ? '#333' : '#ccc',
                                            transition: 'background 0.2s'
                                        }}
                                    />
                                ))}
                            </div>

                            <Typography variant="h6" gutterBottom>
                                {fieldLabels[field]}
                            </Typography>
                            <label style={{ display: 'block', width: '100%' }}>
                                <input
                                    type={fieldTypes[field]}
                                    name={field}
                                    value={formData[field] || ''}
                                    onChange={handleChange}
                                    required
                                    autoFocus
                                    style={{
                                        width: '100%',
                                        marginTop: 8,
                                        padding: 8,
                                        fontSize: 16,
                                        boxShadow: 'none',
                                        border: '1px solid #ccc',
                                        background: '#fff',
                                        borderRadius: 8

                                    }}
                                />
                            </label>

                            {error && <div style={{ color: 'red', marginTop: 8 }}>{error}</div>}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            {step > 0 && <button type="button" onClick={handleBack} style={{
                                borderRadius: '16px',
                                padding: '8px',
                                width: '100%',
                                background: 'rgba(255,255,255,0.1)',
                                border: 'none',
                                color: '#222',
                                cursor: 'pointer',
                                transition: 'background 0.2s'
                            }}>{t('auth.back')}</button>}
                            {!isLastStep && <button type="submit" style={{
                                borderRadius: '16px',
                                padding: '8px',
                                width: '100%',
                                background: 'rgba(255,255,255,0.1)',
                                border: 'none',
                                color: '#222',
                                cursor: 'pointer',
                                transition: 'background 0.2s'
                            }}>{t('auth.next')}</button>}
                            {isLastStep && <button type="submit" style={{
                                borderRadius: '16px',
                                padding: '8px',
                                width: '100%',
                                background: 'rgba(255,255,255,0.1)',
                                border: 'none',
                                color: '#222',
                                cursor: 'pointer',
                                transition: 'background 0.2s'
                            }}>{t('auth.register')}</button>}
                        </div>

                        <div style={{ marginTop: 16 }}>
                            <Link to="/">{t('auth.backToHome')}</Link>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </motion.div>
    );
};

export default Register;
