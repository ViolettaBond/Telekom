import { useTranslation } from 'react-i18next';
import styles from './InternetTariff_style.module.scss';
import { Photos } from '../../../Photo';

const InternetTariff = () => {
    const { t } = useTranslation();

    const tariffItemsData = t('internetTariff.items', { returnObjects: true });

    if (!Array.isArray(tariffItemsData) || tariffItemsData.length === 0) {
        return <div className={styles.loading}>Loading tariffs...</div>;
    }

    return (
        <div className={styles.tariffList}>
            {tariffItemsData.map((tariff) => (
                <div key={tariff.id} className={styles.tariffCard}>
                    <h3>{tariff.title}</h3>
                    <div className={styles.tariffTextImg}>
                        <p>{tariff.description}</p>
                        <img src={Photos[tariff.iconKey] || tariff.icon} alt={tariff.alt || ''} />
                    </div>
                </div>
            ))}
        </div>
    );
};

export default InternetTariff;
