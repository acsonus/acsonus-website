import { useTranslation } from 'react-i18next';

export default function  PageNotFound(){
    const { t } = useTranslation();

    return (
        <div> 
            <h1>{t('pages.notFound.title')}</h1>
            <div className="dashboardContainer">
                <p>{t('pages.notFound.message')}</p>
            </div>
        </div>
    )
}