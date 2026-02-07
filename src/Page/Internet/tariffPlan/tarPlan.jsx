import { useTranslation } from 'react-i18next';
import styles from './tariffPlan_style.module.scss';
import { getTariffPlans } from './tariffPlansData';

const TarPlan = () => {
    const { t } = useTranslation();

    const tariffPlans = getTariffPlans(t);

    return (
        <div className={styles.tariffContainer}>
            <h2 className={styles.textMain}>{t('tariffPlans.mainTitle')}</h2>
            {tariffPlans.map((plan) => (
                <div key={plan.id} className={styles.planSection}>
                    <div className={styles.leftPlan}>
                        <h2 className={styles.planTitle}>{plan.title}</h2>
                        {plan.subTitle && <p className={styles.subTitle}>{plan.subTitle}</p>}
                        {plan.addSubTitle && (
                            <p className={styles.addSubTitle}>{plan.addSubTitle}</p>
                        )}
                        {plan.note && <p className={styles.noteText}>{plan.note}</p>}
                        {plan.button && <button>{plan.button}</button>}
                    </div>

                    <div className={styles.tariffTable}>
                        <div className={styles.tariffHead}>
                            <span>{plan.tariffHead.name}</span>
                            <span>{plan.tariffHead.day}</span>
                            <span>{plan.tariffHead.night}</span>
                            <span>{plan.tariffHead.price}</span>
                        </div>

                        {plan.tariffs.map((tariff) => (
                            <div key={tariff.id} className={styles.tariffRow}>
                                <span>{tariff.name}</span>
                                <span>
                                    {tariff.day}{' '}
                                    {typeof tariff.day === 'number'
                                        ? t('tariffPlans.common.mbps')
                                        : ''}
                                </span>
                                <span>
                                    {tariff.night}{' '}
                                    {typeof tariff.night === 'number'
                                        ? t('tariffPlans.common.mbps')
                                        : ''}
                                </span>
                                <span>{tariff.price}</span>
                            </div>
                        ))}

                        <div className={styles.endTariff}>
                            {' '}
                            {plan.endTitle && <p className={styles.endTitle}>{plan.endTitle}</p>}
                            <div className={styles.endBut}>
                                {plan.end && <p className={styles.end}>{plan.end}</p>}
                                {plan.endButton && (
                                    <button className={styles.endButton}>{plan.endButton}</button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TarPlan;
