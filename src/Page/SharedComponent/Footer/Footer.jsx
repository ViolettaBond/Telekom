import { Photos } from '../../../Photo';
import styles from './Footer_style.module.scss';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function Footer() {
    const { t, i18n } = useTranslation();
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={styles.footerContent}>
                <div className={styles.leftSection}>
                    <div className={styles.serviceLinks}>
                        <div className={styles.enter}>
                            <img src={Photos.enter} alt={t('footer.personalAccount')} />
                            <a href="#" className={styles.serviceLink}>
                                {t('footer.personalAccount')}
                            </a>
                        </div>

                        <a href="#" className={styles.serviceLink}>
                            {t('footer.coverageArea')}
                        </a>
                    </div>

                    <div className={styles.leftColumn}>
                        <div className={styles.contactBlock}>
                            <h4>{t('footer.legalEntities')}</h4>
                            <a href="tel:+998781130001">+998 78 113 0001</a>
                            <a href="tel:+998781130002">+998 78 113 0002</a>
                        </div>

                        <div className={styles.contactBlock}>
                            <h4>{t('footer.salesDepartment')}</h4>
                            <a href="tel:+998781130808">+998 78 113 0808</a>
                        </div>

                        <div className={styles.contactBlock}>
                            <h4>{t('footer.technicalSupport')}</h4>
                            <a href="tel:+998781130808">+998 78 113 0808</a>
                        </div>

                        <div className={styles.contactBlock}>
                            <h4>{t('footer.fax')}</h4>
                            <a href="tel:+998781131302">+998 78 113 1302</a>
                        </div>
                    </div>

                    <div className={styles.leftInfo}>
                        <p className={styles.copyright}>
                            {t('footer.copyright', { year: currentYear })}
                            <span>{t('footer.ginsic')}</span>
                        </p>
                    </div>
                </div>

                <div className={styles.rightSection}>
                    <div className={styles.rightMenu}>
                        <div className={styles.menuColumn}>
                            <Link to="/about">{t('footer.aboutCompany')}</Link>

                            <Link to="/phone">{t('footer.telephony')}</Link>

                            <Link to="/internet">{t('footer.internet')}</Link>
                        </div>

                        <div className={styles.menuColumn}>
                            <Link to="/vacancy">{t('footer.vacancies')}</Link>
                            <Link to="/FAQ">{t('footer.faq')}</Link>
                            <a href="#">{t('footer.contacts')}</a>
                        </div>
                    </div>

                    <div className={styles.rightInfo}>
                        <div className={styles.info}>
                            <img src={Photos.play} alt="mnogo.uz" />
                            <p>mnogo.uz</p>
                        </div>
                        <div className={styles.info}>
                            <img src={Photos.tvIcon} alt="sharq.tv" />
                            <p>sharq.tv</p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
