// TAISKI.DES — 216. The whole collection lives here.
//
// Add a look: put the picture in public/images/ (plus a small copy ending in -s
// for the archive and index), then add a line below in the order it should walk.
// post — the number of the post in the Telegram channel; the link is built from it.

export const CHANNEL = "https://t.me/beluuv";
export const SOUND = "https://soundcloud.com/taiski_des";

const LOOKS = [
  ["02657-0", 2657, "вход в дом мистерий"],
  ["02685-1", 2685, "untitled"],
  ["02401-2", 2401, "happy / sad"],
  ["02515-0", 2515, "aqua / corpus"],
  ["02467-0", 2467, "untitled"],
  ["02663-0", 2663, "negative end"],
  ["02663-1", 2663, "untitled"],
  ["02613-0", 2613, "tragic evening"],
  ["02626-0", 2626, "untitled"],
  ["02584-0", 2584, "justice damages health"],
  ["02631-0", 2631, "untitled"],
  ["02401-4", 2401, "un:real person"],
  ["02401-0", 2401, "find your wings"],
  ["02380-2", 2380, "un-real person"],
  ["02387-0", 2387, "untitled"],
  ["02319-0", 2319, "un:real person"],
  ["02560-0", 2560, "closer to heaven"],
  ["02518-1", 2518, "when the sun didn\u2019t rise"],
  ["02526-0", 2526, "book of knowledge"],
  ["02547-0", 2547, "untitled"],
  ["02448-0", 2448, "216"],
  ["02457-0", 2457, "executioners"],
  ["02354-1", 2354, "untitled"],
  ["02521-0", 2521, "type 216"],
  ["02459-1", 2459, "untitled"],
  ["02583-0", 2583, "untitled"],
  ["02565-0", 2565, "untitled"],
  ["02341-1", 2341, "angels watching / demons judge"],
  ["02324-1", 2324, "wasted"],
  ["02332-1", 2332, "dark thoughts and body"],
  ["02429-0", 2429, "are you dreaming"],
  ["02417-1", 2417, "the fate of destruction"],
  ["02623-0", 2623, "cross pendant"],
  ["02287-1", 2287, "untitled"],
  ["02313-1", 2313, "untitled"],
];

const base = import.meta.env.BASE_URL;
const pad = (n) => String(n).padStart(2, "0");

const works = LOOKS.map(([file, post, title], i) => ({
  id: pad(i + 1),
  look: `LOOK ${pad(i + 1)}`,
  title,
  post,
  image: `${base}images/${file}.jpg`,
  thumb: `${base}images/${file}-s.jpg`,
}));

export default works;
