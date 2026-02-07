import Slider from './Slider/Slider';
import ServicesBlock from './ServicesBlock/ServicesBlock';
import Tariff from './Tariff/Tariff';
import Navigation from './Navigation/Navigation';

function Home() {
    return (
        <div className={styles.homeContainer}>
            <section className={styles.navigationSection}>
                <Navigation />
            </section>

            <section className={styles.sliderSection}>
                <Slider />
            </section>

            <section className={styles.servicesSection}>
                <ServicesBlock />
            </section>

            <section className={styles.tariffSection}>
                <Tariff />
            </section>
        </div>
    );
}

export default Home;
