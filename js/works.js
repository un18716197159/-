// 216. Всё содержимое сайта: главы, работы, ссылки.
// Добавить работу: положи картинку в images/ (и уменьшенную копию с -s в конце)
// и допиши строку в нужную главу. post — номер поста в канале, из него строится ссылка.
export const CHANNEL = 'https://t.me/beluuv';
export const SOUND = 'https://soundcloud.com/taiski_des';

export const ROLLS = [
  { n: 'I', name: 'entrance', frames: [
    { img: '02657-0', post: 2657, title: 'вход в дом мистерий' },
    { img: '02685-1', post: 2685, title: 'untitled' },
    { img: '02401-2', post: 2401, title: 'happy / sad' },
    { img: '02515-0', post: 2515, title: 'aqua / corpus' },
    { img: '02467-0', post: 2467, title: 'untitled' }
  ] },
  { n: 'II', name: 'negative', frames: [
    { img: '02663-0', post: 2663, title: 'negative end' },
    { img: '02663-1', post: 2663, title: 'untitled' },
    { img: '02613-0', post: 2613, title: 'tragic evening' },
    { img: '02626-0', post: 2626, title: 'untitled' },
    { img: '02584-0', post: 2584, title: 'justice damages health' },
    { img: '02631-0', post: 2631, title: 'untitled' }
  ] },
  { n: 'III', name: 'un:real person', frames: [
    { img: '02401-4', post: 2401, title: 'un:real person' },
    { img: '02401-0', post: 2401, title: 'find your wings' },
    { img: '02380-2', post: 2380, title: 'un-real person' },
    { img: '02387-0', post: 2387, title: 'untitled' },
    { img: '02319-0', post: 2319, title: 'un:real person' },
    { img: '02560-0', post: 2560, title: 'closer to heaven' },
    { img: '02518-1', post: 2518, title: 'when the sun didn\u2019t rise' }
  ] },
  { n: 'IV', name: 'red noise', frames: [
    { img: '02526-0', post: 2526, title: 'book of knowledge' },
    { img: '02547-0', post: 2547, title: 'untitled' },
    { img: '02448-0', post: 2448, title: '216' },
    { img: '02457-0', post: 2457, title: 'executioners' },
    { img: '02354-1', post: 2354, title: 'untitled' },
    { img: '02521-0', post: 2521, title: 'type 216' },
    { img: '02459-1', post: 2459, title: 'untitled' },
    { img: '02583-0', post: 2583, title: 'untitled' },
    { img: '02565-0', post: 2565, title: 'untitled' }
  ] },
  { n: 'V', name: 'closing', frames: [
    { img: '02341-1', post: 2341, title: 'angels watching / demons judge' },
    { img: '02324-1', post: 2324, title: 'wasted' },
    { img: '02332-1', post: 2332, title: 'dark thoughts and body' },
    { img: '02429-0', post: 2429, title: 'are you dreaming' },
    { img: '02417-1', post: 2417, title: 'the fate of destruction' },
    { img: '02623-0', post: 2623, title: 'cross pendant' },
    { img: '02287-1', post: 2287, title: 'untitled' }
  ] }
];

export const END = { img: '02689-0', post: 2689, title: 'END.' };
