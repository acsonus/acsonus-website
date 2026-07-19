import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';

function About() {
    const { t } = useTranslation();
    const pageVariants = {
        initial: { opacity: 0, y: 50 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -50 },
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

            <h1>{t('pages.about.title')}</h1>
            <p>{t('pages.about.cvInfo')}</p>
            <p>{t('pages.about.agreementsInfo')}</p>
            <p>{t('pages.about.settingsInfo')}</p>
        </motion.div>
    )
}
export default About;