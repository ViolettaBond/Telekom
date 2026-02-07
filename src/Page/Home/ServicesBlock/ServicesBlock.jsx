import { useTranslation } from 'react-i18next';
import styles from './ServicesBlock_style.module.scss';
import { Photos } from '../../../Photo';

function ServicesBlock() {
    const { t, i18n } = useTranslation();
    const services = t('services.items', { returnObjects: true });

    const getTitle = () => {
        switch (i18n.language) {
            case 'en':
                return (
                    <>
                        Services for <span>home</span> or <span>office</span>
                    </>
                );
            case 'uz':
                return (
                    <>
                        Xizmatlar <span>uy</span> yoki <span>ofis</span> uchun
                    </>
                );
            case 'ru':
            default:
                return (
                    <>
                        Услуги для <span>дома</span> или <span>офиса</span>
                    </>
                );
        }
    };

    return (
        <div className={styles.servicesList}>
            <p className={styles.textMain}>{getTitle()}</p>
            {services.map((service, index) => (
                <div key={index} className={styles.serviceCard}>
                    <div className={styles.servicesSectionCard}>
                        <div className={styles.servicesSection}>
                            <div className={styles.leftIcon}>
                                {getIconForService(index) && (
                                    <img src={getIconForService(index)} alt={service.title} />
                                )}
                            </div>
                            <div className={styles.rightText}>
                                <div>
                                    <h3>{service.title}</h3>
                                    <h3 className={styles.colorText}>{service.titleColor}</h3>
                                </div>
                                <p>{service.description}</p>
                                <div className={styles.buttons}>
                                    <button className={styles.buttonFirst}>{service.button}</button>
                                    {service.buttonSecond && (
                                        <button className={styles.buttonSecond}>
                                            {service.buttonSecond}
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

function getIconForService(index) {
    const icons = [Photos.rocket, Photos.phone, Photos.TV, Photos.Hosting];
    return icons[index] || null;
}

export default ServicesBlock;
