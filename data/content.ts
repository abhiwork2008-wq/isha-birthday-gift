// =============================================================
// ALL TEXT, DATES, PHOTOS, AND MUSIC ARE CONFIGURED FROM THIS FILE ONLY.
// Change the values below to personalize the website.
// See README.md for the full guide.
// =============================================================

export type Photo = {
  /** Path to a photo file inside /public, e.g. "/photos/1.jpg". Leave "" if there's no photo yet. */
  src: string;
  alt: string;
  caption: string;
};

export type TimelineEvent = {
  date: string;
  description: string;
};

export type Song = {
  url: string;
  title: string;
  artist: string;
};

export const content = {
  // --- Identity ---
  partnerName: "Isha Jha",
  partnerFirstName: "Isha",
  senderName: "Abhiraj",
  age: "18",
  birthdayDate: "November 28",
  relationshipStartDate: "June 5, 2024",
  /**
   * The anniversary date in ISO format "YYYY-MM-DD", used to compute the
   * live "days together" counter automatically and in real time.
   * Leave "" if you don't want to show this counter.
   */
  relationshipStartDateISO: "2024-06-05" as string,

  /**
   * Optional countdown to when you'll next see each other in person, shown
   * next to the days-together counter. Since you only know the month (not
   * the exact day), this counts down to the 1st of that month rather than
   * pretending to know a precise date. Leave nextMeetupDateISO as "" to
   * hide this countdown entirely.
   */
  nextMeetupDateISO: "" as string,
  nextMeetupLocation: "",
  nextMeetupWhenLabel: "",

  /**
   * Optional PIN code (any number of digits). When set, visitors must enter
   * this code on a lock screen before the site unlocks — a nice way to make
   * sure only the right person opens it. Leave "" to skip the PIN screen
   * entirely.
   */
  accessPin: "5628" as string,
  /** Optional hint shown on the lock screen to help them guess the PIN. Leave "" to hide it. */
  pinHint: "jo playlist hamne banayi thi ??!",

  // --- Birthday letter (each item becomes one short paragraph) ---
  loveLetterParagraphs: [
    "Hmmm dekh, mujhe nahi pata kya bolu main. Meri handwriting abhi bhi gandi hai, main abhi bhi wohi insaan hu jo tune banaya tha, aur main abhi bhi wohi pagal Abhiraj hu :) And that's the reason your birthday is even more special to me... you gave me a reason to grow and learn.",
    "And shit, abhi choti bachi nahi bol sakta tujhe :( But still, it’s your 18th birthday and that’s a special milestone you’ve completed! Like, tu abhi scooty chala sakti hai, bank mein paise daal sakti hai (paisa hi paisa hoga — bohot cringe tha ye), aur A-rated movies dekh sakti hai yeeeeeeiieieiieiei :)",
    "Happy Birthday, Isha! May God give you everything you need and make you rich with love and happiness. Mere paas bolne ke liye bohot stories aur bohot kuch hai, par yahan hi sab kuch likh dunga toh bataunga kaise? So, agar Tia ko tea chahiye hogi, toh Tia se vinanti hai ki apne sath ek Oreo biscuit bhi lekar aana.",
    "And with that, I am finishing this letter here. Par jaise party mein guests ko khana khake jaane ko bolte hain, waise hi maine thode fun facts neeche likhe hain humare baare mein zaroor padh ke jaana.",
    "And hehehe, this is a trap! If you are reading this till here, your mission is to DM him: \"tu hai zara pagal sa\" :)",
  ] as string[],

  // --- Wishes & prayers ---
  wishesIntro: "A few things I genuinely wish for you, Tia:",
  wishes: [
    "May this year bring you nothing but good health and big smiles.",
    "May every single dream you have slowly start to come true.",
    "May you always be surrounded by people who actually get you.",
    "May we have many more chaotic hangouts and dumb inside jokes ahead.",
    "May 18 be the year things finally click into place for you.",
  ] as string[],

  // --- Photos ---
  heroPhoto: {
    src: "/photos/hero.mp4",
    alt: "Isha Jha",
    caption: "",
  } as Photo,
  closingPhoto: {
    src: "/photos/g1.jpg",
    alt: "Isha Jha smiling with a sunflower",
    caption: "",
  } as Photo,
  galleryPhotos: [
    {
      src: "/photos/g1.jpg",
      alt: "Tia with a sunflower",
      caption: "Tia with a sunflower 🌻",
    },
    {
      src: "/photos/g3.jpg",
      alt: "Classical dance performance on stage",
      caption: "Main character energy ✨",
    },
    {
      src: "/photos/g2.jpg",
      alt: "Black and white portrait with a pink flower",
      caption: "Dreamy 🌸",
    },
    {
      src: "/photos/g4.jpg",
      alt: "Baby Tia throwback",
      caption: "Mini Tia 🎀",
    },
    {
      src: "/photos/g6.jpg",
      alt: "Isha smiling in red",
      caption: "Cherry red vibes 🍒",
    },
    {
      src: "/photos/g5.jpg",
      alt: "Throwback photo of Tia",
      caption: "Throwback days 📸",
    },
    {
      src: "/photos/g7.jpg",
      alt: "Eyes don't lie meme drawing",
      caption: "eyes dont lie",
    },
    {
      src: "/photos/g8.jpg",
      alt: "Holding a KitKat",
      caption: "the kitkat breaks we took",
    },
    {
      src: "/photos/g9.jpg",
      alt: "Gift box with scroll and bracelet",
      caption: "cant remember what this is",
    },
  ] as Photo[],

  // --- Friendship timeline ---
  timeline: [
    { date: "June 5, 2024", description: "The day we went from strangers to friends — still not sure how that happened, honestly" },
    {
      date: "Sometime after that",
      description:
        "Lots of unhinged texts, voice notes, and moments I didn't expect to remember but somehow do",
    },
    {
      date: "Every day since",
      description:
        "Learning that good friendships feel easy, and this one does",
    },
    {
      date: "Today",
      description: "Your birthday — and still many more ridiculous memories to make",
    },
  ] as TimelineEvent[],

  // --- Fun facts (each item becomes one flip card) ---
  reasonsWhy: [
    "Jab maine tujhe dekha tha, tab mujhe laga ki your name is Tia because of the keychain you had—and I believed that from that day till the day I finally found your Insta ID.",
    "You were my first female bestie, and before you, I didn't know how to talk to girls... that's so sad.",
    "When I used to deactivate my Insta ID, I used to ask my friend to check what story you posted while we used to talk on WhatsApp.",
    "There was another Isha in Unacademy, and that idiot Isha's group and my group had a great verbal fight because of you, and that was fun.",
    "I remember when we were taking a pic together on Formal Day and suddenly your father came to pick you up. He was looking at me until you left, and I was genuinely scared.",
    "Isha is more talented than me, but still shorter than me.",
  ] as string[],

  // --- About the distance (optional section — empty hides it) ---
  distanceParagraphs: [] as string[],

  // --- When we meet again (bucket list — optional) ---
  reunionBucketList: [] as string[],

  // --- Surprise interactions ---
  hugMessage:
    "A virtual birthday hug from your friend Abhiraj 🤗 Hope your day is absolutely brilliant, Tia.",
  secretButtonLabel: "One last thing",
  secretMessage: "You're a great friend, Tia. Genuinely. Don't forget that. 🎀",
  /** Tapping the generator button below shows a random line from this list. */
  sweetLines: [
    "You're the kind of friend people write about in their notes app at midnight.",
    "Knowing you has genuinely made my days better.",
    "You deserve a birthday that matches your energy — chaotic and wonderful.",
    "Your jokes aren't even that good but somehow they always land. It's a gift.",
    "Here's to another year of you being exactly this person.",
    "I'm glad June 5th, 2024 happened.",
    "Still not tired of your nonsense. High praise, honestly.",
    "Happy birthday, Tia. You're one of the good ones.",
  ] as string[],

  // --- Background music ---
  songs: [
    {
      url: "/music/i-love-you-im-sorry.mp3",
      title: "I Love You, I'm Sorry",
      artist: "Gracie Abrams",
    },
    {
      url: "/music/what-makes-you-beautiful.mp3",
      title: "What Makes You Beautiful",
      artist: "One Direction",
    },
    {
      url: "/music/raat-kali.mp3",
      title: "Raat Kali Ek Khwab Mein Aayi",
      artist: "Kishore Kumar",
    },
    {
      url: "/music/until-i-found-you.mp3",
      title: "Until I Found You",
      artist: "Stephen Sanchez & Em Beihold",
    },
  ] as Song[],
};

export type Content = typeof content;
