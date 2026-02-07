export const getNgnPlan = (t) => {
    return {
        ngn: [
            {
                id: 1,
                title: t('ngnPlan.legal.title', 'Юридическим лицам'),
                subTitle: t('ngnPlan.legal.subTitle', 'Для корпоративных клиентов'),
                offerLink: t('ngnPlan.common.offerLink', 'Офферта'),
                tariffHead: {
                    name: t('ngnPlan.common.tariffHead.name', 'Вид услуг'),
                    price: t('ngnPlan.common.tariffHead.price', 'Цена'),
                },
                tariffs: [
                    {
                        id: 1,
                        name: t('ngnPlan.legal.tariffs.0.name', 'Подключение**'),
                        period: '',
                        price: t('ngnPlan.legal.tariffs.0.price', '97 000 сумов'),
                    },
                    {
                        id: 2,
                        name: t('ngnPlan.legal.tariffs.1.name', 'Абонентская плата'),
                        period: '',
                        price: t('ngnPlan.legal.tariffs.1.price', '55 000 сумов'),
                    },
                    {
                        id: 3,
                        name: t('ngnPlan.legal.tariffs.2.name', 'Резервирование'),
                        period: '',
                        price: t('ngnPlan.legal.tariffs.2.price', '20 000 сумов'),
                    },
                    {
                        id: 4,
                        name: t('ngnPlan.legal.tariffs.3.name', 'Повторное подключение'),
                        period: '',
                        price: t('ngnPlan.legal.tariffs.3.price', '97 000 сумов'),
                    },
                    {
                        id: 5,
                        name: t(
                            'ngnPlan.legal.tariffs.4.name',
                            'Вызов специалиста для установки и настройки оборудования',
                        ),
                        period: '',
                        price: t('ngnPlan.legal.tariffs.4.price', '50 000 сумов'),
                    },
                ],
                buttonText: t('ngnPlan.common.buttonText', 'Подключиться'),
            },
            {
                id: 2,
                title: t('ngnPlan.individual.title', 'Физическим лицам'),
                subTitle: t('ngnPlan.individual.subTitle', 'Для домашнего пользования'),
                offerLink: t('ngnPlan.common.offerLink', 'Офферта'),
                tariffHead: {
                    name: t('ngnPlan.common.tariffHead.name', 'Вид услуг'),
                    price: t('ngnPlan.common.tariffHead.price', 'Цена'),
                },
                tariffs: [
                    {
                        id: 1,
                        name: t('ngnPlan.individual.tariffs.0.name', 'Подключение**'),
                        period: t('ngnPlan.individual.tariffs.0.period', 'Единовременно'),
                        price: t('ngnPlan.individual.tariffs.0.price', '97 000 сумов'),
                    },
                    {
                        id: 2,
                        name: t('ngnPlan.individual.tariffs.1.name', 'Абонентская плата'),
                        period: t('ngnPlan.individual.tariffs.1.period', 'Ежемесячно'),
                        price: t('ngnPlan.individual.tariffs.1.price', '30 000 сумов'),
                    },
                    {
                        id: 3,
                        name: t('ngnPlan.individual.tariffs.2.name', 'Резервирование'),
                        period: t(
                            'ngnPlan.individual.tariffs.2.period',
                            'Ежемесячно, на срок до 6 мес.',
                        ),
                        price: t('ngnPlan.individual.tariffs.2.price', '10 000 сумов'),
                    },
                    {
                        id: 4,
                        name: t('ngnPlan.individual.tariffs.3.name', 'Повторное подключение'),
                        period: t('ngnPlan.individual.tariffs.3.period', 'Единовременно'),
                        price: t('ngnPlan.individual.tariffs.3.price', '97 000 сумов'),
                    },
                    {
                        id: 5,
                        name: t(
                            'ngnPlan.individual.tariffs.4.name',
                            'Вызов специалиста для установки и настройки оборудования',
                        ),
                        period: t('ngnPlan.individual.tariffs.4.period', 'Единовременно'),
                        price: t('ngnPlan.individual.tariffs.4.price', '50 000 сумов'),
                    },
                ],
                buttonText: t('ngnPlan.common.buttonText', 'Подключиться'),
            },
        ],
    };
};

export const tariffPlansByType = getNgnPlan(() => '');
