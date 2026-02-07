import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Photos } from '../../Photo';
import { Link, useNavigate } from 'react-router-dom';
import styles from './personalAccount.module.scss';

function PersonalAccount() {
    const { t, i18n } = useTranslation();
    const [show, setShow] = useState(false);
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = () => {
        const loginRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
        const passwordRegex = /^[a-zA-Z0-9]{6,}$/;

        if (!loginRegex.test(login)) {
            setError(t('personalAccount.errors.loginFormat'));
            return;
        }

        if (!passwordRegex.test(password)) {
            setError(t('personalAccount.errors.passwordLength'));
            return;
        }

        setError('');
        navigate('/account');
    };

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
    };

    return (
        <div className={styles.registerMain}>
            <div className={styles.register}>
                <Link to="/">
                    <img src={Photos.logo} alt={t('personalAccount.logoAlt')} />
                </Link>

                <div className={styles.loginAcc}>
                    <div className={styles.login}>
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
                            <h2>{t('personalAccount.title')}</h2>
                        </div>

                        <div className={styles.password}>
                            <input
                                type="text"
                                placeholder={t('personalAccount.login')}
                                value={login}
                                onChange={(e) => setLogin(e.target.value)}
                            />

                            <div className={styles.passwordInput}>
                                <input
                                    type={show ? 'text' : 'password'}
                                    placeholder={t('personalAccount.password')}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />

                                <img
                                    src={show ? Photos.off : Photos.on}
                                    alt={
                                        show
                                            ? t('personalAccount.hidePassword')
                                            : t('personalAccount.showPassword')
                                    }
                                    className={styles.eye}
                                    onClick={() => setShow(!show)}
                                />
                            </div>
                        </div>

                        {error && <div className={styles.error}>{error}</div>}

                        <div className={styles.endBut}>
                            <div className={styles.endLogin}>
                                <Link to="/recovery">
                                    <button>{t('personalAccount.forgotPassword')}</button>
                                </Link>
                                <button className={styles.butTwo} onClick={handleLogin}>
                                    {t('personalAccount.loginButton')}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PersonalAccount;
