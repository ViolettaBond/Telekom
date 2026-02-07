import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './InternetAnimation_style.module.scss';
import { Photos } from '../../../Photo';

function InternetAnimation() {
    const { t } = useTranslation();
    const rocketRef = useRef(null);
    const [active, setActive] = useState('doma');

    const handleClick = (target) => {
        setActive(target);
        const rocket = rocketRef.current;
        if (!rocket) return;

        rocket.classList.remove(styles.fly, styles.flyBack);
        void rocket.offsetWidth;

        if (target === 'ofisa') {
            rocket.classList.add(styles.fly);
        } else {
            rocket.classList.add(styles.flyBack);
        }
    };

    const getAltText = () => {
        if (active === 'doma') {
            return t('internetAnimation.homeRocket');
        } else {
            return t('internetAnimation.officeRocket');
        }
    };

    return (
        <div className={styles.animationOfficeColor}>
            <div className={styles.animationOffice}>
                <h1>
                    {t('internetAnimation.title.before')}{' '}
                    <span
                        className={active === 'doma' ? styles.activeSpan : styles.inactiveSpan}
                        onClick={() => handleClick('doma')}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                handleClick('doma');
                            }
                        }}>
                        {t('internetAnimation.home')}
                    </span>{' '}
                    {t('internetAnimation.title.middle')}{' '}
                    <span
                        className={active === 'ofisa' ? styles.activeSpan : styles.inactiveSpan}
                        onClick={() => handleClick('ofisa')}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                handleClick('ofisa');
                            }
                        }}>
                        {t('internetAnimation.office')}
                    </span>
                    {t('internetAnimation.title.after')}
                </h1>
                <img
                    ref={rocketRef}
                    className={styles.image}
                    src={Photos.rocket}
                    alt={getAltText()}
                />
            </div>
        </div>
    );
}

export default InternetAnimation;
