export const TOPICS = [
  {
    id: 'passive',
    num: '01',
    title: 'Passive voice',
    pl: 'Strona bierna',
    desc: 'be + V3, а время задаёт форма be. Учимся превращать актив в пассив.',
    mainScheme: 'be + V3 · время задаёт форма be'
  },
  {
    id: 'quant',
    num: '02',
    title: 'Quantifiers',
    pl: 'Wyrażenia ilościowe',
    desc: 'some / any / no, much / many, a few / few, a little / little.',
    mainScheme: 'some/any/no · much/many · (a) few / (a) little'
  },
  {
    id: 'pron',
    num: '03',
    title: 'Indefinite pronouns',
    pl: 'Zaimki nieokreślone',
    desc: 'somebody, anything, nowhere, everybody — и порядок слов рядом с ними.',
    mainScheme: 'some- / any- / no- / every- + body / thing / where'
  }
];

export const RULES = {
  'pv-present': {
    topic: 'passive',
    name: 'Present Simple passive',
    formula: 'am / is / are + V3',
    mini: 'Present Simple: am / is / are + V3. Пример: Shoes are sold here.',
    example: 'Shoes are sold here.'
  },
  'pv-past': {
    topic: 'passive',
    name: 'Past Simple passive',
    formula: 'was / were + V3',
    mini: 'Past Simple: was / were + V3. Пример: My bike was stolen.',
    example: 'My bike was stolen.'
  },
  'pv-perfect': {
    topic: 'passive',
    name: 'Present Perfect passive',
    formula: 'has / have been + V3',
    mini: 'Present Perfect: has / have been + V3. Пример: A new store has been built.',
    example: 'A new store has been built.'
  },
  'pv-future': {
    topic: 'passive',
    name: 'Future passive',
    formula: 'will be + V3',
    mini: 'Future: will be + V3. Пример: The parcel will be delivered.',
    example: 'The parcel will be delivered.'
  },
  'pv-modal': {
    topic: 'passive',
    name: 'Modal passive',
    formula: 'can / must + be + V3',
    mini: 'Модальный глагол + be + V3. Пример: Payment can be made by card.',
    example: 'Payment can be made by card.'
  },
  'pv-agent': {
    topic: 'passive',
    name: 'Агент через by',
    formula: '… + by + исполнитель',
    mini: 'Исполнитель важен → by + кто. Пример: The book was written by Tolkien.',
    example: 'The book was written by Tolkien.'
  },
  'pv-question': {
    topic: 'passive',
    name: 'Вопрос в пассиве',
    formula: 'Is / Was + подлежащее + V3?',
    mini: 'Вопрос: форма be выходит вперёд. Is it made…? Was it sold…?',
    example: 'Was it sold yesterday?'
  },
  'q-some-any': {
    topic: 'quant',
    name: 'some / any / no',
    formula: 'some + ?, any − ?, no = not any',
    mini: 'some — утверждение; any — вопрос и отрицание; no = not any.',
    example: 'I don’t have any money. There are no tickets.'
  },
  'q-much-many': {
    topic: 'quant',
    name: 'much / many / a lot of',
    formula: 'many + исчисл. · much + неисчисл.',
    mini: 'many + исчисляемые, much + неисчисляемые, a lot of — везде.',
    example: 'How many customers came? There isn’t much time.'
  },
  'q-few-little': {
    topic: 'quant',
    name: 'a few / few · a little / little',
    formula: 'a few / a little = немного · few / little = почти нет',
    mini: 'С a — «немного, достаточно»; без a — «мало, почти нет».',
    example: 'a few bags / few bags · a little milk / little milk'
  },
  'q-other': {
    topic: 'quant',
    name: 'a bit of · plenty of · enough · too much / too many',
    formula: 'a bit of + неисчисл. · too many + исчисл.',
    mini: 'a bit of + неисчисляемое, plenty of = много, enough = достаточно, too much / too many = слишком много.',
    example: 'I have too many things to do. There’s a bit of milk.'
  },
  'i-some': {
    topic: 'pron',
    name: 'somebody / something / somewhere',
    formula: 'some- → утверждения',
    mini: 'some- — утверждения: somebody, something, somewhere.',
    example: 'Somebody is waiting at the checkout.'
  },
  'i-any': {
    topic: 'pron',
    name: 'anybody / anything / anywhere',
    formula: 'any- → вопросы и отрицания',
    mini: 'any- — вопросы и отрицания: anybody, anything, anywhere.',
    example: 'Is anybody here? I can’t find it anywhere.'
  },
  'i-no': {
    topic: 'pron',
    name: 'nobody / nothing / nowhere',
    formula: 'no- + утвердительный глагол',
    mini: 'no- — отрицательный смысл с утвердительным глаголом. Двойного отрицания нет.',
    example: 'Nobody knows. There is nothing in the box.'
  },
  'i-every': {
    topic: 'pron',
    name: 'everybody / everything / everywhere',
    formula: 'every- → все',
    mini: 'every- — все: everybody, everything, everywhere. Глагол в 3-м лице ед. ч.',
    example: 'Everybody is here. Everything is sold out.'
  },
  'i-form': {
    topic: 'pron',
    name: 'Порядок слов и формы',
    formula: 'something nice · anybody else · somebody’s bag',
    mini: 'Прилагательное после местоимения, else сразу после, притяжательное — somebody’s.',
    example: 'something nice · anybody else · somebody’s bag'
  }
};

export const THEORY = {
  passive: [
    {
      rule: 'pv-present',
      title: 'Пассив — это про действие над предметом',
      text: 'В активном предложении в центре тот, кто действует. В пассиве — тот, с кем что-то происходит.',
      examples: [
        { en: 'They sell shoes here.', note: 'актив: важно, что делают they' },
        { en: 'Shoes are sold here.', note: 'пассив: важно, что происходит с shoes' }
      ]
    },
    {
      rule: 'pv-past',
      title: 'Формула одна: be + V3',
      text: 'Смысловой глагол всегда стоит в третьей форме. Всю грамматику берёт на себя be.',
      examples: [{ en: 'The window was broken.', note: 'was + V3 (broken)' }]
    },
    {
      rule: 'pv-present',
      title: 'Время показывает be',
      text: 'Смысловой глагол не меняется — меняется только форма be.',
      examples: [
        { en: 'The order is sent.', note: 'Present Simple' },
        { en: 'The order was sent.', note: 'Past Simple' },
        { en: 'The order has been sent.', note: 'Present Perfect' },
        { en: 'The order will be sent.', note: 'Future' }
      ]
    },
    {
      rule: 'pv-present',
      title: 'Present Simple: am / is / are + V3',
      text: 'Факт или регулярное действие.',
      examples: [{ en: 'These bags are made in Italy.', note: 'bags мн.ч. → are + made' }]
    },
    {
      rule: 'pv-past',
      title: 'Past Simple: was / were + V3',
      text: 'Действие закончилось в прошлом.',
      examples: [{ en: 'My bike was stolen yesterday.', note: 'yesterday → was + stolen' }]
    },
    {
      rule: 'pv-perfect',
      title: 'Present Perfect: has / have been + V3',
      text: 'Результат важен сейчас.',
      examples: [{ en: 'A new store has been built.', note: 'has been + built' }]
    },
    {
      rule: 'pv-future',
      title: 'Future: will be + V3',
      text: 'Действие в будущем.',
      examples: [{ en: 'The parcel will be delivered tomorrow.', note: 'will be + delivered' }]
    },
    {
      rule: 'pv-modal',
      title: 'Модальные: can / must + be + V3',
      text: 'После модального глагола всегда be + V3.',
      examples: [{ en: 'Payment can be made by card.', note: 'can be + made' }]
    },
    {
      rule: 'pv-agent',
      title: 'Исполнитель — только если он важен',
      text: 'Если нужно сказать, кто это сделал, добавь by + исполнитель.',
      examples: [
        { en: 'The book was written by Tolkien.', note: 'исполнитель важен' },
        { en: 'My bike was stolen.', note: 'кто украл — неизвестно, by не нужен' }
      ]
    },
    {
      rule: 'pv-question',
      title: 'Ловушки',
      text: 'Пассив бывает только от переходных глаголов. В пассиве нет do / did. В вопросе be выходит вперёд.',
      examples: [
        { en: 'Is it made in Poland?', note: 'не Does it made?' },
        { en: 'Was it sold yesterday?', note: 'не Did it sold?' }
      ]
    }
  ],
  quant: [
    {
      rule: 'q-some-any',
      title: 'Квантификаторы отвечают «сколько»',
      text: 'Они уточняют количество: много, мало, немного, нисколько. Выбор зависит от типа существительного и типа предложения.',
      examples: [{ en: 'There isn’t much time.', note: 'time — неисчисляемое' }]
    },
    {
      rule: 'q-some-any',
      title: 'some — утверждение',
      text: 'В обычном утвердительном предложении.',
      examples: [{ en: 'I need some help with my order.', note: 'утверждение → some' }]
    },
    {
      rule: 'q-some-any',
      title: 'any — вопросы и отрицания',
      text: 'В вопросах и при not.',
      examples: [
        { en: 'Do you have any questions?', note: 'вопрос' },
        { en: 'I don’t have any money with me.', note: 'отрицание' }
      ]
    },
    {
      rule: 'q-some-any',
      title: 'no = not any',
      text: 'no уже содержит отрицание, поэтому глагол остаётся утвердительным.',
      examples: [
        { en: 'There are no tickets.', note: 'are, не aren’t' },
        { en: 'There aren’t any tickets.', note: 'то же значение через any' }
      ]
    },
    {
      rule: 'q-much-many',
      title: 'much / many',
      text: 'many — с исчисляемыми, much — с неисчисляемыми.',
      examples: [
        { en: 'How many customers came?', note: 'customers исчисляемое → many' },
        { en: 'There isn’t much time.', note: 'time неисчисляемое → much' }
      ]
    },
    {
      rule: 'q-much-many',
      title: 'a lot of — везде',
      text: 'Универсальный вариант «много» и для исчисляемых, и для неисчисляемых.',
      examples: [
        { en: 'There are a lot of shops in this street.', note: 'исчисляемое' },
        { en: 'We have a lot of work.', note: 'неисчисляемое' }
      ]
    },
    {
      rule: 'q-few-little',
      title: 'a few / few и a little / little',
      text: 'С артиклем a — «немного, достаточно». Без a — «мало, почти нет».',
      examples: [
        { en: 'We have a few bags.', note: 'несколько, хватает' },
        { en: 'We have few bags.', note: 'мало, почти нет' },
        { en: 'There’s a little milk.', note: 'немного' },
        { en: 'There’s little milk.', note: 'почти нет' }
      ]
    },
    {
      rule: 'q-other',
      title: 'Ещё несколько слов',
      text: 'a bit of + неисчисляемое, plenty of = много, enough = достаточно, too much / too many = слишком много.',
      examples: [
        { en: 'There’s a bit of milk in the fridge.', note: 'a bit of + неисчисляемое' },
        { en: 'I have too many things to do.', note: 'things исчисляемое → too many' },
        { en: 'We have enough time.', note: 'достаточно' }
      ]
    }
  ],
  pron: [
    {
      rule: 'i-some',
      title: 'Местоимение вместо точного названия',
      text: 'somebody — кто-то, something — что-то, somewhere — где-то.',
      examples: [{ en: 'Somebody is waiting at the checkout.', note: 'somebody = какой-то человек' }]
    },
    {
      rule: 'i-some',
      title: 'some- — утверждения',
      text: 'В утвердительном предложении.',
      examples: [
        { en: 'I have something to return.', note: 'something' },
        { en: 'She went somewhere to buy shoes.', note: 'somewhere' }
      ]
    },
    {
      rule: 'i-any',
      title: 'any- — вопросы и отрицания',
      text: 'В вопросах и при not.',
      examples: [
        { en: 'Is anybody here?', note: 'вопрос' },
        { en: 'I can’t find my receipt anywhere.', note: 'отрицание с can’t' }
      ]
    },
    {
      rule: 'i-no',
      title: 'no- — отрицательный смысл',
      text: 'Глагол при этом утвердительный: двойного отрицания не бывает.',
      examples: [
        { en: 'Nobody knows about the discount.', note: 'не doesn’t know' },
        { en: 'There is nothing in the box.', note: 'не isn’t nothing' }
      ]
    },
    {
      rule: 'i-every',
      title: 'every- — все',
      text: 'everybody, everything, everywhere.',
      examples: [
        { en: 'Everybody is here.', note: 'глагол в 3-м лице ед. ч.' },
        { en: 'Everything is sold out.', note: 'is' },
        { en: 'We looked everywhere.', note: 'everywhere = везде' }
      ]
    },
    {
      rule: 'i-form',
      title: 'Три правила порядка слов',
      text: 'Глагол в 3-м лице ед. ч. Прилагательное идёт после местоимения. else и притяжательное — сразу после.',
      examples: [
        { en: 'Everybody is here.', note: 'is, не are' },
        { en: 'something nice', note: 'не nice something' },
        { en: 'anybody else · somebody’s bag', note: 'else и ’s после местоимения' }
      ]
    }
  ]
};

export const BREAKDOWNS = {
  passive: {
    sourceLabel: 'Актив',
    targetLabel: 'Пассив',
    steps: [
      {
        source: [{ t: 'They', hl: true }, { t: ' sell shoes here.' }],
        target: [],
        note: 'They — исполнитель. В пассиве он не нужен, поэтому убираем его.'
      },
      {
        source: [{ t: 'They sell ' }, { t: 'shoes', hl: true }, { t: ' here.' }],
        target: [{ t: 'Shoes', hl: true }],
        note: 'shoes становится подлежащим — ставим его в начало предложения.'
      },
      {
        source: [{ t: 'They sell shoes here.' }],
        target: [{ t: 'Shoes ' }, { t: 'are sold', hl: true }, { t: ' here.' }],
        note: 'sell → are sold: be в Present Simple (are, потому что shoes мн. ч.) + V3 sold.'
      },
      {
        source: [{ t: 'They sell shoes here.' }],
        target: [{ t: 'Shoes are sold here.' }],
        note: 'Готово: They sell shoes here → Shoes are sold here. Исполнитель не важен — by не нужен.'
      }
    ]
  },
  quant: {
    sourceLabel: 'Предложение',
    targetLabel: 'Что подставляем',
    steps: [
      {
        source: [{ t: 'How ___ ' }, { t: 'customers', hl: true }, { t: ' came?' }],
        target: [],
        note: 'Смотрим на существительное: customers — исчисляемое, стоит во множественном числе.'
      },
      {
        source: [{ t: 'How ___ customers came?' }],
        target: [{ t: 'How ' }, { t: 'many', hl: true }, { t: ' customers…?' }],
        note: 'Вопрос о количестве исчисляемого → how many, а не how much.'
      },
      {
        source: [{ t: 'How many customers came?' }],
        target: [{ t: 'How many customers came?' }],
        note: 'Готово. С неисчисляемым было бы: How much money…? Сравни: much time, much money.'
      }
    ]
  },
  pron: {
    sourceLabel: 'Предложение',
    targetLabel: 'Собираем ответ',
    steps: [
      {
        source: [{ t: 'I heard ___ ' }, { t: 'nice', hl: true }, { t: ' about you.' }],
        target: [],
        note: 'Предложение утвердительное → берём some-. nice — прилагательное, оно идёт после местоимения.'
      },
      {
        source: [{ t: 'I heard ___ nice about you.' }],
        target: [{ t: 'some' }, { t: 'thing', hl: true }, { t: ' nice' }],
        note: 'some + thing = something. Прилагательное после: something nice.'
      },
      {
        source: [{ t: 'I heard ___ nice about you.' }],
        target: [{ t: 'I heard something nice about you.' }],
        note: 'Готово: I heard something nice about you.'
      },
      {
        source: [{ t: 'Did you hear ' }, { t: 'anything', hl: true }, { t: ' nice?' }],
        target: [{ t: 'I heard ' }, { t: 'nothing', hl: true }, { t: ' nice.' }],
        note: 'Вопрос → anything nice. Отрицание → nothing nice, глагол при этом утвердительный.'
      }
    ]
  }
};
