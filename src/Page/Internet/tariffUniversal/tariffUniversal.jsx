import { useTranslation } from 'react-i18next';
import styles from './tariffUniversal_style.module.scss';
import { Photos } from '../../../Photo';

const TariffUniversal = () => {
    const { t } = useTranslation();

    const tariffAbonentData = t('tariffUniversal.items', { returnObjects: true });

    if (!Array.isArray(tariffAbonentData) || tariffAbonentData.length === 0) {
        return <div className={styles.loading}>Loading tariff information...</div>;
    }

    return (
        <div className={styles.tariffList}>
            <h1>{t('tariffUniversal.title')}</h1>
            <div className={styles.leftRightTariff}>
                <img src={Photos.TariffPlanImg} alt={t('tariffUniversal.imageAlt')} />
                <div className={styles.tariffSection}>
                    {tariffAbonentData.map((tariff) => (
                        <div key={tariff.id}>
                            <div className={styles.tariffRight}>
                                <h3>{tariff.title}</h3>
                                <p>{tariff.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TariffUniversal;
