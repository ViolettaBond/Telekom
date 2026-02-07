import { useTranslation } from 'react-i18next';
import styles from './phoneAnimation_style.module.scss';
import { Photos } from '../../../Photo';

function PhoneAnimation() {
    const { t } = useTranslation();

    return (
        <div className={styles.animationOfficeColor}>
            <div className={styles.animationOffice}>
                <img src={Photos.phoneLeft} alt={t('phoneAnimation.leftPhoneAlt')} />
                <h1>{t('phoneAnimation.title')}</h1>
                <img src={Photos.phoneRight} alt={t('phoneAnimation.rightPhoneAlt')} />
            </div>
        </div>
    );
}

export default PhoneAnimation;
