import { useTranslation } from 'react-i18next';
import TariffPlan from '../../SharedComponent/TariffCard/TariffPlan';
import styles from './tariffPhone.module.scss';
import { getIsdnPlan } from './ISDN/ISDN';
import { getNgnPlan } from './NGN/NGN';

const TariffPhone = ({ type = 'isdn' }) => {
    const { t } = useTranslation();

    const isdnPlanData = getIsdnPlan(t);
    const ngnPlanData = getNgnPlan(t);

    const convertISDNToTariffCardFormat = (isdnData) => {
        return isdnData.map((plan) => ({
            id: plan.id,
            title: plan.title || t('tariffPhone.isdnDefaultTitle', 'PRI ISDN'),
            subTitle: plan.subTitle,
            tariffHead: {
                name: t('tariffPhone.tariffHead.name', 'Виды услуг'),
                price: t('tariffPhone.tariffHead.price', 'Цена'),
            },
            tariffs: (plan.services || []).map((service, index) => ({
                id: service.id || index + 1,
                name: service.title,
                night: service.badge || '',
                price: service.price,
                isFree: service.isFree || false,
            })),
            note: plan.note || '',
            button: plan.cta,
        }));
    };

    const convertNGNToTariffCardFormat = (ngnData) => {
        return ngnData.map((plan) => ({
            id: plan.id,
            title: plan.title || '',
            subTitle: plan.subTitle || '',
            offerLink: plan.offerLink || '',
            tariffHead: {
                name: plan.tariffHead?.name || t('tariffPhone.tariffHead.name', 'Услуга'),
                price: plan.tariffHead?.price || t('tariffPhone.tariffHead.price', 'Цена'),
            },
            tariffs:
                plan.tariffs?.map((tariff, index) => ({
                    id: tariff.id || index + 1,
                    name: tariff.name || '',
                    day: tariff.period || '',
                    night: '',
                    price: tariff.price || '',
                })) || [],
            note: plan.note || '',
            button: plan.buttonText || t('tariffPhone.defaultButton', 'Подключиться'),
        }));
    };

    const allTariffPlans = {
        isdn: convertISDNToTariffCardFormat(isdnPlanData.isdn),
        ngn: convertNGNToTariffCardFormat(ngnPlanData.ngn),
    };

    return (
        <section className={styles.phoneSection}>
            <h2>{t('tariffPhone.title', 'Тарифы на услугу')}</h2>
            <div className={styles.phone}>
                {type === 'isdn' || type === 'ngn' ? (
                    <TariffPlan plans={allTariffPlans[type]} />
                ) : (
                    <div>{t('tariffPhone.selectType', 'Выберите тип телефонии')}</div>
                )}
            </div>
        </section>
    );
};

export default TariffPhone;
