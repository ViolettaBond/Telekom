export const getIsdnPlan = (t) => {
    return {
        isdn: [
            {
                id: 1,
                title: t('isdnPlan.first.title', 'First'),
                subTitle: t('isdnPlan.first.subTitle', 'Тарифный план для ISDN-телефонии'),
                services: [
                    {
                        id: 1,
                        title: t(
                            'isdnPlan.first.services.0.title',
                            'Предоставление доступа к сети общего пользования с выделением тракта',
                        ),
                        price: t('isdnPlan.first.services.0.price', '970 000 сумов'),
                        note: t(
                            'isdnPlan.first.services.0.note',
                            'Тарифы не включают финансирование работ по умощнению межстанционных линий связи, а также стоимость работ по организации соединительных линий (цифровых трактов) между коммутационным оборудованием владельцев ведомственных АТС и АТС местной телефонной сети.',
                        ),
                    },
                    {
                        id: 2,
                        title: t(
                            'isdnPlan.first.services.1.title',
                            'Ежемесячная арендная плата за цифровой тракт PRI ISDN (полный или неполный)',
                        ),
                        price: t('isdnPlan.first.services.1.price', '97 000 сумов'),
                        badge: t('isdnPlan.first.services.1.badge', '2 номера бесплатно'),
                    },
                    {
                        id: 3,
                        title: t('isdnPlan.first.services.2.title', 'Внутригородские звонки'),
                        price: t('isdnPlan.first.services.2.price', 'Бесплатно'),
                        isFree: true,
                    },
                    {
                        id: 4,
                        title: t(
                            'isdnPlan.first.services.3.title',
                            'Плата за выделение дополнительных номеров',
                        ),
                        price: t('isdnPlan.first.services.3.price', '210 518 сумов'),
                    },
                    {
                        id: 5,
                        title: t(
                            'isdnPlan.first.services.4.title',
                            'Абонентская плата за каждый дополнительно выделенный номер в месяц',
                        ),
                        price: t('isdnPlan.first.services.4.price', '2105 сумов'),
                    },
                    {
                        id: 6,
                        title: t(
                            'isdnPlan.first.services.5.title',
                            'Стоимость 1 минуты исходящего звонка в регионы Республики Узбекистан',
                        ),
                        price: t('isdnPlan.first.services.5.price', '99 сумов'),
                    },
                ],
                cta: t('isdnPlan.common.cta', 'Офферта'),
            },
        ],
    };
};

export const isdnPlan = getIsdnPlan(() => '');
