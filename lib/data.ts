export type Format = "vinyl" | "digital" | "cassette";

export const FORMAT_LABELS: Record<Format, string> = {
  vinyl: "VINYL",
  digital: "DIGITAL",
  cassette: "CASSETTE",
};

export type Track = {
  n: number;
  title: string;
  duration: string;
  seconds: number;
  bpm: number;
  key: string;
};

export type Credit = { role: string; name: string };

export type Release = {
  slug: string;
  title: string;
  artist: string;
  artistSlugs: string[];
  cat: string;
  genre: string;
  bpm: number;
  key: string;
  formats: Format[];
  prices: Record<Format, number>;
  artwork: string;
  released: string;
  runtime: string;
  masteredAt: string;
  description: string;
  credits: Credit[];
  tracks: Track[];
  featured?: boolean;
};

export type Artist = {
  slug: string;
  name: string;
  discipline: string;
  residency: string;
  signature: string;
  bio: string[];
  links: { label: string; href: string }[];
};

export type NightStatus = "low" | "soldout" | "available";

export type Night = {
  id: string;
  city: string;
  title: string;
  venue: string;
  address: string;
  day: string;
  month: string;
  year: string;
  time: string;
  tag: string;
  price: number;
  status: NightStatus;
  capacity: number;
  sold: number;
  lineup: string;
  description: string;
};

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const IMG = {
  featured: `${BASE_PATH}/images/sonar_4-1.jpg`,
  darkwave: `${BASE_PATH}/images/sonar_4-2.jpg`,
  core: `${BASE_PATH}/images/sonar_4-3.jpg`,
  frequencies: `${BASE_PATH}/images/sonar_4-4.jpg`,
  acid: `${BASE_PATH}/images/sonar_4-5.jpg`,
};

export const releases: Release[] = [
  {
    slug: "cybernetic-hydraulics",
    title: "CYBERNETIC HYDRAULICS",
    artist: "KVALA & SØRN",
    artistSlugs: ["kvala", "sorn"],
    cat: "SNR-089",
    genre: "DECONSTRUCTED CLUB",
    bpm: 140,
    key: "F# MIN",
    formats: ["vinyl", "digital", "cassette"],
    prices: { vinyl: 28, digital: 18, cassette: 22 },
    artwork: IMG.featured,
    released: "21 NOV 2026",
    runtime: "23:44",
    masteredAt: "TUBE SATURATION 1/2\" TAPE",
    description:
      "Constructed through pneumatic sound recordings captured inside obsolete decommissioned hydroelectric plants in northern Sweden, processed through Eurorack modular arrays and customized tape loop saturation. Four pressure studies for rooms that breathe.",
    credits: [
      { role: "WRITTEN & PRODUCED", name: "KVALA, SØRN" },
      { role: "PNEUMATIC SOURCES", name: "NORRLAND HYDRO ARCHIVE" },
      { role: "MASTERED BY", name: "R. VOGEL @ SONAR LAB BERLIN" },
      { role: "ARTWORK", name: "STUDIO NULL" },
      { role: "PRESSED AT", name: "OPTIMAL MEDIA, 180G" },
    ],
    featured: true,
    tracks: [
      { n: 1, title: "Halo Resonance", duration: "06:14", seconds: 374, bpm: 140, key: "F# MIN" },
      { n: 2, title: "Pressure Differential", duration: "04:48", seconds: 288, bpm: 138, key: "A MIN" },
      { n: 3, title: "Carbon Exoskeleton", duration: "07:02", seconds: 422, bpm: 142, key: "C MIN" },
      { n: 4, title: "Acoustic Locking", duration: "05:20", seconds: 320, bpm: 110, key: "E MIN" },
    ],
  },
  {
    slug: "echo-chamber-zero",
    title: "ECHO_CHAMBER_ZERO",
    artist: "NYXEN",
    artistSlugs: ["nyxen"],
    cat: "SNR-088",
    genre: "DARK WAVE / TECHNO",
    bpm: 134,
    key: "D MIN",
    formats: ["vinyl", "digital"],
    prices: { vinyl: 24, digital: 9, cassette: 17 },
    artwork: IMG.darkwave,
    released: "24 OCT 2026",
    runtime: "23:15",
    masteredAt: "GERMANIUM TRANSISTOR CHAIN",
    description:
      "A monochrome ritual for the last hour of the night. NYXEN feeds cathedral reverb into a dry 909 grid until the room stops behaving like a room. Recorded live to 2-track in one pass, no edits, one overdub.",
    credits: [
      { role: "WRITTEN & PRODUCED", name: "NYXEN" },
      { role: "ADDITIONAL DRUM PROGRAMMING", name: "K. VOSS" },
      { role: "MASTERED BY", name: "R. VOGEL @ SONAR LAB BERLIN" },
      { role: "ARTWORK", name: "DARK WAVE RITUAL SERIES" },
      { role: "PRESSED AT", name: "OPTIMAL MEDIA, 140G" },
    ],
    tracks: [
      { n: 1, title: "Hollow Cathedral", duration: "05:12", seconds: 312, bpm: 132, key: "D MIN" },
      { n: 2, title: "Echo Chamber Zero", duration: "06:08", seconds: 368, bpm: 134, key: "D MIN" },
      { n: 3, title: "Static Prayer", duration: "04:34", seconds: 274, bpm: 136, key: "F MIN" },
      { n: 4, title: "Null Procession", duration: "07:21", seconds: 441, bpm: 128, key: "A MIN" },
    ],
  },
  {
    slug: "syntactic-drift",
    title: "SYNTACTIC_DRIFT",
    artist: "VECTOR 9",
    artistSlugs: [],
    cat: "SNR-087",
    genre: "GLITCH HOP / IDM",
    bpm: 146,
    key: "F MIN",
    formats: ["digital", "cassette"],
    prices: { vinyl: 26, digital: 10, cassette: 15 },
    artwork: IMG.core,
    released: "10 OCT 2026",
    runtime: "19:34",
    masteredAt: "16-BIT / 44.1 kHz SOURCE, NO RESAMPLE",
    description:
      "Language models trained on broken drum machines. VECTOR 9 generates phrases, deletes the grammar, keeps the stutter. Sixteen-bit dust left intentionally in the low mids so the record reads as a file, not a product.",
    credits: [
      { role: "WRITTEN & PRODUCED", name: "VECTOR 9" },
      { role: "CODE / GENERATIVE SYSTEM", name: "V9.CORE v2.4" },
      { role: "MASTERED BY", name: "SONAR DSP UNIT" },
      { role: "ARTWORK", name: "WIREFRAME MATRIX" },
      { role: "DUPLICATED AT", name: "TAPE LAB KREUZBERG" },
    ],
    tracks: [
      { n: 1, title: "Token Fault", duration: "03:58", seconds: 238, bpm: 146, key: "F MIN" },
      { n: 2, title: "Syntactic Drift", duration: "05:22", seconds: 322, bpm: 144, key: "A# MIN" },
      { n: 3, title: "Error Cascade", duration: "04:11", seconds: 251, bpm: 150, key: "C MIN" },
      { n: 4, title: "Null Grammar", duration: "06:03", seconds: 363, bpm: 140, key: "G MIN" },
    ],
  },
  {
    slug: "biomorphic-frequencies",
    title: "BIOMORPHIC_FREQUENCIES",
    artist: "HELIX LAB",
    artistSlugs: [],
    cat: "SNR-086",
    genre: "EXPERIMENTAL AMBIENT",
    bpm: 72,
    key: "C MIN",
    formats: ["digital", "cassette"],
    prices: { vinyl: 25, digital: 16, cassette: 18 },
    artwork: IMG.frequencies,
    released: "26 SEP 2026",
    runtime: "41:08",
    masteredAt: "TELEFUNKEN V-72 TUBE EQ",
    description:
      "Microscopic cellular activity amplified to room scale. HELIX LAB maps protein folding data to sub-audible control voltages, then listens to what the body does when it cannot name the source. Best consumed in one sitting, lights off.",
    credits: [
      { role: "RESEARCH & SYNTHESIS", name: "HELIX LAB" },
      { role: "BIO-DATA SOURCE", name: "INSTITUTE FOR SYNTHETIC MORPHOLOGY" },
      { role: "MASTERED BY", name: "R. VOGEL @ SONAR LAB BERLIN" },
      { role: "ARTWORK", name: "FLUORESCENT MICROSCOPY UNIT" },
      { role: "DUPLICATED AT", name: "TAPE LAB KREUZBERG" },
    ],
    tracks: [
      { n: 1, title: "Membrane Bloom", duration: "10:22", seconds: 622, bpm: 68, key: "C MIN" },
      { n: 2, title: "Cellular Drift", duration: "09:48", seconds: 588, bpm: 72, key: "D# MIN" },
      { n: 3, title: "Osmotic Pressure", duration: "11:06", seconds: 666, bpm: 70, key: "G MIN" },
      { n: 4, title: "Biomorphic Return", duration: "09:52", seconds: 592, bpm: 60, key: "C MIN" },
    ],
  },
  {
    slug: "kinetic-tension",
    title: "KINETIC_TENSION",
    artist: "PROTOCOL 404",
    artistSlugs: [],
    cat: "SNR-085",
    genre: "HARDGROOVE / ACID",
    bpm: 145,
    key: "A MIN",
    formats: ["vinyl", "digital"],
    prices: { vinyl: 32, digital: 12, cassette: 20 },
    artwork: IMG.acid,
    released: "12 SEP 2026",
    runtime: "26:12",
    masteredAt: "CLIPPED AT +0.4 dB, INTENTIONALLY",
    description:
      "Warehouse pressure measured in newtons. PROTOCOL 404 runs a single 303 line through a wall of limiters until the acid becomes structural. Cut loud, pressed louder, do not adjust your stylus.",
    credits: [
      { role: "WRITTEN & PRODUCED", name: "PROTOCOL 404" },
      { role: "ACID LINE", name: "TB-303 #0441" },
      { role: "MASTERED BY", name: "SONAR DSP UNIT" },
      { role: "ARTWORK", name: "HAZARD GRID" },
      { role: "PRESSED AT", name: "OPTIMAL MEDIA, 2x12\"" },
    ],
    tracks: [
      { n: 1, title: "Danger: Acid Hardgroove", duration: "06:44", seconds: 404, bpm: 145, key: "A MIN" },
      { n: 2, title: "Tension Lock", duration: "06:12", seconds: 372, bpm: 147, key: "A MIN" },
      { n: 3, title: "909 Kick Drum", duration: "05:58", seconds: 358, bpm: 145, key: "A MIN" },
      { n: 4, title: "B2 Truth Tables", duration: "07:18", seconds: 438, bpm: 143, key: "C MIN" },
    ],
  },
  {
    slug: "phase-inversion",
    title: "PHASE_INVERSION",
    artist: "KVALA",
    artistSlugs: ["kvala"],
    cat: "SNR-084",
    genre: "SUB-BASS / TECHNO",
    bpm: 138,
    key: "G MIN",
    formats: ["vinyl", "digital"],
    prices: { vinyl: 22, digital: 9, cassette: 16 },
    artwork: IMG.featured,
    released: "29 AUG 2026",
    runtime: "27:30",
    masteredAt: "BUCHLA 200e DIRECT TO TAPE",
    description:
      "KVALA strips the studio to one Buchla cabinet and a two-track machine. Phase relationships do the work of arrangement: pressure builds where two oscillators refuse to cancel. A room-tone record disguised as a club record.",
    credits: [
      { role: "WRITTEN & PRODUCED", name: "KVALA" },
      { role: "INSTRUMENT", name: "BUCHLA 200e, REV. 2" },
      { role: "MASTERED BY", name: "R. VOGEL @ SONAR LAB BERLIN" },
      { role: "ARTWORK", name: "STUDIO NULL" },
      { role: "PRESSED AT", name: "OPTIMAL MEDIA, 180G" },
    ],
    tracks: [
      { n: 1, title: "Inverse Field", duration: "07:02", seconds: 422, bpm: 138, key: "G MIN" },
      { n: 2, title: "Phase Inversion", duration: "06:38", seconds: 398, bpm: 138, key: "G MIN" },
      { n: 3, title: "Cancellation Study", duration: "08:14", seconds: 494, bpm: 132, key: "D MIN" },
      { n: 4, title: "Return To Source", duration: "05:36", seconds: 336, bpm: 140, key: "A MIN" },
    ],
  },
  {
    slug: "null-vector-protocol",
    title: "NULL_VECTOR_PROTOCOL",
    artist: "OMNI-CORP SOUNDSYSTEM",
    artistSlugs: ["omni-corp-soundsystem"],
    cat: "SNR-083",
    genre: "INDUSTRIAL / RITUAL",
    bpm: 128,
    key: "B MIN",
    formats: ["digital", "cassette"],
    prices: { vinyl: 30, digital: 11, cassette: 19 },
    artwork: IMG.core,
    released: "15 AUG 2026",
    runtime: "31:06",
    masteredAt: "40kW HORN ARRAY, LIVE CAPTURE",
    description:
      "Recorded inside a former turbine hall with a custom 40kW horn array and an audience of twelve. OMNI-CORP SOUNDSYSTEM treat the building as the instrument; the rhythm section is whatever the concrete returns.",
    credits: [
      { role: "PERFORMED BY", name: "OMNI-CORP SOUNDSYSTEM" },
      { role: "HORN DESIGN", name: "O-C CUSTOM ACOUSTICS" },
      { role: "MASTERED BY", name: "SONAR DSP UNIT" },
      { role: "ARTWORK", name: "CORE INTERLOCK" },
      { role: "DUPLICATED AT", name: "TAPE LAB KREUZBERG" },
    ],
    tracks: [
      { n: 1, title: "Null Vector", duration: "08:10", seconds: 490, bpm: 128, key: "B MIN" },
      { n: 2, title: "Protocol Entry", duration: "07:24", seconds: 444, bpm: 126, key: "B MIN" },
      { n: 3, title: "Horn Feedback Ritual", duration: "09:02", seconds: 542, bpm: 120, key: "E MIN" },
      { n: 4, title: "Building Response", duration: "06:30", seconds: 390, bpm: 124, key: "B MIN" },
    ],
  },
  {
    slug: "tectonic-resonance",
    title: "TECTONIC_RESONANCE",
    artist: "SØRN",
    artistSlugs: ["sorn"],
    cat: "SNR-082",
    genre: "PERCUSSIVE / BASS",
    bpm: 152,
    key: "E MIN",
    formats: ["vinyl", "cassette"],
    prices: { vinyl: 20, digital: 8, cassette: 14 },
    artwork: IMG.darkwave,
    released: "01 AUG 2026",
    runtime: "22:18",
    masteredAt: "HYBRID ACOUSTIC KIT, ROOM MIKED",
    description:
      "SØRN plays the room before playing the kit. Tectonic plates of kick, snare and sheet metal shift against each other at 152 BPM; nothing quantized, everything locked. Cut from a single room-miked take.",
    credits: [
      { role: "PERFORMED & PRODUCED", name: "SØRN" },
      { role: "ROOM", name: "GAMLA BIO, REYKJAVIK" },
      { role: "MASTERED BY", name: "R. VOGEL @ SONAR LAB BERLIN" },
      { role: "ARTWORK", name: "DARK WAVE RITUAL SERIES" },
      { role: "PRESSED AT", name: "OPTIMAL MEDIA, 140G" },
    ],
    tracks: [
      { n: 1, title: "Fault Line", duration: "05:28", seconds: 328, bpm: 152, key: "E MIN" },
      { n: 2, title: "Tectonic Resonance", duration: "06:02", seconds: 362, bpm: 152, key: "E MIN" },
      { n: 3, title: "Sheet Metal Choir", duration: "05:14", seconds: 314, bpm: 148, key: "G MIN" },
      { n: 4, title: "Aftershock", duration: "05:34", seconds: 334, bpm: 150, key: "E MIN" },
    ],
  },
  {
    slug: "sterile-orbit",
    title: "STERILE_ORBIT",
    artist: "NYXEN",
    artistSlugs: ["nyxen"],
    cat: "SNR-081",
    genre: "AMBIENT / GLITCH",
    bpm: 96,
    key: "C# MIN",
    formats: ["digital", "vinyl"],
    prices: { vinyl: 23, digital: 10, cassette: 17 },
    artwork: IMG.frequencies,
    released: "18 JUL 2026",
    runtime: "34:52",
    masteredAt: "SPECTRAL FREEZE, 96 kHz",
    description:
      "NYXEN leaves the club for low orbit. Satellite telemetry, tape hiss and a single detuned pad circle each other for thirty-four minutes. No beat, no resolution, no gravity to speak of.",
    credits: [
      { role: "WRITTEN & PRODUCED", name: "NYXEN" },
      { role: "TELEMETRY SOURCE", name: "ORBITAL STATION K-7" },
      { role: "MASTERED BY", name: "SONAR DSP UNIT" },
      { role: "ARTWORK", name: "FLUORESCENT MICROSCOPY UNIT" },
      { role: "PRESSED AT", name: "OPTIMAL MEDIA, 180G" },
    ],
    tracks: [
      { n: 1, title: "Sterile Orbit", duration: "09:18", seconds: 558, bpm: 96, key: "C# MIN" },
      { n: 2, title: "No Signal Return", duration: "08:44", seconds: 524, bpm: 90, key: "C# MIN" },
      { n: 3, title: "Cold Docking", duration: "09:02", seconds: 542, bpm: 84, key: "F# MIN" },
      { n: 4, title: "Reentry Hiss", duration: "07:48", seconds: 468, bpm: 76, key: "C# MIN" },
    ],
  },
];

export const artists: Artist[] = [
  {
    slug: "kvala",
    name: "KVALA",
    discipline: "Sound Sculptor & Modular Synthesist",
    residency: "BERLIN",
    signature: "BUCHLA 200e + TAPE MANIPULATION",
    bio: [
      "KVALA builds pressure systems. Working between Berlin and Tokyo, the producer treats the modular cabinet as a physical object first and an instrument second: patch cables as architecture, tape loops as load-bearing walls.",
      "The residency at SONAR began with a rejected festival installation and became a catalog spine. Four releases in, the method is unchanged — one take, no edits, the room audible in the low end.",
      "Live, KVALA performs inside the audience rather than in front of it: quadraphonic arrays at 24Hz, no monitors, no barrier.",
    ],
    links: [
      { label: "BOOKING", href: "mailto:bookings@sonar.archive?subject=KVALA%20booking" },
      { label: "CATALOGUE", href: "/catalogue?q=KVALA" },
      { label: "RADAR", href: "/nights" },
    ],
  },
  {
    slug: "sorn",
    name: "SØRN",
    discipline: "Poly-rhythmic Percussion Architect",
    residency: "REYKJAVIK",
    signature: "HYBRID ACOUSTIC / NEURAL DRUM KITS",
    bio: [
      "SØRN records rooms, then asks the room to keep time. Based in Reykjavik, the percussionist builds hybrid kits from sheet metal, decommissioned industrial hardware and a small neural trigger system that never quite agrees with the grid.",
      "The result sits between free improvisation and sound system pressure. Every SONAR release is cut from a single live take, room mics included.",
      "SØRN also designs the label's spatial rigs, including the four-point ambisonics system used at Kraftwerk Berlin.",
    ],
    links: [
      { label: "BOOKING", href: "mailto:bookings@sonar.archive?subject=S%C3%98RN%20booking" },
      { label: "CATALOGUE", href: "/catalogue?q=S%C3%98RN" },
      { label: "RADAR", href: "/nights" },
    ],
  },
  {
    slug: "nyxen",
    name: "NYXEN",
    discipline: "Neural Network Audio Designer & Waveform Research",
    residency: "LONDON",
    signature: "MACHINE LEARNING SPECTRAL SYNTHESIS",
    bio: [
      "NYXEN trains small models on large rooms. The London-based designer uses neural synthesis to stretch reverb tails into playable instruments, then forces the output back through a dry drum machine.",
      "The tension between generated material and rigid rhythm is the point. ECHO_CHAMBER_ZERO and STERILE_ORBIT are the same method pointed at a club and at low orbit.",
      "NYXEN lectures on spectral design and refuses to call any of it artificial intelligence in the liner notes.",
    ],
    links: [
      { label: "BOOKING", href: "mailto:bookings@sonar.archive?subject=NYXEN%20booking" },
      { label: "CATALOGUE", href: "/catalogue?q=NYXEN" },
      { label: "RADAR", href: "/nights" },
    ],
  },
  {
    slug: "omni-corp-soundsystem",
    name: "OMNI-CORP SOUNDSYSTEM",
    discipline: "Quadraphonic Live Unit & Custom Horn Designers",
    residency: "TBILISI",
    signature: "40kW CUSTOM SUB-BASS ENCLOSURES",
    bio: [
      "OMNI-CORP SOUNDSYSTEM is a four-person live unit and a speaker workshop. From a former factory in Tbilisi they build horn-loaded enclosures that move air at 24Hz and perform with the array as a member of the band.",
      "Their SONAR debut was recorded in a turbine hall with an audience of twelve. The building is credited on the record because the building did the work.",
      "Touring requires a structural survey. The label provides one.",
    ],
    links: [
      { label: "BOOKING", href: "mailto:bookings@sonar.archive?subject=OMNI-CORP%20booking" },
      { label: "CATALOGUE", href: "/catalogue?q=OMNI-CORP" },
      { label: "RADAR", href: "/nights" },
    ],
  },
];

export const nights: Night[] = [
  {
    id: "berlin-kraftwerk",
    city: "BERLIN",
    title: "SONAR BERLIN // KRAFTWERK MAINFRAME",
    venue: "Kraftwerk Berlin",
    address: "Köpenicker Str. 70",
    day: "24",
    month: "JUL",
    year: "2027",
    time: "18:00 — 06:00",
    tag: "12H SHOWCASE",
    price: 34,
    status: "low",
    capacity: 1200,
    sold: 1148,
    lineup: "KVALA, SØRN, VECTOR 9, SPECIAL GUESTS",
    description:
      "4-point spatial ambisonics rig. Twelve hours, no support slot, no interval. Low ticket warning issued by the venue.",
  },
  {
    id: "tokyo-contact",
    city: "TOKYO",
    title: "SONAR TOKYO // CONTACT CLUB MAINFRAME",
    venue: "Contact Club",
    address: "Shibuya Sub-Level 3",
    day: "12",
    month: "SEP",
    year: "2027",
    time: "22:00 — 08:00",
    tag: "CAPACITY REACHED",
    price: 30,
    status: "soldout",
    capacity: 900,
    sold: 900,
    lineup: "HELIX LAB, PROTOCOL 404",
    description:
      "Experimental deconstructed club night. All passes allocated; the waitlist releases returns in order of receipt.",
  },
  {
    id: "amsterdam-loft",
    city: "AMSTERDAM",
    title: "SONAR AMSTERDAM // LOFT SOUND LAB",
    venue: "Loft Sound Lab",
    address: "Basisweg 18",
    day: "04",
    month: "OCT",
    year: "2027",
    time: "14:00 — 02:00",
    tag: "ADE SPECIAL",
    price: 28,
    status: "available",
    capacity: 800,
    sold: 412,
    lineup: "NYXEN, OMNI-CORP SOUNDSYSTEM",
    description:
      "32-channel spatial audio immersion. Afternoon listening session, evening live program, late transmission.",
  },
  {
    id: "paris-machine",
    city: "PARIS",
    title: "SONAR PARIS // LE MACHINE DU MOULIN",
    venue: "Le Machine du Moulin Rouge",
    address: "90 Bd de Clichy",
    day: "21",
    month: "NOV",
    year: "2027",
    time: "23:00 — 07:00",
    tag: "SPATIAL SERIES",
    price: 26,
    status: "available",
    capacity: 600,
    sold: 233,
    lineup: "KVALA, NYXEN",
    description:
      "Two-room transmission. Main floor tuned to 24Hz, second room reduced to a single Buchla and tape delay.",
  },
  {
    id: "tbilisi-bassiani",
    city: "TBILISI",
    title: "SONAR TBILISI // BASSIANI SUBLEVEL",
    venue: "Bassiani",
    address: "Tsibakhashvili St 2",
    day: "05",
    month: "DEC",
    year: "2027",
    time: "23:00 — 09:00",
    tag: "SUB-BASS ONLY",
    price: 22,
    status: "low",
    capacity: 500,
    sold: 471,
    lineup: "OMNI-CORP SOUNDSYSTEM, SØRN",
    description:
      "Custom 40kW horn array installed for one night. Structural survey completed. Ear protection provided at the door.",
  },
  {
    id: "london-fold",
    city: "LONDON",
    title: "SONAR LONDON // FOLD POWER STATION",
    venue: "FOLD",
    address: "Gillender St",
    day: "30",
    month: "JAN",
    year: "2028",
    time: "23:00 — 08:00",
    tag: "ALL NIGHT",
    price: 25,
    status: "soldout",
    capacity: 1100,
    sold: 1100,
    lineup: "NYXEN, VECTOR 9, PROTOCOL 404",
    description:
      "All-night archive run. Unreleased SNR dubs played once, recorded to tape, not streamed. Waitlist active.",
  },
];

export const genres = Array.from(new Set(releases.map((r) => r.genre))).sort();

export function getRelease(slug: string): Release | undefined {
  return releases.find((r) => r.slug === slug);
}

export function getArtist(slug: string): Artist | undefined {
  return artists.find((a) => a.slug === slug);
}

export function getArtistReleases(slug: string): Release[] {
  return releases.filter((r) => r.artistSlugs.includes(slug));
}

export function formatPrice(value: number): string {
  return `€${value.toFixed(2)}`;
}

export const FREE_SHIPPING_THRESHOLD = 60;
export const SHIPPING_FLAT = 6;

export function shippingFor(subtotal: number): number {
  return subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;
}

export function releasePrice(release: Release): number {
  return release.prices[release.formats[0]];
}

export function releaseFormatLabel(release: Release): string {
  return release.formats.map((f) => FORMAT_LABELS[f]).join(" + ");
}

export function nightStatusLabel(status: NightStatus): string {
  if (status === "soldout") return "SOLD OUT";
  if (status === "low") return "LOW TICKETS";
  return "AVAILABLE";
}
