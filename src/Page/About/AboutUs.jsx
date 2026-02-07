import { useTranslation } from 'react-i18next';
import styles from './AboutUs_style.module.scss';
import { Photos } from '../../Photo';

function AboutUs() {
    const { t, i18n } = useTranslation();

    const gridBlockData = t('about.gridBlock', { returnObjects: true });
    const gridProductBlockData = t('about.gridProductBlock', { returnObjects: true });

    return (
        <div className={styles.AboutUsMain}>
            <div className={styles.About_h1}>
                <h1>{t('about.title')}</h1>
            </div>

            <div className={styles.sectionEra}>
                <div className={styles.dataEra}>
                    <p>{t('about.description1')}</p>
                    <img src={Photos.aboutPhoto} alt={t('about.companyPhoto')} />
                    <p className={styles.p2}>{t('about.description2')}</p>
                    <h3>{t('about.newEra')}</h3>
                    <p className={styles.p2}>{t('about.description3')}</p>
                </div>
            </div>

            <div className={styles.ourAdvantages}>
                <div className={styles.titleText}>
                    <h2>{t('about.advantagesTitle1')}</h2>
                    <h2>{t('about.advantagesTitle2')}</h2>
                </div>
                <div></div>
                <div className={styles.advantagesGrid}>
                    {Array.isArray(gridBlockData) &&
                        gridBlockData.map((service) => (
                            <div key={service.id}>
                                <div className={styles.advantagesGridList}>
                                    <div className={styles.gridBlock}>
                                        <h3>{service.title}</h3>
                                        <p>{service.description}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                </div>
            </div>

            <div className={styles.productBlockMain}>
                <div className={styles.productMainText}>
                    <h2>{t('about.productTitle')}</h2>
                    <p>{t('about.productDescription')}</p>
                </div>
                <div className={styles.productBlock}>
                    {Array.isArray(gridProductBlockData) &&
                        gridProductBlockData.map((product) => (
                            <div key={product.id} className={styles.productGridList}>
                                <div className={styles.productGridBlock}>
                                    <div className={styles.emptyBlock}></div>
                                    <div className={styles.textProduct}>
                                        <h3>{product.title}</h3>
                                        <p>{product.description}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                </div>
            </div>
        </div>
    );
}

export default AboutUs;
