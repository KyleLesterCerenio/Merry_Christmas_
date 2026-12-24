/* ============================================================
   ⭐ EDIT EVERYTHING HERE ⭐
   This is the only file you need to change.
   Change the text between the "quotes". Keep the quotes and commas.
   To see changes: save this file, then refresh the page in your browser.
   ============================================================ */

const CONFIG = {

  /* --- who it's for --- */
  herName: "Esha",          // shown big on the cover
  year:    "2026",

  /* --- 1. cover page --- */
  cover: {
    title:    "Miles Apart,<br>Still Christmas",   // <br> makes a line break
    subtitle: "every chat, every call, every you",
    madeFor:  "every mile worth it, for",
    cue:      "tap to open →",
  },

  /* --- last page (inside the back cover) --- */
  backCover: "The End · with love",

  /* --- 2. a little note --- */
  noteLabel: "a little note",
  note: "Hi Esha. I'm not the best with words out loud, so I made you this instead. Every page is a little piece of why I'm so glad the year brought me to you. Merry Christmas. 🤍",

  /* --- 3. how it started --- */
  howStarted: {
    kicker:  "how it started",
    tag:     "the first photo of us",      // caption shown on the photo
    caption: "I still remember this day. It started with one small interaction, and now here we are, getting to know each other better, day by day, little by little. 🤍",
  },

  /* --- 4. the little moments (a mini gallery — add/remove lines to add/remove pictures) --- */
  littleMoments: {
    kicker:  "the little moments",
    caption: "the ordinary days are my favorite.",
    // pictures for this grid, taken from the photos folder (no .jpg needed). Add or remove lines freely.
    photos: [
      "heartopia/page2/photo9",
      "heartopia/page2/photo1",
      "heartopia/page2/photo17",
      "heartopia/page2/photo14",
      "heartopia/page2/photo16",
      "heartopia/page2/photo18",
      "heartopia/page2/photo22",
      "heartopia/page2/photo23",
      "heartopia/page2/photo24",
      "heartopia/page2/photo29",
      "heartopia/page2/photo32",
      "heartopia/page2/photo38",
    ],
  },

  /* --- 5. a memory (words only) --- */
  memoryLabel: "a memory",
  memory: "I'll always remember the nights we spent playing Heartopia together. I know it's such a small thing, but being there with you, laughing at nothing, figuring things out, just hanging out in the same little world, honestly made me happier than I knew how to say. I really did enjoy every moment with you. And I still do.",

  /* --- 6. my favorite photo (uses photo8) --- */
  favorite: {
    kicker:  "my favorite",
    tag:     "this one. right here.",
    caption: "These are some of my favorite moments. This is when I finally confessed to you, and we became us. Even though it happened in a game, it genuinely felt real to me, like something that mattered in the real world. In those moments, everything just felt magical. It makes me happy, and it still puts a smile on my face. I know it started as just a game, but what I felt was real, and I'd relive those moments a hundred times over.",
  },

  /* --- 7. things that remind me of you --- */
  loves: {
    title: "things that remind me of you",
    items: [
      "the way you laugh at your own jokes",
      "the sound of your voice through the screen",
      "how easy it is to talk to you",
      "the way a normal day feels better when you're in it",
      "making silly faces on your photos",
      "honestly? all of it.",
    ],
  },

  /* --- 8 & 9. a gallery of her (mini-thumbnail grids on both pages) --- */
  her: {
    // pictures for the page-4 (counter 4/5) grids, from the photos folder. Split evenly across the two pages.
    photos: [
      "her/IMG_20261210_195653_0708",
      "her/IMG_20261210_195658_0876",
      "her/IMG_20261216_212658",
      "her/IMG_20261224_134038_0422",
      "her/IMG_20261224_134055_0342",
      "her/IMG_20261224_134142_0812",
      "her/IMG_20261224_134144_0065",
      "her/IMG_20261224_134145_0337",
      "her/IMG_20261224_134150_0211",
      "her/IMG_20261224_134151_0668",
      "her/IMG_20261224_134153_0566",
      "her/IMG_20261224_134214_0195",
      "her/IMG_20261224_134231_0451",
      "her/IMG_20261224_134241_0420",
      "her/IMG_20261224_134252_0330",
      "her/IMG_20261224_134435_0505",
      "her/IMG_20261224_134437_0192",
      "her/IMG_20261224_134438_0683",
      "her/IMG_20261224_134443_0399",
      "her/IMG_20261224_134447_0446",
      "her/IMG_20261224_134506_0291",
      "her/IMG_20261224_134510_0614",
      "her/IMG_20261224_134519_0164",
      "her/IMG_20261224_134520_0907",
      "her/IMG_20261224_134525_0440",
      "her/IMG_20261224_134526_0515",
      "her/IMG_20261224_134606_0917",
      "her/IMG_20261224_134611_0128",
      "her/IMG_20261224_134617_0343",
      "her/IMG_20261224_134621_0032",
      "her/IMG_20261224_134623_0139",
      "her/IMG_20261224_134728_0165",
      "her/IMG_20261224_134736_0672",
      "her/IMG_20261224_134738_0710",
      "her/IMG_20261224_134805_0291",
      "her/IMG_20261224_134806_0254",
      "her/IMG_20261224_134851_0996",
      "her/IMG_20261224_134853_0373",
      "her/IMG_20261224_134855_0765",
      "her/IMG_20261224_134902_0961",
      "her/IMG_20261224_134904_0423",
      "her/IMG_20261224_134905_0898",
      "her/IMG_20261224_134907_0454",
      "her/IMG_20261224_135413_0588",
      "her/IMG_20261224_135416_0600",
      "her/IMG_20261224_135623_0342",
      "her/IMG_20261224_135710_0803",
      "her/IMG_20261224_135715_0711",
      "her/IMG_20261224_135738_0350",
      "her/IMG_20261224_135739_0959",
      "her/IMG_20261224_140725_0136",
      "her/IMG_20261224_140726_0441",
      "her/IMG_20261224_140730_0262",
      "her/IMG_20261224_140831_0758",
      "her/IMG_20261224_140935_0558",
      "her/IMG_20261224_141119_0652",
      "her/IMG_20261224_141331_0992",
      "her/IMG_20261224_141335_0076",
      "her/IMG_20261224_141359_0349",
      "her/IMG_20261224_141402_0975",
      "her/IMG_20261224_141404_0960",
      "her/IMG_20261224_141537_0002",
      "her/Screenshot_2026-12-04-00-17-58-49_99c04817c0de5652397fc8b56c3b3817",
      "her/Screenshot_2026-12-04-00-19-00-49_99c04817c0de5652397fc8b56c3b3817",
      "her/Screenshot_2026-12-12-07-57-45-62_be80aec1db9a2b53c9d399db0c602181",
      "her/Screenshot_2026-12-13-06-33-19-60_be80aec1db9a2b53c9d399db0c602181",
      "her/Screenshot_2026-12-13-09-29-47-88_be80aec1db9a2b53c9d399db0c602181",
      "her/Screenshot_2026-12-22-21-56-57-13_be80aec1db9a2b53c9d399db0c602181",
      "her/Screenshot_2026-12-22-21-57-01-99_be80aec1db9a2b53c9d399db0c602181",
      "her/Screenshot_2026-12-22-22-00-42-27_be80aec1db9a2b53c9d399db0c602181",
      "her/Screenshot_2026-12-22-22-00-53-20_be80aec1db9a2b53c9d399db0c602181",
      "her/Screenshot_2026-12-22-22-00-58-57_be80aec1db9a2b53c9d399db0c602181",
      "her/Screenshot_2026-12-22-22-01-02-77_be80aec1db9a2b53c9d399db0c602181",
      "her/Screenshot_2026-12-22-22-02-07-58_be80aec1db9a2b53c9d399db0c602181",
      "her/Screenshot_2026-12-22-22-02-09-65_be80aec1db9a2b53c9d399db0c602181",
      "her/Screenshot_2026-12-22-22-02-20-56_be80aec1db9a2b53c9d399db0c602181",
      "her/Screenshot_2026-12-22-22-03-27-93_be80aec1db9a2b53c9d399db0c602181",
      "her/Screenshot_2026-12-22-22-03-30-11_be80aec1db9a2b53c9d399db0c602181",
      "her/Screenshot_2026-12-22-22-03-31-89_be80aec1db9a2b53c9d399db0c602181",
      "her/Screenshot_2026-12-24-13-52-53-72_be80aec1db9a2b53c9d399db0c602181",
      "her/Screenshot_2026-12-24-13-53-14-76_be80aec1db9a2b53c9d399db0c602181",
      "her/Screenshot_2026-12-24-13-53-17-09_be80aec1db9a2b53c9d399db0c602181",
    ],
  },

  /* --- 10. closing page --- */
  close: {
    title: "Merry Christmas",
    body:  "Thank you for being one of the best parts of my year.",
    sign:  "— me 🎄",
  },

  /* --- the hidden letter (tap the envelope in the snow) --- */
  letter: {
    hint: "a letter for you",                 // little label under the envelope
    to:   "Dear Esha,",                       // greeting at the top
    // the letter itself — use \n for a new line, \n\n for a blank line between paragraphs
    body: "This year, you became one of the best parts of my life. Thank you for every laugh, every late-night talk, and every small moment I got to share with you. You made the ordinary days feel like something, and I'm so grateful for all of it.\n\nThank you for being so patient with me, and for everything you give. I can't even describe how I feel when you do, and I truly notice how much effort you put into making things special.\n\nI notice how hardworking you are, and it amazes me. No matter what, always remember that I'm always here for you.\n\nThank you for being you, and for letting me be a part of your year. I hope this Christmas is as warm and lovely as you are. Here's to many more Christmases with you.",
    sign: "From,\n— kyle",                     // sign-off (\n for a new line)
  },

  /* --- photos --- */
  photos: {
    folder: "photos",   // folder name where your images live
    count:  40,         // fallback count if "reel" below is empty (photo1..photoN)
    // the side film strips cycle through these images (from the photos folder):
    reel: [
      "heartopia/film/photo2",
      "heartopia/film/photo3",
      "heartopia/film/photo4",
      "heartopia/film/photo6",
      "heartopia/film/photo7",
      "heartopia/film/photo8",
      "heartopia/film/photo10",
      "heartopia/film/photo11",
      "heartopia/film/photo15",
      "heartopia/film/photo19",
      "heartopia/film/photo20",
      "heartopia/film/photo21",
      "heartopia/film/photo25",
      "heartopia/film/photo26",
      "heartopia/film/photo27",
      "heartopia/film/photo28",
      "heartopia/film/photo30",
      "heartopia/film/photo31",
      "heartopia/film/photo33",
      "heartopia/film/photo34",
      "heartopia/film/photo35",
      "heartopia/film/photo36",
      "heartopia/film/photo37",
      "heartopia/film/photo39",
      "heartopia/film/photo40",
    ],
  },

  /* --- animation / layout settings --- */
  settings: {
    reelSeconds: 240,   // how long one full loop of the film reel takes (bigger = slower)
    railWidth:   168,   // width of the side film strips (pixels) — bigger = wider reels
    flipSeconds: 1.7,   // how long a page takes to turn (bigger = slower)
    snow:        true,  // set to false to turn the snow off
  },

  /* --- colors (change the hex codes to re-theme) --- */
  theme: {
    "--cream":     "#f8f0e1",   // page background (light)
    "--cream2":    "#efe2cc",
    "--paper":     "#fffaf1",   // photo mat / buttons
    "--pine":      "#1f4d38",   // headings (deep green)
    "--pine-soft": "#3c7a5c",
    "--berry":     "#a62f3b",   // accents (red)
    "--gold":      "#b7892f",   // small details
    "--gold-light":"#d9b765",
    "--ink":       "#2e3a30",   // body text
    "--ink-soft":  "#5d6b5a",
  },
};
