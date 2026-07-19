import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';

const pageVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -50 },
};



export default function License() {
    const { t } = useTranslation();
    return (
        <motion.div
            className="p-10"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 1 }}
        >

            <div className="agreements">
                <h2>{t('pages.license.title')}</h2>
                <a href="Privacy Policy for Складчина Application.pdf" >{t('pages.license.privacyPolicy')}</a>
            </div>
        </motion.div>
    );
}