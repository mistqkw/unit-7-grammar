export const ITEMS = [
  {
    id: 'pv-g1', topic: 'passive', rule: 'pv-present', type: 'gap', d: 1,
    before: 'This shop ', after: ' at 9 a.m. every day.', hint: '(open) · начинается с is',
    answers: ['is opened'],
    explain: 'Present Simple passive: am / is / are + V3. shop → is, open → opened.'
  },
  {
    id: 'pv-g2', topic: 'passive', rule: 'pv-past', type: 'gap', d: 1,
    before: 'My bike ', after: ' yesterday.', hint: '(steal) · V3 = stolen',
    answers: ['was stolen'],
    explain: 'Past Simple passive: was / were + V3. steal → stolen.'
  },
  {
    id: 'pv-g3', topic: 'passive', rule: 'pv-perfect', type: 'gap', d: 2,
    before: 'A new shopping centre ', after: ' in our town recently.', hint: '(build) · has been…',
    answers: ['has been built'],
    explain: 'Present Perfect passive: has / have been + V3. build → built.'
  },
  {
    id: 'pv-g4', topic: 'passive', rule: 'pv-future', type: 'gap', d: 1,
    before: 'The parcel ', after: ' tomorrow.', hint: '(deliver) · will be…',
    answers: ['will be delivered'],
    explain: 'Future passive: will be + V3. deliver → delivered.'
  },
  {
    id: 'pv-g5', topic: 'passive', rule: 'pv-modal', type: 'gap', d: 2,
    before: 'The bill ', after: ' by card.', hint: '(can / pay) · can be…',
    answers: ['can be paid'],
    explain: 'Modal passive: can + be + V3. pay → paid.'
  },
  {
    id: 'pv-g6', topic: 'passive', rule: 'pv-past', type: 'gap', d: 2,
    before: 'The faulty item ', after: ' to the shop last week.', hint: '(return) · was…',
    answers: ['was returned'],
    explain: 'Past Simple passive: was + V3. return → returned.'
  },

  {
    id: 'pv-c1', topic: 'passive', rule: 'pv-present', type: 'choice', d: 1,
    prompt: 'These bags ___ in Italy.', options: ['are made', 'make', 'made'], answer: 0,
    hint: 'be в Present Simple + V3',
    explain: 'Present Simple passive: are + V3. Bags мн. ч. → are made.'
  },
  {
    id: 'pv-c2', topic: 'passive', rule: 'pv-past', type: 'choice', d: 1,
    prompt: 'My phone ___ last week.', options: ['was stolen', 'stole', 'is stolen'], answer: 0,
    hint: 'past marker + V3',
    explain: 'Past Simple passive: was + stolen. last week → прошлое.'
  },
  {
    id: 'pv-c3', topic: 'passive', rule: 'pv-future', type: 'choice', d: 2,
    prompt: 'The damaged item ___ tomorrow.', options: ['will be exchanged', 'will exchange', 'is exchange'], answer: 0,
    hint: 'will + be + V3',
    explain: 'Future passive: will be + V3. exchange → exchanged.'
  },
  {
    id: 'pv-c4', topic: 'passive', rule: 'pv-perfect', type: 'choice', d: 2,
    prompt: 'The parcel ___ yet.', options: ["hasn't been delivered", "hasn't delivered", "didn't deliver"], answer: 0,
    hint: 'have/has + been + V3',
    explain: 'Present Perfect passive: hasn’t been + V3. yet → Present Perfect.'
  },
  {
    id: 'pv-c5', topic: 'passive', rule: 'pv-modal', type: 'choice', d: 2,
    prompt: 'Payment ___ by card.', options: ['can be made', 'can make', 'can be make'], answer: 0,
    hint: 'can + be + V3',
    explain: 'Modal passive: can + be + made.'
  },
  {
    id: 'pv-c6', topic: 'passive', rule: 'pv-question', type: 'choice', d: 2,
    prompt: '___ the dress made of cotton?', options: ['Is', 'Does', 'Was'], answer: 0,
    hint: 'вопрос в Present Simple passive',
    explain: 'Вопрос в пассиве: форма be выходит вперёд. Present Simple → Is it made…?'
  },

  {
    id: 'pv-c7', topic: 'passive', rule: 'pv-question', type: 'choice', d: 2,
    prompt: '___ these shoes sold in this store?', options: ['Are', 'Do', 'Did'], answer: 0,
    hint: 'мн. ч. + Present Simple passive',
    explain: 'Вопрос в Present Simple passive: Are + подлежащее + V3. Do / Did в пассиве не нужны.'
  },
  {
    id: 'pv-c8', topic: 'passive', rule: 'pv-agent', type: 'choice', d: 2,
    prompt: 'The window ___ by the kids.', options: ['was broken', 'broke', 'was broke'], answer: 0,
    hint: 'be + V3 + by',
    explain: 'Past Simple passive с исполнителем: was + broken + by the kids.'
  },

  {
    id: 'pv-t1', topic: 'passive', rule: 'pv-present', type: 'transform', d: 1,
    prompt: 'They sell shoes here.', hint: 'Shoes are…',
    answers: ['shoes are sold here'],
    explain: 'They убираем. shoes → подлежащее, are (Present Simple) + sold (V3).'
  },
  {
    id: 'pv-t2', topic: 'passive', rule: 'pv-past', type: 'transform', d: 1,
    prompt: 'Someone stole my bike.', hint: 'My bike was…',
    answers: ['my bike was stolen'],
    explain: 'Past Simple passive: was + stolen. Someone не нужен — исполнитель неизвестен.'
  },
  {
    id: 'pv-t3', topic: 'passive', rule: 'pv-perfect', type: 'transform', d: 2,
    prompt: 'They have built a new store.', hint: 'A new store has…',
    answers: ['a new store has been built'],
    explain: 'Present Perfect passive: has been + built. They убираем.'
  },
  {
    id: 'pv-t4', topic: 'passive', rule: 'pv-future', type: 'transform', d: 1,
    prompt: 'They will deliver the parcel tomorrow.', hint: 'The parcel will…',
    answers: ['the parcel will be delivered tomorrow'],
    explain: 'Future passive: will be + delivered. tomorrow остаётся на месте.'
  },
  {
    id: 'pv-t5', topic: 'passive', rule: 'pv-modal', type: 'transform', d: 3,
    prompt: 'You can pay by card. (начни с: Payment…)', hint: 'Payment can be…',
    answers: ['payment can be made by card', 'the payment can be made by card'],
    explain: 'Modal passive: can be + made. pay → payment can be made.'
  },
  {
    id: 'pv-t6', topic: 'passive', rule: 'pv-agent', type: 'transform', d: 2,
    prompt: 'The shop assistant gave me a receipt.', hint: 'I was given…',
    answers: ['i was given a receipt', 'a receipt was given to me'],
    explain: 'Past Simple passive: was + given. Исполнитель не важен, by можно не добавлять.'
  },

  {
    id: 'pv-r1', topic: 'passive', rule: 'pv-past', type: 'translation', d: 1,
    prompt: 'Ten sklep został otwarty w zeszłym roku.', hint: 'This shop was…',
    answers: ['this shop was opened last year'],
    explain: 'Past Simple passive: was + opened. last year → прошлое.'
  },
  {
    id: 'pv-r2', topic: 'passive', rule: 'pv-present', type: 'translation', d: 1,
    prompt: 'Te buty są sprzedawane w każdym sklepie.', hint: 'These shoes are…',
    answers: ['these shoes are sold in every store', 'these shoes are sold in every shop'],
    explain: 'Present Simple passive: are + sold. store = shop.'
  },
  {
    id: 'pv-r3', topic: 'passive', rule: 'pv-future', type: 'translation', d: 1,
    prompt: 'Paczka zostanie dostarczona jutro.', hint: 'The parcel will…',
    answers: ['the parcel will be delivered tomorrow'],
    explain: 'Future passive: will be + delivered.'
  },
  {
    id: 'pv-r4', topic: 'passive', rule: 'pv-perfect', type: 'translation', d: 2,
    prompt: 'Zamówienie zostało już wysłane.', hint: 'The order has…',
    answers: ['the order has already been sent', 'the order has been sent already'],
    explain: 'Present Perfect passive: has been + sent. already — уже.'
  },
  {
    id: 'pv-r5', topic: 'passive', rule: 'pv-modal', type: 'translation', d: 3,
    prompt: 'Płatność może być dokonana kartą.', hint: 'Payment can…',
    answers: ['payment can be made by card', 'the payment can be made by card'],
    explain: 'Modal passive: can be + made. payment = płatność.'
  },
  {
    id: 'pv-r6', topic: 'passive', rule: 'pv-agent', type: 'translation', d: 2,
    prompt: 'Okno zostało zepsute przez pracownika.', hint: 'The window was…',
    answers: ['the window was broken by the employee', 'the window was broken by an employee'],
    explain: 'Past Simple passive + by + исполнитель: was broken by the employee.'
  },

  {
    id: 'pv-r7', topic: 'passive', rule: 'pv-question', type: 'translation', d: 2,
    prompt: 'Czy ten produkt jest produkowany w Polsce?', hint: 'Is this product…',
    answers: ['is this product made in poland', 'is this product produced in poland'],
    explain: 'Вопрос в Present Simple passive: Is + this product + made (V3) + in Poland?'
  },

  {
    id: 'q-g1', topic: 'quant', rule: 'q-much-many', type: 'gap', d: 1,
    before: "There isn't ", after: ' time before the sale ends.', hint: 'much / many · time неисчисляемое',
    answers: ['much'],
    explain: 'time неисчисляемое → much. many было бы с исчисляемыми.'
  },
  {
    id: 'q-g2', topic: 'quant', rule: 'q-much-many', type: 'gap', d: 1,
    before: 'How ', after: ' customers came to the shop today?', hint: 'much / many · customers исчисляемое',
    answers: ['many'],
    explain: 'customers — исчисляемое мн. ч. → many.'
  },
  {
    id: 'q-g3', topic: 'quant', rule: 'q-some-any', type: 'gap', d: 1,
    before: "I don't have ", after: ' money with me.', hint: 'some / any · отрицание',
    answers: ['any'],
    explain: 'В отрицании с don’t → any.'
  },
  {
    id: 'q-g4', topic: 'quant', rule: 'q-few-little', type: 'gap', d: 2,
    before: 'We have ', after: ' bags, so we can take more.', hint: 'a few / few · «несколько, достаточно»',
    answers: ['a few'],
    explain: 'a few = несколько, достаточно. Дальше сказано, что можно взять ещё.'
  },
  {
    id: 'q-g5', topic: 'quant', rule: 'q-few-little', type: 'gap', d: 2,
    before: 'Hurry up! There is very ', after: ' time left.', hint: 'a little / little · «почти нет»',
    answers: ['little'],
    explain: 'little = мало, почти нет (неисчисляемое time).'
  },
  {
    id: 'q-g6', topic: 'quant', rule: 'q-other', type: 'gap', d: 2,
    before: 'There are ', after: ' customers waiting — the queue is very long.', hint: 'a lot of / many · «много»',
    answers: ['a lot of', 'many', 'plenty of'],
    explain: 'Много + исчисляемые: a lot of / many / plenty of.'
  },

  {
    id: 'q-c1', topic: 'quant', rule: 'q-much-many', type: 'choice', d: 1,
    prompt: 'There are ___ shops open today.', options: ['many', 'much', 'a little'], answer: 0,
    hint: 'исчисляемое мн. ч.',
    explain: 'shops — исчисляемое мн. ч. → many.'
  },
  {
    id: 'q-c2', topic: 'quant', rule: 'q-much-many', type: 'choice', d: 1,
    prompt: 'How ___ money do you have?', options: ['much', 'many', 'few'], answer: 0,
    hint: 'неисчисляемое',
    explain: 'money неисчисляемое → how much.'
  },
  {
    id: 'q-c3', topic: 'quant', rule: 'q-some-any', type: 'choice', d: 1,
    prompt: 'I need ___ help with my order.', options: ['some', 'any', 'many'], answer: 0,
    hint: 'утверждение',
    explain: 'Утвердительное предложение → some.'
  },
  {
    id: 'q-c4', topic: 'quant', rule: 'q-some-any', type: 'choice', d: 1,
    prompt: "We don't have ___ information about the delivery.", options: ['any', 'some', 'no'], answer: 0,
    hint: 'отрицание',
    explain: 'После don’t → any. no не ставим после don’t — было бы двойное отрицание.'
  },
  {
    id: 'q-c5', topic: 'quant', rule: 'q-few-little', type: 'choice', d: 2,
    prompt: 'There are ___ people in the queue — only two.', options: ['few', 'a few', 'much'], answer: 0,
    hint: '«мало, почти нет»',
    explain: 'few = мало, почти нет. «Только два» даёт отрицательный смысл.'
  },
  {
    id: 'q-c6', topic: 'quant', rule: 'q-other', type: 'choice', d: 2,
    prompt: "I have ___ things to do — I'm very busy.", options: ['too many', 'too much', 'enough'], answer: 0,
    hint: 'things — исчисляемое мн. ч.',
    explain: 'things исчисляемое мн. ч. → too many.'
  },

  {
    id: 'q-t1', topic: 'quant', rule: 'q-some-any', type: 'transform', d: 1,
    prompt: 'There is no milk in the fridge. (перепиши с not any)', hint: "There isn't any…",
    answers: ["there isn't any milk in the fridge", 'there is not any milk in the fridge'],
    explain: 'no = not any. С any нужно отрицание: isn’t any milk.'
  },
  {
    id: 'q-t2', topic: 'quant', rule: 'q-few-little', type: 'transform', d: 2,
    prompt: 'There are few customers today. (перепиши с not many)', hint: "There aren't many…",
    answers: ["there aren't many customers today", 'there are not many customers today'],
    explain: 'few = not many. Смысл «мало, почти нет» сохраняется.'
  },
  {
    id: 'q-t3', topic: 'quant', rule: 'q-much-many', type: 'transform', d: 2,
    prompt: 'She has little money. (перепиши с not much)', hint: "She doesn't have…",
    answers: ["she doesn't have much money", 'she does not have much money'],
    explain: 'little = not much. money неисчисляемое → much.'
  },
  {
    id: 'q-t4', topic: 'quant', rule: 'q-other', type: 'transform', d: 2,
    prompt: 'There is a lot of noise in the shop. (перепиши с too much)', hint: 'There is too much…',
    answers: ['there is too much noise in the shop'],
    explain: 'noise неисчисляемое → too much.'
  },
  {
    id: 'q-t5', topic: 'quant', rule: 'q-some-any', type: 'transform', d: 1,
    prompt: "I don't have any time. (перепиши с no)", hint: 'I have no…',
    answers: ['i have no time'],
    explain: 'no = not any. После no глагол утвердительный: I have no time.'
  },
  {
    id: 'q-t6', topic: 'quant', rule: 'q-few-little', type: 'transform', d: 3,
    prompt: "There weren't many people at the sale. (перепиши с few)", hint: 'There were few…',
    answers: ['there were few people at the sale'],
    explain: 'few = not many, «почти нет». Глагол утвердительный: were few.'
  },

  {
    id: 'q-r1', topic: 'quant', rule: 'q-much-many', type: 'translation', d: 1,
    prompt: 'W tym sklepie jest dużo klientów.', hint: 'There are…',
    answers: [
      'there are a lot of customers in this shop',
      'there are many customers in this shop',
      'there are a lot of customers in this store',
      'there are many customers in this store'
    ],
    explain: 'Много + исчисляемые: a lot of / many. customers мн. ч. → are.'
  },
  {
    id: 'q-r2', topic: 'quant', rule: 'q-much-many', type: 'translation', d: 1,
    prompt: 'Nie mamy dużo czasu.', hint: "We don't have…",
    answers: ["we don't have much time", 'we do not have much time'],
    explain: 'time неисчисляемое → much; отрицание → don’t have.'
  },
  {
    id: 'q-r3', topic: 'quant', rule: 'q-much-many', type: 'translation', d: 1,
    prompt: 'Ile kosztuje ten płaszcz?', hint: 'How much…',
    answers: ['how much is this coat', 'how much does this coat cost'],
    explain: 'how much — вопрос о цене (неисчисляемое money).'
  },
  {
    id: 'q-r4', topic: 'quant', rule: 'q-some-any', type: 'translation', d: 1,
    prompt: 'Czy jest jakiś rabat?', hint: 'Is there any…',
    answers: ['is there any discount', 'is there a discount'],
    explain: 'Вопрос → any (или a). discount = rabat.'
  },
  {
    id: 'q-r5', topic: 'quant', rule: 'q-few-little', type: 'translation', d: 2,
    prompt: 'Mam kilka toreb.', hint: 'I have a few…',
    answers: ['i have a few bags'],
    explain: 'a few = несколько, достаточно. bags исчисляемое мн. ч.'
  },
  {
    id: 'q-r6', topic: 'quant', rule: 'q-other', type: 'translation', d: 3,
    prompt: 'Mam zbyt wiele rzeczy do zrobienia.', hint: 'I have too many…',
    answers: ['i have too many things to do'],
    explain: 'things исчисляемое → too many.'
  },

  {
    id: 'i-g1', topic: 'pron', rule: 'i-some', type: 'gap', d: 1,
    before: '', after: ' is waiting for you at the checkout.', hint: 'some- · утверждение',
    answers: ['somebody', 'someone'],
    explain: 'Утверждение → somebody / someone. Глагол is в 3-м лице ед. ч.'
  },
  {
    id: 'i-g2', topic: 'pron', rule: 'i-any', type: 'gap', d: 1,
    before: 'Is there ', after: ' in the changing room?', hint: 'any- · вопрос',
    answers: ['anybody', 'anyone'],
    explain: 'Вопрос → anybody / anyone.'
  },
  {
    id: 'i-g3', topic: 'pron', rule: 'i-any', type: 'gap', d: 1,
    before: "I can't find my receipt ", after: '.', hint: 'any- · отрицание, место',
    answers: ['anywhere'],
    explain: 'Отрицание с can’t → anywhere (где-либо).'
  },
  {
    id: 'i-g4', topic: 'pron', rule: 'i-form', type: 'gap', d: 2,
    before: 'I found ', after: ' bag in the changing room.', hint: 'somebody’s · чья-то',
    answers: ["somebody's", "someone's"],
    explain: 'Притяжательное: somebody’s bag — чья-то сумка. Апостроф и s после местоимения.'
  },
  {
    id: 'i-g5', topic: 'pron', rule: 'i-no', type: 'gap', d: 1,
    before: '', after: " knows about the discount — it's a secret.", hint: 'no- · отрицательный смысл',
    answers: ['nobody', 'no one'],
    explain: 'Отрицательный смысл при утвердительном knows → nobody / no one.'
  },
  {
    id: 'i-g6', topic: 'pron', rule: 'i-every', type: 'gap', d: 2,
    before: 'We looked for the parcel ', after: ", but it wasn't there.", hint: 'every- · все места',
    answers: ['everywhere'],
    explain: 'everywhere = везде. Мы искали везде.'
  },

  {
    id: 'i-c1', topic: 'pron', rule: 'i-some', type: 'choice', d: 1,
    prompt: '___ is waiting for you outside.', options: ['Somebody', 'Anybody', 'Nobody'], answer: 0,
    hint: 'утверждение',
    explain: 'Утверждение → Somebody.'
  },
  {
    id: 'i-c2', topic: 'pron', rule: 'i-any', type: 'choice', d: 1,
    prompt: 'Is ___ at home?', options: ['anybody', 'somebody', 'nobody'], answer: 0,
    hint: 'вопрос',
    explain: 'Вопрос → anybody.'
  },
  {
    id: 'i-c3', topic: 'pron', rule: 'i-no', type: 'choice', d: 1,
    prompt: "There's ___ in the box — it's empty.", options: ['nothing', 'something', 'anything'], answer: 0,
    hint: 'коробка пустая',
    explain: 'Коробка пустая → nothing. Глагол утвердительный.'
  },
  {
    id: 'i-c4', topic: 'pron', rule: 'i-form', type: 'choice', d: 2,
    prompt: 'Is there ___ else you need?', options: ['anything', 'something', 'nothing'], answer: 0,
    hint: 'вопрос + else',
    explain: 'Вопрос + else → anything else.'
  },
  {
    id: 'i-c5', topic: 'pron', rule: 'i-every', type: 'choice', d: 2,
    prompt: '___ in the team speaks Polish.', options: ['Everybody', 'Anybody', 'Nobody'], answer: 0,
    hint: '«все» + глагол 3-го лица',
    explain: 'every- = все; глагол speaks в 3-м лице ед. ч.'
  },
  {
    id: 'i-c6', topic: 'pron', rule: 'i-every', type: 'choice', d: 2,
    prompt: '___ is sold out — the shelves are empty.', options: ['Everything', 'Something', 'Anything'], answer: 0,
    hint: 'все товары',
    explain: 'Все товары → Everything; глагол is.'
  },

  {
    id: 'i-t1', topic: 'pron', rule: 'i-no', type: 'transform', d: 2,
    prompt: 'Somebody called the manager. (отрицание, начни с: Nobody)', hint: 'Nobody called…',
    answers: ['nobody called the manager'],
    explain: 'somebody → nobody, глагол остаётся утвердительным: nobody called.'
  },
  {
    id: 'i-t2', topic: 'pron', rule: 'i-no', type: 'transform', d: 1,
    prompt: 'I have something to exchange. (отрицание, nothing)', hint: 'I have nothing…',
    answers: ['i have nothing to exchange', "i don't have anything to exchange"],
    explain: 'nothing = not anything. Оба варианта верны.'
  },
  {
    id: 'i-t3', topic: 'pron', rule: 'i-no', type: 'transform', d: 2,
    prompt: 'There is nowhere to try on the clothes. (перепиши с not anywhere)', hint: "There isn't anywhere…",
    answers: ["there isn't anywhere to try on the clothes", 'there is not anywhere to try on the clothes'],
    explain: 'nowhere = not anywhere. try on — примерять.'
  },
  {
    id: 'i-t4', topic: 'pron', rule: 'i-no', type: 'transform', d: 3,
    prompt: 'There is nothing special in the sale. (перепиши с not anything)', hint: "There isn't anything…",
    answers: ["there isn't anything special in the sale", 'there is not anything special in the sale'],
    explain: 'nothing = not anything. Прилагательное special остаётся после местоимения.'
  },
  {
    id: 'i-t5', topic: 'pron', rule: 'i-every', type: 'transform', d: 2,
    prompt: 'Everybody knows this brand. (отрицание, начни с: Nobody)', hint: 'Nobody knows…',
    answers: ['nobody knows this brand'],
    explain: 'everybody → nobody, глагол утвердительный knows.'
  },
  {
    id: 'i-t6', topic: 'pron', rule: 'i-some', type: 'transform', d: 3,
    prompt: 'We need something else. (отрицание)', hint: "We don't need…",
    answers: ["we don't need anything else", 'we do not need anything else', 'we need nothing else'],
    explain: 'В отрицании some- → any-: don’t need anything else. Или nothing else.'
  },

  {
    id: 'i-r1', topic: 'pron', rule: 'i-some', type: 'translation', d: 1,
    prompt: 'Ktoś czeka przy kasie.', hint: 'Somebody is…',
    answers: ['somebody is waiting at the checkout', 'someone is waiting at the checkout'],
    explain: 'Утверждение → somebody; глагол is.'
  },
  {
    id: 'i-r2', topic: 'pron', rule: 'i-any', type: 'translation', d: 1,
    prompt: 'Czy jest coś w promocji?', hint: 'Is there anything…',
    answers: ['is there anything on sale', 'is there something on sale'],
    explain: 'Вопрос → anything (something тоже допустимо в предложении-вопросе).'
  },
  {
    id: 'i-r3', topic: 'pron', rule: 'i-no', type: 'translation', d: 2,
    prompt: 'Nikogo nie ma w sklepie.', hint: 'There is nobody…',
    answers: [
      'there is nobody in the shop',
      'there is no one in the shop',
      "there isn't anybody in the shop",
      'there is not anybody in the shop',
      'there is nobody in the store',
      "there isn't anyone in the shop"
    ],
    explain: 'Один отрицательный смысл: nobody + утвердительный глагол или not anybody.'
  },
  {
    id: 'i-r4', topic: 'pron', rule: 'i-every', type: 'translation', d: 1,
    prompt: 'Wszyscy są dziś zajęci.', hint: 'Everybody is…',
    answers: ['everybody is busy today', 'everyone is busy today'],
    explain: 'every- = все; глагол в 3-м лице ед. ч. is.'
  },
  {
    id: 'i-r5', topic: 'pron', rule: 'i-form', type: 'translation', d: 2,
    prompt: 'Nic specjalnego.', hint: 'Nothing…',
    answers: ['nothing special'],
    explain: 'Прилагательное идёт после местоимения: nothing special.'
  },
  {
    id: 'i-r6', topic: 'pron', rule: 'i-form', type: 'translation', d: 2,
    prompt: 'Chcesz coś jeszcze?', hint: 'Would you like…',
    answers: [
      'would you like something else',
      'would you like anything else',
      'do you want something else',
      'do you want anything else'
    ],
    explain: 'else ставится сразу после местоимения. В вопросе можно anything или something.'
  }
];

export const ITEMS_BY_TOPIC = ITEMS.reduce((acc, item) => {
  (acc[item.topic] ||= []).push(item);
  return acc;
}, {});

export const ITEMS_BY_RULE = ITEMS.reduce((acc, item) => {
  (acc[item.rule] ||= []).push(item);
  return acc;
}, {});
