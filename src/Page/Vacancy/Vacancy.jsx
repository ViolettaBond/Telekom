import { useState } from 'react';
import styles from './Vacancy.module.scss';
import { useTranslation } from 'react-i18next';

function Vacancy() {
    const [openIndex, setOpenIndex] = useState(-1);
    const toggle = (i) => {
        setOpenIndex(openIndex === i ? -1 : i);
    };

    const { t } = useTranslation();
    const vacancies = t('vacancy.list', { returnObjects: true });

    if (!Array.isArray(vacancies)) {
        return <div>Loading vacancies...</div>;
    }

    return (
        <div className={styles.faqPage}>
            <div className={styles.headFAQ}>
                <h1>{t('vacancy.title')}</h1>
            </div>

            <div className={styles.list}>
                {vacancies.map((item, i) => (
                    <div key={i} className={styles.card}>
                        <div className={styles.topCard} onClick={() => toggle(i)}>
                            <span>{item.title}</span>
                            <span className={styles.icon}>{openIndex === i ? '−' : '+'}</span>
                        </div>

                        {openIndex === i && (
                            <div className={styles.bodyCard}>
                                <ul>
                                    <li>{item.content}</li>
                                    <li>{item.employment}</li>
                                    <li>
                                        <strong>{item.responsibilities}</strong>
                                    </li>
                                    <li>{item.p1}</li>
                                    <li>{item.p2}</li>
                                    <li>{item.p3}</li>
                                    <li>{item.p4}</li>
                                    <li>{item.p5}</li>
                                    <li>{item.p6}</li>
                                    <li>{item.p7}</li>
                                    <li>{item.p8}</li>
                                    <li>{item.p9}</li>
                                    <li>{item.p10}</li>
                                    <li>{item.p11}</li>
                                    <li>
                                        <strong>{item.requirements}</strong>
                                    </li>
                                    <li>{item.gender}</li>
                                    <li>{item.education}</li>
                                    <li>{item.experience}</li>
                                    <li>{item.language}</li>
                                    <li>{item.knowledge}</li>
                                    <li>{item.ACCA}</li>
                                    <li>
                                        <strong>{item.conditions}</strong>
                                    </li>
                                    <li>{item.work}</li>
                                    <li>{item.office}</li>
                                    <li>{item.official}</li>
                                    <li>{item.company}</li>
                                </ul>

                                <div className={styles.buttonList}>
                                    <button>{t('vacancy.buttons.hh')}</button>
                                    <button className={styles.btn}>
                                        {t('vacancy.buttons.send')}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className={styles.wrapperMain}>
                <div className={styles.wrapper}>
                    <h2 className={styles.title}>{t('vacancy.form.title')}</h2>
                    <div className={styles.form}>
                        <div className={styles.left}>
                            <input placeholder={t('vacancy.form.name')} />
                            <input placeholder={t('vacancy.form.phone')} />
                            <input placeholder={t('vacancy.form.email')} />
                        </div>

                        <div className={styles.right}>
                            <textarea placeholder={t('vacancy.form.message')} />
                        </div>
                    </div>

                    <div className={styles.bottom}>
                        <p>{t('vacancy.form.policy')}</p>
                        <button>{t('vacancy.form.submit')}</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Vacancy;
