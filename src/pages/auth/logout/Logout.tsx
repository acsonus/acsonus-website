import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';


export default function Logout() {
    const { t } = useTranslation();
    const pageVariants = {
        initial: { opacity: 0, y: 50 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -50 },
    };
    const navigate = useNavigate();
    function logout() {
        navigate("/login");
    }
    return (
        <motion.div
            className="p-10"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 1}}
        >
            <div>
                <h1>{t('auth.logout')}</h1>
                <p>{t('auth.loggedOut')}</p>
                <button onClick={logout}>
                    {t('auth.loginAgain')}
                </button>
            </div>
        </motion.div >
    );
}
