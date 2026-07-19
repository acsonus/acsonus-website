import { useTranslation } from 'react-i18next';

function Welcome() {
  const { t } = useTranslation();
  return (
    <div>
      <h1>{t('pages.welcome.title')}</h1>
      <p>{t('pages.welcome.cvInfo')}</p>
      <p>{t('pages.welcome.licenseInfo')}</p>
    </div>
  );
}
export default Welcome;