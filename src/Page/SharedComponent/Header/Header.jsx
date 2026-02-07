import { Photos } from '../../../Photo';
import styles from './Header_style.module.scss';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

function Header() {
    const { t, i18n } = useTranslation();
    const [openLang, setOpenLang] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const changeLang = (lng) => {
        i18n.changeLanguage(lng);
        localStorage.setItem('lang', lng);
        setOpenLang(false);
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <header className={styles.header}>
            <div className={styles.header_all}>
                <div className={styles.logo_photo}>
                    <Link to="/">
                        <img src={Photos.logo} alt="Logo" />
                    </Link>
                </div>

                <div
                    className={`${styles.burger} ${isMenuOpen ? styles.active : ''}`}
                    onClick={toggleMenu}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                <div className={`${styles.list} ${isMenuOpen ? styles.active : ''}`}>
                    <ul className={styles.list_menu}>
                        <li onClick={closeMenu}>
                            <Link to="/about">{t('header.about')}</Link>
                        </li>
                        <li onClick={closeMenu}>
                            <Link to="/internet">{t('header.internet')}</Link>
                        </li>
                        <li onClick={closeMenu}>
                            <Link to="/phone">{t('header.phone')}</Link>
                        </li>
                        <li onClick={closeMenu}>
                            <a href="">{t('header.hosting')}</a>
                        </li>
                    </ul>

                    <ul className={styles.list_contacts}>
                        <li className={styles.mancall_list}>
                            <img src={Photos.mancall} alt="Phone" />
                            <a href="">78 113-0808</a>
                        </li>

                        <li className={styles.login_list} onClick={closeMenu}>
                            <img src={Photos.login} alt="Login" />
                            <Link to="/personalAccount">{t('header.account')}</Link>
                        </li>

                        <li className={styles.langBox}>
                            <div
                                className={styles.currentLang}
                                onClick={() => setOpenLang(!openLang)}>
                                {i18n.language.toUpperCase()}
                            </div>

                            {openLang && (
                                <div className={styles.langList}>
                                    {['ru', 'uz', 'en']
                                        .filter((l) => l !== i18n.language)
                                        .map((l) => (
                                            <span key={l} onClick={() => changeLang(l)}>
                                                {l.toUpperCase()}
                                            </span>
                                        ))}
                                </div>
                            )}
                        </li>
                    </ul>
                </div>
            </div>
        </header>
    );
}

export default Header;
