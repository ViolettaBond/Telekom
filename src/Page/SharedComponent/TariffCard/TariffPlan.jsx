import styles from './tariffPlan_style.module.scss';
import { TariffCard } from '../TariffCard/TariffCard';

const TariffPlan = ({ plans = [], containerClassName = '' }) => {
    return (
        <div className={`${styles.tariffContainer} ${containerClassName}`}>
            {plans.map((plan) => (
                <TariffCard key={plan.id} plan={plan} />
            ))}
        </div>
    );
};

export default TariffPlan;
