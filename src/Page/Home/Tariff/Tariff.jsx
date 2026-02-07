import styles from './Tariff_style.module.scss';
import { Photos } from '../../../Photo';
import { useTranslation } from 'react-i18next';

function Tariff() {
    const { t } = useTranslation();

    const tariffs = t('tariff.items', { returnObjects: true });
    const titleLine1 = t('tariff.title.line1');
    const titleLine2 = t('tariff.title.line2');

    return (
        <div className={styles.tariffList}>
            <div className={styles.textListMain}>
                <p className={styles.textList}>{titleLine1}</p>
                <p className={styles.textList}>{titleLine2}</p>
            </div>
            <div className={styles.tariffGrid}>
                {tariffs.map((tariff, index) => (
                    <div key={index} className={styles.tariffCard}>
                        <div className={styles.tariffBlock}>
                            <div className={styles.topTariff}>
                                <h3>{tariff.title}</h3>
                                <div className={styles.textTop}>
                                    <p className={styles.descriptionColor}>
                                        {tariff.descriptionColor}{' '}
                                        <span className={styles.description}>
                                            {tariff.description}
                                        </span>
                                    </p>
                                </div>
                            </div>

                            <div className={styles.bottomTariff}>
                                {tariff.button && <button>{tariff.button}</button>}
                                {tariff.hasIcon && <img src={Photos.handGift} alt={tariff.title} />}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Tariff;
