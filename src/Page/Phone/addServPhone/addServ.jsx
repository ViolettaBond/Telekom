import { useTranslation } from 'react-i18next';
import styles from './addServ.module.scss';
import { Photos } from '../../../Photo';

const AddServ = () => {
    const { t } = useTranslation();

    const addServData = t('addServices.items', { returnObjects: true });

    if (!Array.isArray(addServData) || addServData.length === 0) {
        return <div className={styles.loading}>Loading services...</div>;
    }

    return (
        <section className={styles.addMain}>
            <div className={styles.titleMain}>
                <h2>{t('addServices.title')}</h2>
            </div>

            <div className={styles.gridNumber}>
                {addServData.map((item, index) => (
                    <div key={index} className={styles.gridCard}>
                        <h3>{item.title}</h3>

                        {item.description && (
                            <p className={styles.textDescription}>{item.description}</p>
                        )}

                        <div className={styles.textGrid}>
                            <div className={styles.text}>
                                {item.text && <p>{item.text}</p>}
                                {item.textTwo && <p>{item.textTwo}</p>}
                                {item.textThree && (
                                    <p>
                                        {item.textThree}
                                        {item.textFour && <>, {item.textFour}</>}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className={styles.endGrid}>
                            <button>{item.button}</button>
                            {item.iconKey && (
                                <img
                                    src={Photos[item.iconKey] || item.icon}
                                    alt={item.alt || item.title}
                                />
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default AddServ;
