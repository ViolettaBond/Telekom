import styles from './Internet_style.module.scss';
import { Photos } from '../../Photo';
import InternetAnimation from './InternetAnimation/InternetAnimation';
import InternetTariff from './InternetTariff/InternetTariff';
import TariffUniversal from './tariffUniversal/tariffUniversal';
import TariffPlan from '../Internet/tariffPlan/tarPlan';
import AskedQuestions from '../SharedComponent/AskedQuestions/AskedQuestions';

function Internet() {
    return (
        <div className={styles.internetMain}>
            <div className={styles.internetListMain}>
                <InternetAnimation />
                <InternetTariff />
                <img className={styles.tariffBackground} src={Photos.tariffBackground} alt="" />
                <TariffUniversal />
                <TariffPlan />
                <AskedQuestions />
            </div>
        </div>
    );
}

export default Internet;
