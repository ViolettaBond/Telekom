import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import TariffPhone from './tariffPhone/tariffPhone';
import PhoneAnimation from './phoneAnimation/phoneAnimation';
import FAQ from '../SharedComponent/AskedQuestions/AskedQuestions';
import Advantages from './phoneAdvantages/phoneAdvantages';
import AddServ from './addServPhone/addServ';
import styles from './Phone_style.module.scss';

export const Phone = () => {
    const { t } = useTranslation();
    const [type, setType] = useState('isdn');

    const handleTypeChange = (newType) => {
        setType(newType);
    };

    return (
        <div className={styles.phoneMain}>
            <PhoneAnimation />
            <div className={styles.phone}>
                <div className={styles.phoneSwitch}>
                    <div className={styles.switcher}>
                        <button
                            className={`${styles.leftButton} ${type === 'isdn' ? styles.active : ''}`}
                            onClick={() => handleTypeChange('isdn')}
                            aria-pressed={type === 'isdn'}>
                            <p>{t('phone.isdnTitle.line1', 'ISDN-телефония')}</p>
                            <p>{t('phone.isdnTitle.line2', 'Цифровая телефония')}</p>
                        </button>
                        <button
                            className={`${styles.rightButton} ${type === 'ngn' ? styles.active : ''}`}
                            onClick={() => handleTypeChange('ngn')}
                            aria-pressed={type === 'ngn'}>
                            <p>{t('phone.ngnTitle.line1', 'NGN-телефония')}</p>
                            <p>{t('phone.ngnTitle.line2', 'Мультисервисные сети связи')}</p>
                        </button>
                    </div>
                    <h2>
                        {t(
                            'phone.description',
                            'Компания "Sharq Telekom" предоставляет своим клиентам полный комплекс телекоммуникационных услуг, в первую очередь — возможности получения и использования неограниченного количества абонентских номеров (в том числе от АТС-113), с применением как выделенных линий, так и существующих телефонных коммуникаций абонента, либо прочих каналов передачи данных.',
                        )}
                    </h2>
                </div>
                <div>
                    <Advantages />
                </div>
                <TariffPhone type={type} />
            </div>
            <AddServ />
            <FAQ />
        </div>
    );
};

export default Phone;
