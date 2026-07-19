import React, { useState, useEffect } from 'react';
import './Profile.css';
import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';

export function Profile() {
    const { t } = useTranslation();

    const pageVariants = {
        initial: { opacity: 0, y: 50 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -50 },
    };
    const [userInfo, setUserInfo] = useState({
        firstName: '',
        lastName: '',
        photo: null as File | null
    });
    const [photoPreview, setPhotoPreview] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    // Load existing profile data
    useEffect(() => {
        const loadProfile = async () => {
            try {
                console.log('[Profile] Loading profile data...');
                const response = await fetch('/api/auth/profile', {
                    method: 'GET',
                    credentials: 'include',
                });
                
                console.log('[Profile] Response status:', response.status, response.ok);
                
                if (response.ok) {
                    const result = await response.json();
                    console.log('[Profile] Profile data loaded:', result);
                    if (result.success && result.data) {
                        setUserInfo({
                            firstName: result.data.name || '',
                            lastName: result.data.surname || '',
                            photo: null
                        });
                        if (result.data.photo) {
                            setPhotoPreview(result.data.photo);
                        }
                    }
                } else {
                    console.error('[Profile] Failed to load profile, status:', response.status);
                }
            } catch (error) {
                console.error('Error loading profile:', error);
            }
        };
        
        loadProfile();
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setUserInfo(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setUserInfo(prev => ({
                ...prev,
                photo: file
            }));

            // Create preview
            const reader = new FileReader();
            reader.onload = (e) => {
                setPhotoPreview(e.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const formData = new FormData();
            formData.append('firstName', userInfo.firstName);
            formData.append('lastName', userInfo.lastName);
            if (userInfo.photo) {
                formData.append('photo', userInfo.photo);
            }

            const response = await fetch('/api/auth/profile', {
                method: 'PUT',
                credentials: 'include',
                body: formData
            });

            if (response.ok) {
                alert(t('pages.profile.successMessage'));
            } else {
                alert(t('pages.profile.errorMessage'));
            }
        } catch (error) {
            console.error('Error updating profile:', error);
            alert(t('pages.profile.errorMessage'));
        } finally {
            setIsLoading(false);
        }
    };

    return (

        <motion.div
            className="p-10"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 1 }}
        >
            <div className="profile-container">
                <div className="profile-card">
                    <h1>{t('pages.profile.title')}</h1>
                    <form onSubmit={handleSave} className="profile-form">
                        <div className="photo-section">
                            <div className="photo-preview">
                                {photoPreview ? (
                                    <img src={photoPreview} alt="Profile preview" className="preview-image" />
                                ) : (
                                    <div className="photo-placeholder">
                                        <span>{t('pages.profile.noPhoto')}</span>
                                    </div>
                                )}
                            </div>
                            <label htmlFor="photo" className="photo-upload-btn">
                                {t('pages.profile.choosePhoto')}
                                <input
                                    type="file"
                                    id="photo"
                                    accept="image/*"
                                    onChange={handlePhotoChange}
                                    className="photo-input"
                                />
                            </label>
                        </div>

                        <div className="form-group">
                            <label htmlFor="firstName">{t('pages.profile.firstName')}</label>
                            <input
                                type="text"
                                id="firstName"
                                name="firstName"
                                value={userInfo.firstName}
                                onChange={handleInputChange}
                                placeholder={t('pages.profile.enterFirstName')}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="lastName">{t('pages.profile.lastName')}</label>
                            <input
                                type="text"
                                id="lastName"
                                name="lastName"
                                value={userInfo.lastName}
                                onChange={handleInputChange}
                                placeholder={t('pages.profile.enterLastName')}
                                required
                            />
                        </div>

                        <button type="submit" className="save-btn" disabled={isLoading}>
                            {isLoading ? t('pages.profile.saving') : t('pages.profile.saveChanges')}
                        </button>
                    </form>
                </div>
            </div>
        </motion.div>
    );
}
