import { useState } from 'react';
import Navigation from '../Navigation/Navigation';
import { Photos } from '../../../Photo';
import styles from './Slider_style.module.scss';
import { useTranslation } from 'react-i18next';

function Slider() {
    const { t, i18n } = useTranslation();

    const slidesData = t('slider.slides', { returnObjects: true });

    const [activeSlideId, setActiveSlideId] = useState(1);
    const [activeNavId, setActiveNavId] = useState(1);

    const activeSlide = slidesData.find((slide) => slide.id === activeSlideId);

    if (!activeSlide) {
        return <div>Loading slider...</div>;
    }

    const processedNavigationItems = activeSlide.navigationItems.map((item) => ({
        ...item,
        icon: Photos[item.icon],
        iconActive: Photos[item.icon + 'Active'],
    }));

    const nextSlide = () => {
        const newId = activeSlideId === slidesData.length ? 1 : activeSlideId + 1;
        setActiveSlideId(newId);
        setActiveNavId(1);
    };

    const prevSlide = () => {
        const newId = activeSlideId === 1 ? slidesData.length : activeSlideId - 1;
        setActiveSlideId(newId);
        setActiveNavId(1);
    };

    const renderTitle = () => {
        const words = activeSlide.title.split(' ');

        return words.map((word, index) => {
            const isFirst = index === 0;
            const isLast = index === words.length - 1;

            const shouldHighlight =
                (activeSlide.highlight === 'first' && isFirst) ||
                (activeSlide.highlight === 'last' && isLast);

            return (
                <span key={index} className={shouldHighlight ? styles.orange : undefined}>
                    {word}{' '}
                </span>
            );
        });
    };

    const getSlideImage = (id) => {
        switch (id) {
            case 1:
                return Photos.apelsin;
            case 2:
                return Photos.cybersecurity;
            case 3:
                return Photos.tariff;
            default:
                return null;
        }
    };

    return (
        <div className={styles.sliderContainer}>
            <div className={styles.navigationSection}>
                <div className={styles.navigationWrapper}>
                    <Navigation
                        items={processedNavigationItems}
                        activeId={activeNavId}
                        onChange={setActiveNavId}
                    />
                </div>
            </div>

            <div className={styles.sliderContent}>
                <div className={styles.leftPanel}>
                    <div className={styles.textContent}>
                        <h2
                            className={`${styles.slideTitle} ${
                                styles[`width${activeSlide.titleWidth ?? 30}`]
                            }`}>
                            {renderTitle()}
                        </h2>
                        <div className={styles.descriptionBox}>
                            <p className={styles.slideDescription}>{activeSlide.description}</p>
                            <p className={styles.descriptionBonus}>
                                {activeSlide.descriptionBonus}
                            </p>
                        </div>
                        <div className={styles.buttonBox}>
                            <button> {activeSlide.button}</button>
                        </div>
                    </div>

                    <div className={styles.arrowsContainer}>
                        <span
                            className={`${styles.navArrow} ${styles.prevArrow}`}
                            onClick={prevSlide}>
                            <img src={Photos.arrowLeft} alt="Previous" />
                        </span>
                        <div className={styles.dots}>
                            <p>{activeSlide.data}</p>
                        </div>
                        <span
                            className={`${styles.navArrow} ${styles.nextArrow}`}
                            onClick={nextSlide}>
                            <img src={Photos.arrowRight} alt="Next" />
                        </span>
                    </div>
                </div>

                <div className={styles.rightPanel}>
                    <div className={styles.imageWrapper}>
                        <img
                            src={getSlideImage(activeSlide.id)}
                            alt={activeSlide.title}
                            className={styles.mainImage}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Slider;
