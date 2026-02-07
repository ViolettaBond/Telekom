import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './Account.module.scss';
import { Photos } from '../../../Photo';

function Account() {
    const { t } = useTranslation();
    const [expandedCards, setExpandedCards] = useState({});
    const [isMobile, setIsMobile] = useState(false);

    const clientsData = t('account.clientsData', { returnObjects: true });
    const addServData = t('account.additionalServices', { returnObjects: true });
    const serviceCallData = t('account.serviceCall', { returnObjects: true });

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 738);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);

        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    if (!Array.isArray(clientsData) || !Array.isArray(addServData)) {
        return <div className={styles.loading}>Loading account information...</div>;
    }

    const client = clientsData[0];

    const truncateText = (text, maxLength) => {
        if (!isMobile) return text;
        if (text.length <= maxLength) return text;
        return text.substr(0, maxLength) + '...';
    };

    const toggleCardExpansion = (index) => {
        setExpandedCards((prev) => ({
            ...prev,
            [index]: !prev[index],
        }));
    };

    const mobileTextLength = 100;

    return (
        <div className={styles.accountMain}>
            <div className={styles.accountContainer}>
                <h1 className={styles.accountTitle}>{t('account.title')}</h1>

                <div className={styles.accountStatus}>
                    <p className={styles.statusText}>
                        {t('account.serviceStatus')}:{' '}
                        <span className={styles.statusActive}>{t('account.statusActive')}</span>
                    </p>

                    <div className={styles.accountActions}>
                        <div className={styles.actionItem}>
                            <img src={Photos.passwordSmen} alt={t('account.changePasswordAlt')} />
                            <p className={styles.actionText}>{t('account.changePassword')}</p>
                        </div>

                        <div className={styles.actionItemTwo}>
                            <img src={Photos.logout} alt={t('account.logoutAlt')} />
                            <p className={styles.actionText}>{t('account.logout')}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.clientInfo}>
                <div className={styles.reminder}>
                    <h3>
                        <span>!</span> {t('account.reminder')}
                    </h3>
                </div>

                {Object.values(client).map((section, index) => (
                    <div key={index} className={styles.infoBlock}>
                        <div className={styles.leftCol}>
                            <h3 className={styles.title}>{section.title}</h3>

                            {section.title === t('account.personalStatus.title') && (
                                <button className={styles.payBtn}>{t('account.payButton')}</button>
                            )}
                        </div>

                        <div className={styles.list}>
                            {section.data.map((item, i) => (
                                <p key={i} className={styles.row}>
                                    {item.label && (
                                        <span className={styles.label}>{item.label}</span>
                                    )}
                                    <span
                                        className={`${styles.value} ${
                                            item.type ? styles[item.type] : ''
                                        }`}>
                                        {item.value}
                                    </span>
                                </p>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className={styles.cardsMain}>
                <h2>{t('account.additionalServicesTitle')}</h2>
                <div className={styles.cards}>
                    {addServData.map((item, index) => {
                        const isExpanded = expandedCards[index] || false;
                        const showToggleButton = isMobile && item.text.length > mobileTextLength;

                        return (
                            <div key={index} className={styles.card}>
                                <h3>{item.title}</h3>

                                <div className={styles.textContainer}>
                                    <p
                                        className={`${styles.text} ${isExpanded ? styles.expanded : ''}`}>
                                        {showToggleButton && !isExpanded
                                            ? truncateText(item.text, mobileTextLength)
                                            : item.text}
                                    </p>

                                    {showToggleButton && (
                                        <button
                                            className={styles.toggleTextBtn}
                                            onClick={() => toggleCardExpansion(index)}>
                                            {isExpanded
                                                ? t('account.showLess')
                                                : t('account.showMore')}
                                        </button>
                                    )}
                                </div>

                                <button className={styles.cardButton}>{item.button}</button>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className={styles.serviceCallMain}>
                <div className={styles.serviceCall}>
                    <h2>{serviceCallData.title}</h2>
                    <p>{serviceCallData.description}</p>
                    <button>{serviceCallData.button}</button>
                </div>
            </div>
        </div>
    );
}

export default Account;
