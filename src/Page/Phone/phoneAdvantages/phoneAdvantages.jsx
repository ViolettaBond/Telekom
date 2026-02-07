import { useTranslation } from 'react-i18next';
import styles from './Advantages.module.scss';

const Advantages = () => {
    const { t } = useTranslation();

    const advantagesData = t('advantages.items', { returnObjects: true });

    if (!Array.isArray(advantagesData) || advantagesData.length === 0) {
        return <div className={styles.loading}>Loading advantages...</div>;
    }

    return (
        <section className={styles.advantages}>
            <h2 className={styles.title}>{t('advantages.title')}</h2>

            {advantagesData.map((item, index) => (
                <div
                    key={index}
                    className={`${styles.row} ${index % 2 === 1 ? styles.reverse : ''}`}>
                    <div className={styles.square} />

                    <div className={styles.text}>
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                    </div>
                </div>
            ))}
        </section>
    );
};

export default Advantages;
