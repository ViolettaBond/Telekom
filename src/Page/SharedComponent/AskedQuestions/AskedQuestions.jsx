import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './AskedQuestions_style.module.scss';
import FaqItem from './FaqItem';

const AskedQuestions = ({ isVertical = false, showTitle = true }) => {
    const { t, i18n } = useTranslation();

    const faqListData = t('askedQuestions.items', { returnObjects: true });

    const [openId, setOpenId] = useState(null);

    return (
        <div className={isVertical ? styles.faqVertical : styles.faq}>
            {showTitle && <h2>{t('askedQuestions.title')}</h2>}

            {isVertical ? (
                <div className={styles.verticalList}>
                    {faqListData.map((item) => (
                        <FaqItem key={item.id} item={item} openId={openId} setOpenId={setOpenId} />
                    ))}
                </div>
            ) : (
                <div className={styles.faqColumns}>
                    <div className={styles.column}>
                        {faqListData
                            .filter((_, i) => i % 2 === 0)
                            .map((item) => (
                                <FaqItem
                                    key={item.id}
                                    item={item}
                                    openId={openId}
                                    setOpenId={setOpenId}
                                />
                            ))}
                    </div>
                    <div className={styles.column}>
                        {faqListData
                            .filter((_, i) => i % 2 !== 0)
                            .map((item) => (
                                <FaqItem
                                    key={item.id}
                                    item={item}
                                    openId={openId}
                                    setOpenId={setOpenId}
                                />
                            ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AskedQuestions;
