import { useTranslation } from 'react-i18next';
import AskedQuestions from '../SharedComponent/AskedQuestions/AskedQuestions';
import styles from './FAQ.module.scss';
import { Link } from 'react-router-dom';

function FAQ() {
    const { t } = useTranslation();

    const sidebarItems = t('faq.sidebarItems', { returnObjects: true });

    return (
        <div className={styles.faqPage}>
            <div className={styles.headFAQ}>
                <h1>{t('faq.title')}</h1>
            </div>

            <div className={styles.faqContainerMain}>
                <div className={styles.faqContainer}>
                    <div className={styles.sidebar}>
                        <ul>
                            {Array.isArray(sidebarItems) &&
                                sidebarItems.map((item, index) => (
                                    <li key={index}>
                                        {item.link ? (
                                            <Link to={item.link}>{item.text}</Link>
                                        ) : (
                                            <span>{item.text}</span>
                                        )}
                                    </li>
                                ))}
                        </ul>
                    </div>

                    <AskedQuestions isVertical={true} showTitle={false} />
                </div>
            </div>
        </div>
    );
}

export default FAQ;
