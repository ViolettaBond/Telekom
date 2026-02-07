import { useRef, useEffect } from 'react';
import styles from './AskedQuestions_style.module.scss';

const FaqItem = ({ item, openId, setOpenId }) => {
    const contentRef = useRef(null);

    const toggle = () => {
        setOpenId(openId === item.id ? null : item.id);
    };

    useEffect(() => {
        const el = contentRef.current;
        if (!el) return;

        el.style.height = openId === item.id ? `${el.scrollHeight}px` : '0px';
    }, [openId, item.id]);

    return (
        <div className={styles.faqItem}>
            <div className={styles.faqHeader} onClick={toggle}>
                <p>{item.title}</p>
                <span>{openId === item.id ? '−' : '+'}</span>
            </div>

            <div ref={contentRef} className={styles.faqContent}>
                <p>{item.text}</p>
            </div>
        </div>
    );
};

export default FaqItem;
