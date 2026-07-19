import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Settings.css';

function Settings() {
    const { t } = useTranslation();
    const [activeSection, setActiveSection] = useState<string | null>(null);
    const [settings, setSettings] = useState({
        // Privacy Settings
        profileVisibility: 'public',
        postsVisibility: 'friends',
        dataSharing: false,
        
        // Security Options
        twoFactorAuth: false,
        
        // Notification Preferences
        emailNotifications: true,
        smsNotifications: false,
        inAppNotifications: true,
        
        // Language and Region
        language: 'en',
        region: 'US',
        
        // Accessibility
        screenReader: false,
        textSize: 'medium',
        highContrast: false,
        
        // Theme
        theme: 'light',
        
        // Account
        accountStatus: 'active'
    });

    const toggleSection = (section: string) => {
        setActiveSection(activeSection === section ? null : section);
    };

    const handleSettingChange = (key: string, value: any) => {
        setSettings(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const handleSave = () => {
        // Save settings to backend
        console.log('Saving settings:', settings);
        alert(t('pages.settings.saveSuccess'));
    };

    return (
        <div className="settings-container">
            <div className="settings-card">
                <h1>{t('pages.settings.title')}</h1>
                
                {/* Privacy Settings */}
                <div className="settings-section">
                    <div 
                        className="settings-header" 
                        onClick={() => toggleSection('privacy')}
                    >
                        <h3>{t('pages.settings.privacySettings')}</h3>
                        <span className={`arrow ${activeSection === 'privacy' ? 'expanded' : ''}`}>▼</span>
                    </div>
                    {activeSection === 'privacy' && (
                        <div className="settings-content">
                            <div className="setting-item">
                                <label>{t('pages.settings.profileVisibility')}:</label>
                                <select 
                                    value={settings.profileVisibility}
                                    onChange={(e) => handleSettingChange('profileVisibility', e.target.value)}
                                >
                                    <option value="public">{t('pages.settings.public')}</option>
                                    <option value="friends">{t('pages.settings.friendsOnly')}</option>
                                    <option value="private">{t('pages.settings.private')}</option>
                                </select>
                            </div>
                            <div className="setting-item">
                                <label>{t('pages.settings.postsVisibility')}:</label>
                                <select 
                                    value={settings.postsVisibility}
                                    onChange={(e) => handleSettingChange('postsVisibility', e.target.value)}
                                >
                                    <option value="public">{t('pages.settings.public')}</option>
                                    <option value="friends">{t('pages.settings.friendsOnly')}</option>
                                    <option value="private">{t('pages.settings.private')}</option>
                                </select>
                            </div>
                            <div className="setting-item">
                                <label className="checkbox-label">
                                    <input 
                                        type="checkbox"
                                        checked={settings.dataSharing}
                                        onChange={(e) => handleSettingChange('dataSharing', e.target.checked)}
                                    />
                                    {t('pages.settings.dataSharing')}
                                </label>
                            </div>
                        </div>
                    )}
                </div>

                {/* Security Options */}
                <div className="settings-section">
                    <div 
                        className="settings-header" 
                        onClick={() => toggleSection('security')}
                    >
                        <h3>{t('pages.settings.securityOptions')}</h3>
                        <span className={`arrow ${activeSection === 'security' ? 'expanded' : ''}`}>▼</span>
                    </div>
                    {activeSection === 'security' && (
                        <div className="settings-content">
                            <div className="setting-item">
                                <button className="action-btn">{t('pages.settings.changePassword')}</button>
                            </div>
                            <div className="setting-item">
                                <label className="checkbox-label">
                                    <input 
                                        type="checkbox"
                                        checked={settings.twoFactorAuth}
                                        onChange={(e) => handleSettingChange('twoFactorAuth', e.target.checked)}
                                    />
                                    {t('pages.settings.twoFactorAuth')}
                                </label>
                            </div>
                            <div className="setting-item">
                                <button className="action-btn">{t('pages.settings.manageSessions')}</button>
                            </div>
                            <div className="setting-item">
                                <button className="action-btn">{t('pages.settings.loginHistory')}</button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Notification Preferences */}
                <div className="settings-section">
                    <div 
                        className="settings-header" 
                        onClick={() => toggleSection('notifications')}
                    >
                        <h3>{t('pages.settings.notificationPreferences')}</h3>
                        <span className={`arrow ${activeSection === 'notifications' ? 'expanded' : ''}`}>▼</span>
                    </div>
                    {activeSection === 'notifications' && (
                        <div className="settings-content">
                            <div className="setting-item">
                                <label className="checkbox-label">
                                    <input 
                                        type="checkbox"
                                        checked={settings.emailNotifications}
                                        onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                                    />
                                    {t('pages.settings.emailNotifications')}
                                </label>
                            </div>
                            <div className="setting-item">
                                <label className="checkbox-label">
                                    <input 
                                        type="checkbox"
                                        checked={settings.smsNotifications}
                                        onChange={(e) => handleSettingChange('smsNotifications', e.target.checked)}
                                    />
                                    {t('pages.settings.smsNotifications')}
                                </label>
                            </div>
                            <div className="setting-item">
                                <label className="checkbox-label">
                                    <input 
                                        type="checkbox"
                                        checked={settings.inAppNotifications}
                                        onChange={(e) => handleSettingChange('inAppNotifications', e.target.checked)}
                                    />
                                    {t('pages.settings.inAppNotifications')}
                                </label>
                            </div>
                        </div>
                    )}
                </div>

                {/* Account Management */}
                <div className="settings-section">
                    <div 
                        className="settings-header" 
                        onClick={() => toggleSection('account')}
                    >
                        <h3>{t('pages.settings.accountManagement')}</h3>
                        <span className={`arrow ${activeSection === 'account' ? 'expanded' : ''}`}>▼</span>
                    </div>
                    {activeSection === 'account' && (
                        <div className="settings-content">
                            <div className="setting-item">
                                <button className="action-btn">{t('pages.settings.manageSubscriptions')}</button>
                            </div>
                            <div className="setting-item">
                                <button className="action-btn warning">{t('pages.settings.deactivateAccount')}</button>
                            </div>
                            <div className="setting-item">
                                <button className="action-btn danger">{t('pages.settings.deleteAccount')}</button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Language and Region */}
                <div className="settings-section">
                    <div 
                        className="settings-header" 
                        onClick={() => toggleSection('language')}
                    >
                        <h3>{t('pages.settings.languageRegion')}</h3>
                        <span className={`arrow ${activeSection === 'language' ? 'expanded' : ''}`}>▼</span>
                    </div>
                    {activeSection === 'language' && (
                        <div className="settings-content">
                            <div className="setting-item">
                                <label>{t('pages.settings.language')}:</label>
                                <select 
                                    value={settings.language}
                                    onChange={(e) => handleSettingChange('language', e.target.value)}
                                >
                                    <option value="en">English</option>
                                    <option value="es">Español</option>
                                    <option value="fr">Français</option>
                                    <option value="de">Deutsch</option>
                                </select>
                            </div>
                            <div className="setting-item">
                                <label>{t('pages.settings.region')}:</label>
                                <select 
                                    value={settings.region}
                                    onChange={(e) => handleSettingChange('region', e.target.value)}
                                >
                                    <option value="US">United States</option>
                                    <option value="EU">Europe</option>
                                    <option value="AS">Asia</option>
                                    <option value="AU">Australia</option>
                                </select>
                            </div>
                        </div>
                    )}
                </div>

                {/* Accessibility Features */}
                <div className="settings-section">
                    <div 
                        className="settings-header" 
                        onClick={() => toggleSection('accessibility')}
                    >
                        <h3>{t('pages.settings.accessibility')}</h3>
                        <span className={`arrow ${activeSection === 'accessibility' ? 'expanded' : ''}`}>▼</span>
                    </div>
                    {activeSection === 'accessibility' && (
                        <div className="settings-content">
                            <div className="setting-item">
                                <label className="checkbox-label">
                                    <input 
                                        type="checkbox"
                                        checked={settings.screenReader}
                                        onChange={(e) => handleSettingChange('screenReader', e.target.checked)}
                                    />
                                    {t('pages.settings.screenReader')}
                                </label>
                            </div>
                            <div className="setting-item">
                                <label>{t('pages.settings.textSize')}:</label>
                                <select 
                                    value={settings.textSize}
                                    onChange={(e) => handleSettingChange('textSize', e.target.value)}
                                >
                                    <option value="small">{t('pages.settings.small')}</option>
                                    <option value="medium">{t('pages.settings.medium')}</option>
                                    <option value="large">{t('pages.settings.large')}</option>
                                    <option value="extra-large">{t('pages.settings.extraLarge')}</option>
                                </select>
                            </div>
                            <div className="setting-item">
                                <label className="checkbox-label">
                                    <input 
                                        type="checkbox"
                                        checked={settings.highContrast}
                                        onChange={(e) => handleSettingChange('highContrast', e.target.checked)}
                                    />
                                    {t('pages.settings.highContrast')}
                                </label>
                            </div>
                        </div>
                    )}
                </div>

                {/* Theme and Appearance */}
                <div className="settings-section">
                    <div 
                        className="settings-header" 
                        onClick={() => toggleSection('theme')}
                    >
                        <h3>{t('pages.settings.themeAppearance')}</h3>
                        <span className={`arrow ${activeSection === 'theme' ? 'expanded' : ''}`}>▼</span>
                    </div>
                    {activeSection === 'theme' && (
                        <div className="settings-content">
                            <div className="setting-item">
                                <label>{t('pages.settings.theme')}:</label>
                                <select 
                                    value={settings.theme}
                                    onChange={(e) => handleSettingChange('theme', e.target.value)}
                                >
                                    <option value="light">{t('pages.settings.lightMode')}</option>
                                    <option value="dark">{t('pages.settings.darkMode')}</option>
                                    <option value="auto">{t('pages.settings.autoMode')}</option>
                                </select>
                            </div>
                        </div>
                    )}
                </div>

                {/* Integrations */}
                <div className="settings-section">
                    <div 
                        className="settings-header" 
                        onClick={() => toggleSection('integrations')}
                    >
                        <h3>{t('pages.settings.integrations')}</h3>
                        <span className={`arrow ${activeSection === 'integrations' ? 'expanded' : ''}`}>▼</span>
                    </div>
                    {activeSection === 'integrations' && (
                        <div className="settings-content">
                            <div className="setting-item">
                                <button className="action-btn">{t('pages.settings.connectedApps')}</button>
                            </div>
                            <div className="setting-item">
                                <button className="action-btn">{t('pages.settings.socialMedia')}</button>
                            </div>
                            <div className="setting-item">
                                <button className="action-btn">{t('pages.settings.apiAccess')}</button>
                            </div>
                        </div>
                    )}
                </div>

                <div className="settings-actions">
                    <button className="save-btn" onClick={handleSave}>
                        {t('pages.settings.saveAll')}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Settings;