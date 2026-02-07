import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Photos } from '../../../Photo';
import { Link } from 'react-router-dom';
import styles from './recovery.module.scss';

function Recovery() {
    const { t, i18n } = useTranslation();
    const [registrationId, setRegistrationId] = useState('');
    const [login, setLogin] = useState('');
    const [email, setEmail] = useState('');

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({ registrationId, login, email });
        alert(t('recovery.submissionMessage'));
    };

    return (
        <div className={styles.registerMain}>
            <div className={styles.register}>
                <Link to="/login">
                    <img src={Photos.logo} alt={t('recovery.logoAlt')} />
                </Link>

                <div className={styles.loginAcc}>
                    <form className={styles.login} onSubmit={handleSubmit}>
                        <ul className={styles.languageSwitcher}>
                            <li
                                className={i18n.language === 'ru' ? styles.active : ''}
                                onClick={() => changeLanguage('ru')}>
                                Ру
                            </li>
                            <li
                                className={i18n.language === 'uz' ? styles.active : ''}
                                onClick={() => changeLanguage('uz')}>
                                O'z
                            </li>
                            <li
                                className={i18n.language === 'en' ? styles.active : ''}
                                onClick={() => changeLanguage('en')}>
                                En
                            </li>
                        </ul>

                        <div className={styles.title}>
                            <h2>{t('recovery.title')}</h2>
                        </div>

                        <div className={styles.password}>
                            <input
                                placeholder={t('recovery.registrationId')}
                                value={registrationId}
                                onChange={(e) => setRegistrationId(e.target.value)}
                                required
                            />
                            <input
                                placeholder={t('recovery.login')}
                                value={login}
                                onChange={(e) => setLogin(e.target.value)}
                                required
                            />
                            <input
                                type="email"
                                placeholder={t('recovery.email')}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className={styles.endLogin}>
                            <Link to="/personalAccount">
                                <button type="button">{t('recovery.back')}</button>
                            </Link>

                            <button type="submit" className={styles.butTwo}>
                                {t('recovery.submit')}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Recovery;
