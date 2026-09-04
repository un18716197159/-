// TAISKI.DES — 216
// This is the only file you need to touch to add your own works.
//
// image  — put a file in /public/images/ and reference it here as "/images/filename.jpg".
//          Leave it as null and the archive draws a procedural composition instead,
//          so the catalog never has empty slots while you're still shooting/editing.
// figure — true marks this work as one of the rare places the mark is allowed to surface.
//          Keep this on 3–4 works across the whole archive, never more. That scarcity
//          is the entire point — if you mark more than a handful, it stops working.
// seed   — any number. Controls the procedural composition when image is null.
//          Change it if you want a different generated result for that slot.

const works = [
  { id: "04",  title: "untitled",          image: null, figure: false, seed: 4041 },
  { id: "11",  title: "no record",         image: null, figure: true,  seed: 1123 },
  { id: "23",  title: "interior",          image: null, figure: false, seed: 2387 },
  { id: "37",  title: "without title",     image: null, figure: false, seed: 3712 },
  { id: "52",  title: "fragment",          image: null, figure: false, seed: 5299 },
  { id: "67",  title: "unlabeled",         image: null, figure: false, seed: 6754 },
  { id: "89",  title: "study",             image: null, figure: false, seed: 8901 },
  { id: "108", title: "no title given",    image: null, figure: true,  seed: 10842 },
  { id: "129", title: "record lost",       image: null, figure: false, seed: 12977 },
  { id: "144", title: "untitled",          image: null, figure: false, seed: 14403 },
  { id: "163", title: "interior study",    image: null, figure: false, seed: 16321 },
  { id: "177", title: "without record",    image: null, figure: true,  seed: 17755 },
  { id: "196", title: "fragment ii",       image: null, figure: false, seed: 19602 },
  { id: "216", title: "closing entry",     image: null, figure: false, seed: 21611 },
];

export default works;
