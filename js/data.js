export const genres = {
    action: 'Экшен',
    strategy: 'Стратегии',
    puzzle: 'Головоломки',
    adventure: 'Приключения'
};

export const modeLabels = {
    single: 'Одиночная игра',
    coop: 'Кооператив'
};

export const games = [
    {
        id: 'hades',
        title: 'Hades',
        genre: 'action',
        year: 2020,
        developer: 'Supergiant Games',
        platform: 'ПК (Windows)',
        modes: ['single'],
        cover: 'assets/games/hades/cover.jpg',
        summary: 'Побег из подземного мира с оружием и дарами олимпийских богов.',
        description: [
            'Загрей, сын Аида, пытается выбраться из царства мёртвых. На пути ему встречаются противники, знакомые герои мифов и олимпийские боги, которые помогают своими дарами.',
            'Каждая попытка побега складывается по-разному: меняются доступные усиления и сочетания способностей. После поражения Загрей возвращается в дом Аида, где можно продолжить разговоры с персонажами и подготовиться к следующему выходу.'
        ],
        screenshots: ['assets/games/hades/screenshot-1.jpg', 'assets/games/hades/screenshot-2.jpg'],
        featured: true
    },
    {
        id: 'dead-cells',
        title: 'Dead Cells',
        genre: 'action',
        year: 2018,
        developer: 'Motion Twin',
        platform: 'ПК (Windows)',
        modes: ['single'],
        cover: 'assets/games/dead-cells/cover.jpg',
        summary: 'Динамичные бои и исследование меняющегося замка с видом сбоку.',
        description: [
            'Игрок исследует остров и его замок, сражаясь с противниками в связанных между собой областях. Найденное оружие и способности позволяют менять подход к бою: атаковать вблизи, держаться на расстоянии или использовать ловушки.',
            'После гибели прохождение начинается заново, но открытые возможности помогают в следующих попытках. Разветвлённые маршруты и разные наборы снаряжения дают повод пробовать новые пути.'
        ],
        screenshots: ['assets/games/dead-cells/screenshot-1.jpg', 'assets/games/dead-cells/screenshot-2.jpg']
    },
    {
        id: 'civilization-vi',
        title: 'Civilization VI',
        genre: 'strategy',
        year: 2016,
        developer: 'Firaxis Games',
        platform: 'ПК (Windows)',
        modes: ['single'],
        cover: 'assets/games/civilization-vi/cover.jpg',
        summary: 'Развитие цивилизации: города, исследования, дипломатия и борьба за влияние.',
        description: [
            'Пошаговая стратегия о развитии цивилизации от первых поселений до новых технологий. Игрок основывает города, исследует карту, налаживает отношения с соседями и выбирает направление развития государства.',
            'Городские районы занимают отдельные клетки карты, поэтому расположение построек приходится планировать заранее. К победе можно идти разными путями, в том числе через науку или культуру. Помимо одиночной игры, есть многопользовательские партии.'
        ],
        screenshots: ['assets/games/civilization-vi/screenshot-1.jpg', 'assets/games/civilization-vi/screenshot-2.jpg'],
        featured: true
    },
    {
        id: 'into-the-breach',
        title: 'Into the Breach',
        genre: 'strategy',
        year: 2018,
        developer: 'Subset Games',
        platform: 'ПК (Windows)',
        modes: ['single'],
        cover: 'assets/games/into-the-breach/cover.jpg',
        summary: 'Пошаговые сражения роботов, в которых важно предугадать последствия каждого хода.',
        description: [
            'Отряд боевых роботов защищает города от гигантских существ. Бои проходят на небольших картах, а намерения противников видны заранее. Это позволяет продумать, кого остановить, оттолкнуть или отвлечь от зданий.',
            'Потери среди городских построек ослабляют энергосеть, от которой зависит отряд. Между сражениями можно улучшать роботов и подбирать вооружение. Разные отряды предлагают свои способы решать тактические задачи.'
        ],
        screenshots: ['assets/games/into-the-breach/screenshot-1.jpg', 'assets/games/into-the-breach/screenshot-2.jpg']
    },
    {
        id: 'portal-2',
        title: 'Portal 2',
        genre: 'puzzle',
        year: 2011,
        developer: 'Valve',
        platform: 'ПК (Windows)',
        modes: ['single', 'coop'],
        cover: 'assets/games/portal-2/cover.jpg',
        summary: 'Испытания с порталами, физикой и отдельной кампанией для двух игроков.',
        description: [
            'В лаборатории Aperture Science предстоит проходить испытательные камеры с помощью устройства, создающего два связанных портала. Для решения задач нужно учитывать движение предметов, расположение поверхностей и работу механизмов.',
            'Одиночная история продолжает знакомство с лабораторией и её обитателями. В отдельном кооперативном режиме два игрока управляют роботами и решают задачи, рассчитанные на четыре портала и согласованные действия.'
        ],
        screenshots: ['assets/games/portal-2/screenshot-1.jpg', 'assets/games/portal-2/screenshot-2.jpg'],
        featured: true
    },
    {
        id: 'the-talos-principle',
        title: 'The Talos Principle',
        genre: 'puzzle',
        year: 2014,
        developer: 'Croteam',
        platform: 'ПК (Windows)',
        modes: ['single'],
        cover: 'assets/games/the-talos-principle/cover.jpg',
        summary: 'Пространственные задачи среди древних руин и вопросы о природе сознания.',
        description: [
            'Андроид оказывается в мире, где древние сооружения соседствуют с современными механизмами. Чтобы пройти испытания, нужно направлять лазерные лучи, перемещать предметы и находить способы обходить препятствия.',
            'Исследование окружения постепенно открывает сведения об этом мире. Записи и диалоги дополняют головоломки размышлениями о человеке, разуме и самостоятельном выборе.'
        ],
        screenshots: ['assets/games/the-talos-principle/screenshot-1.jpg', 'assets/games/the-talos-principle/screenshot-2.jpg']
    },
    {
        id: 'firewatch',
        title: 'Firewatch',
        genre: 'adventure',
        year: 2016,
        developer: 'Campo Santo',
        platform: 'ПК (Windows)',
        modes: ['single'],
        cover: 'assets/games/firewatch/cover.jpg',
        summary: 'Летняя работа лесного наблюдателя, разговоры по рации и загадочные события.',
        description: [
            'Генри устраивается наблюдателем за пожарами в лесах Вайоминга. Его связь с внешним миром — рация, по которой он общается с руководительницей Делайлой. Необычные происшествия заставляют его покидать вышку и исследовать окрестности.',
            'Основу игры составляют прогулки по лесу, поиск деталей и диалоги. Выбирая ответы по рации, игрок участвует в развитии отношений между героями и постепенно узнаёт больше о происходящем.'
        ],
        screenshots: ['assets/games/firewatch/screenshot-1.jpg', 'assets/games/firewatch/screenshot-2.jpg']
    },
    {
        id: 'stray',
        title: 'Stray',
        genre: 'adventure',
        year: 2022,
        developer: 'BlueTwelve Studio',
        platform: 'ПК (Windows)',
        modes: ['single'],
        cover: 'assets/games/stray/cover.jpg',
        summary: 'Путешествие кота по закрытому городу, населённому роботами.',
        description: [
            'Потерявшийся кот пытается найти дорогу домой из необычного города. Вместе с небольшим дроном B-12 он исследует улицы, знакомится с роботами и ищет проходы в недоступные на первый взгляд места.',
            'Кошачий взгляд на окружение определяет способы передвижения и взаимодействия с предметами. Исследование и небольшие задачи чередуются с участками, на которых нужно избегать опасности.'
        ],
        screenshots: ['assets/games/stray/screenshot-1.jpg', 'assets/games/stray/screenshot-2.jpg'],
        featured: true
    }
];
