export type Category = 'PCB' | '3D / Mechanical' | 'Firmware' | 'Software' | 'AI';

export interface Project {
  title: string;
  desc: string;
  category: Category;
  tech: string[];
  repo: string;
  img?: { src: string; w: number; h: number; alt: string; caption: string };
  link?: { label: string; href: string };
  stars?: number;
  year: string;
}

const gh = (name: string) => `https://github.com/souptik-samanta/${name}`;

export const featured: Project[] = [
  {
    title: 'HackDucky',
    desc: 'A pocket-sized USB keystroke-injection tool for automation and authorized security testing. Custom RP2040 board, custom firmware, and a payload scripting language.',
    category: 'PCB',
    tech: ['RP2040', 'KiCad', 'Firmware', 'Python'],
    repo: gh('Hackducky'),
    img: { src: '/img/hackducky.jpg', w: 1400, h: 791, alt: 'The assembled HackDucky board on a wooden desk, USB-A plug on the left and USB-C on the right', caption: 'The assembled board, rev 1' },
    link: { label: 'hackducky.com', href: 'https://www.hackducky.com' },
    stars: 13,
    year: '2025',
  },
  {
    title: 'Chaos Compiler',
    desc: 'A from-scratch CoreXY / Cartesian hybrid 3D printer: 310×310×380 build volume, Klipper on a Pi 4, multicolor printing, auto bed leveling and a servo that kicks finished prints off the bed. Funded by the Hack Club Infill grant.',
    category: '3D / Mechanical',
    tech: ['Fusion 360', 'Klipper', 'KiCad', 'Raspberry Pi'],
    repo: gh('ChaosCompiler'),
    link: { label: 'Build notes', href: gh('ChaosCompiler') + '/blob/main/notes.md' },
    stars: 10,
    year: '2025',
  },
  {
    title: 'Sensor Node',
    desc: 'A low-power outdoor environmental node on an STM32L052: temperature and humidity sensing, onboard storage and a header for an external SX1262 LoRa module. Designed so one custom board replaces a pile of dev boards.',
    category: 'PCB',
    tech: ['STM32L0', 'LoRa', 'KiCad', 'C'],
    repo: gh('Sensor-Node'),
    img: { src: '/img/sensor-node.jpg', w: 1400, h: 792, alt: 'Sensor Node board with an 18650 cell and a LoRa module, photographed outdoors', caption: 'Out in the sun with an 18650 and the LoRa module fitted' },
    year: '2026',
  },
  {
    title: 'Infrared Gun',
    desc: 'A non-contact thermometer with a very wide range. STM32F103 with USB-C, RTC, broken-out GPIO and a custom 3D-printed case.',
    category: 'PCB',
    tech: ['STM32F103', 'USB-C', 'KiCad', 'CAD'],
    repo: gh('Infrared-gun'),
    img: { src: '/img/infrared-gun.jpg', w: 641, h: 599, alt: '3D render of the STM32F103 board with USB-C and GPIO headers', caption: 'KiCad 3D render of the main board' },
    stars: 6,
    year: '2025',
  },
];

export const projects: Project[] = [
  {
    title: 'µBeat',
    desc: '16-LED PWM heart module on an STM32G031, powered straight from a CR2032. High-frequency multiplexing and controlled duty cycling give a realistic heartbeat on a coin cell.',
    category: 'PCB',
    tech: ['STM32G0', 'KiCad'],
    repo: gh('uBeat'),
    link: { label: 'Blueprint', href: 'https://blueprint.hackclub.com/projects/11916' },
    year: '2026',
  },
  {
    title: 'Filament Dryer',
    desc: 'Custom PCB plus a self-centering spool holder. Controls fans, monitors temperature and drives modular PTC heaters, so the heater is easy to swap or upgrade.',
    category: 'PCB',
    tech: ['KiCad', 'CAD', 'C++'],
    repo: gh('dryer'),
    img: { src: '/img/dryer.jpg', w: 1400, h: 828, alt: 'KiCad 3D render of the filament dryer controller board', caption: 'Controller board render' },
    year: '2026',
  },
  {
    title: 'LazyController',
    desc: 'A WiFi relay board so I never have to walk up to a switch again. Toggle lights, fans or pumps from a phone or browser.',
    category: 'PCB',
    tech: ['ESP', 'Relays', 'C++'],
    repo: gh('LazyController'),
    img: { src: '/img/lazycontroller.jpg', w: 1400, h: 709, alt: '3D render of the LazyController relay board with a mains power module and four relays', caption: 'Board render with enclosure' },
    year: '2026',
  },
  {
    title: 'Fume Extractor',
    desc: 'Desk solder-fume extractor: a 12025 fan pulling air through a carbon filter, USB-C PD or DC jack in, simple control. No overthinking.',
    category: '3D / Mechanical',
    tech: ['CAD', '3D printing', 'Power'],
    repo: gh('Fume-extractor'),
    year: '2026',
  },
  {
    title: 'N20 Motor Mount',
    desc: 'Gear motor mount with a Pinecil holder, designed around N20 datasheets after a lot of trial and error on hole spacing and tolerances.',
    category: '3D / Mechanical',
    tech: ['CAD', '3D printing'],
    repo: gh('n20-mount'),
    year: '2026',
  },
  {
    title: 'ESP32-C3 Dev Board',
    desc: 'A compact custom ESP32-C3 board: USB-C, BOOT and EN buttons, PCB trace antenna and a UART header, with 0402/0603 passives.',
    category: 'PCB',
    tech: ['ESP32-C3', 'KiCad'],
    repo: gh('esp32c3'),
    img: { src: '/img/esp32c3.jpg', w: 1095, h: 557, alt: 'Top-down render of the ESP32-C3 board with USB-C and a PCB trace antenna', caption: 'Top view, trace antenna on the right' },
    year: '2026',
  },
  {
    title: 'ZephyrStation',
    desc: 'DIY weather station on a custom PCB with a Wemos C3 and a 1.8" TFT, pulling live data from the OpenWeatherMap API.',
    category: 'Firmware',
    tech: ['ESP32-C3', 'TFT', 'C++'],
    repo: gh('Weather_station'),
    year: '2025',
  },
  {
    title: 'Hydroponics Node',
    desc: 'Node.js API that polls an ESP32 every 10 seconds, backs readings up to JSON, serves them over HTTP and can switch the water pump.',
    category: 'Software',
    tech: ['Node.js', 'ESP32', 'REST'],
    repo: gh('Hydroponics'),
    year: '2025',
  },
  {
    title: 'Soup Pad / 88-key Keyboard',
    desc: 'Custom macropad and a full 88-key mechanical keyboard with its own PCB, case and BOM.',
    category: 'PCB',
    tech: ['KiCad', 'Python', 'CAD'],
    repo: gh('Kommie-keeb'),
    link: { label: 'keyboard.souptik.me', href: 'https://keyboard.souptik.me/' },
    year: '2025',
  },
  {
    title: 'Walkie Talkie',
    desc: 'A handheld two-way radio, documented in a build journal.',
    category: 'PCB',
    tech: ['RF', 'KiCad'],
    repo: gh('WalkieTalkie'),
    link: { label: 'Journal', href: gh('WalkieTalkie') + '/blob/main/JOURNAL.md' },
    stars: 5,
    year: '2025',
  },
  {
    title: 'Off-grid CCTV',
    desc: 'A cheap, off-grid camera. Several can join one router over WiFi and be monitored together.',
    category: 'Firmware',
    tech: ['ESP32', 'WiFi'],
    repo: gh('CCTV'),
    year: '2025',
  },
  {
    title: 'SU-57 PCB',
    desc: 'A PCB shaped like an SU-57 that blinks and glows when it gets dark.',
    category: 'PCB',
    tech: ['KiCad', 'Art PCB'],
    repo: gh('SU-57_PCB'),
    link: { label: 'View in KiCanvas', href: 'https://kicanvas.org/?github=https%3A%2F%2Fgithub.com%2Fsouptik-samanta%2FSU-57_PCB' },
    stars: 3,
    year: '2025',
  },
  {
    title: 'Julius: a small LLM',
    desc: 'A GPT-style model I trained from scratch on Colab. It took six Google accounts and 18 hours of 3-hour GPU slots. Published on Hugging Face.',
    category: 'AI',
    tech: ['PyTorch', 'Python', 'Hugging Face'],
    repo: gh('llm'),
    link: { label: 'Try it', href: 'https://huggingface.co/spaces/souptik1/Julius_souptik' },
    stars: 3,
    year: '2024',
  },
  {
    title: 'BillGen',
    desc: 'Multi-theme bill and business card generator with three themes and smooth animations.',
    category: 'Software',
    tech: ['HTML', 'CSS', 'JavaScript'],
    repo: gh('BillGen'),
    link: { label: 'Live', href: 'https://bill-gen-eight.vercel.app' },
    stars: 2,
    year: '2025',
  },
  {
    title: 'Hack Club Reviewer Tools',
    desc: 'Small tools I built for reviewing Hack Club Arcade projects.',
    category: 'Software',
    tech: ['HTML', 'JavaScript'],
    repo: gh('for-reviewers'),
    link: { label: 'Live', href: 'https://souptik-samanta.github.io/Arcade-reviewers/' },
    stars: 6,
    year: '2024',
  },
];

export interface Event {
  title: string;
  kind: string;
  where: string;
  date: string;
  role: string;
  desc: string[];
  with: string;
  // captionLink turns one phrase of the caption into a link.
  img: { src: string; w: number; h: number; alt: string; caption: string; captionLink?: { text: string; href: string } }[];
  link?: { label: string; href: string };
  schedule?: { time: string; what: string }[];
  // Events with a slug get their own page at /events/<slug>; the home page shows only the summary and a few photos.
  slug?: string;
  summary?: string;
  previewCount?: number;
  // Photos (by src) for the fanned stack on the home page.
  stack?: string[];
}

// Who ran Haven Kolkata with me. Edit this list to change the names everywhere they appear.
export const havenCoOrganisers = ['Ritam Das', 'Flux'];

const joinNames = (names: string[]) =>
  names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;

export const events: Event[] = [
  {
    title: 'Haven Kolkata',
    slug: 'haven-kolkata',
    summary:
      'The first Haven Kolkata, a Hack Club game jam for 13–18 year olds. 46 people learned Godot, GitHub and itch.io in the morning, built a game in the afternoon and voted on the winners at the end.',
    previewCount: 2,
    stack: ['/img/haven-workshop.jpg', '/img/haven-souptik2.jpg', '/img/haven-selfie-big.jpg'],
    kind: 'Hack Club game jam',
    where: 'Kolkata, India',
    date: '15 Nov 2026',
    role: 'Co-organiser, operations & partnerships',
    desc: [
      'Haven is Hack Club’s series of in-person game jams for 13–18 year olds, run in cities around the world. I co-organised the first Haven Kolkata at AD 91 - The Art Cafe: one day, one room full of laptops, and a simple brief — build a game and ship it before the day ends. 46 people showed up.',
      'The morning was for learning: after a safety briefing we taught Godot, GitHub and itch.io from scratch, so everyone could build a game and publish it the same day. After a lunch buffet at the cafe, everyone built their own game through the afternoon. We closed with a vote and prizes: a keyboard for first place and mice for second and third.',
      'I handled operations and partnerships, which meant the venue, the food and keeping the day running. We planned to wrap at 6 pm and ended up running until 7.',
    ],
    with: joinNames(havenCoOrganisers),
    schedule: [
      { time: '9–10 am', what: 'Safety briefing' },
      { time: '10 am–1 pm', what: 'Workshops: Godot, GitHub and itch.io' },
      { time: '1–2 pm', what: 'Lunch buffet at AD 91 - The Art Cafe' },
      { time: '2–6 pm', what: 'Everyone builds a game' },
      { time: '6–7 pm', what: 'Voting and prizes (ran an hour over)' },
    ],
    img: [
      { src: '/img/haven-post.jpg', w: 1080, h: 1350, alt: 'Haven Kolkata poster: Souptik on the right, below a strip of three photos showing people building games, a group selfie and lunch', caption: 'Haven Kolkata, 15 Nov 2026' },
      { src: '/img/haven-souptik2.jpg', w: 1400, h: 789, alt: 'Souptik in glasses and a blue patterned shirt giving a thumbs up, with two other people, in front of the Haven Kolkata screen', caption: 'With two of the participants' },
      { src: '/img/haven-before.jpg', w: 1280, h: 963, alt: 'The empty venue room with rows of chairs and desks, before participants arrived', caption: 'The room before anyone arrived' },
      { src: '/img/haven-briefing.jpg', w: 1280, h: 963, alt: 'Participants seated at desks with laptops, facing two organisers speaking at the front of a bright room', caption: 'Morning briefing' },
      { src: '/img/haven-talk.jpg', w: 1400, h: 789, alt: 'The organisers presenting a slide about safety at the front of the room while participants watch', caption: 'The kick-off talk' },
      { src: '/img/haven-lunch-crew.jpg', w: 1400, h: 788, alt: 'Souptik in a blue patterned polo with three others, smiling for a selfie at the cafe', caption: 'Lunch break at AD 91 (I’m on the left)' },
      { src: '/img/haven-cheese.jpg', w: 963, h: 1280, alt: 'A participant at a blue cafe table pulling a slice of pizza, a long string of cheese stretching from it', caption: 'Lunch at AD 91, cheese pull included' },
      { src: '/img/haven-theme.jpg', w: 1400, h: 788, alt: 'A participant at a laptop in front of a big screen reading “The theme is…”', caption: 'The theme reveal' },
      { src: '/img/haven-workshop.jpg', w: 1400, h: 788, alt: 'A packed room of participants at laptops, facing a screen at the front', caption: 'A full room, laptops out' },
      { src: '/img/haven-team-slide.jpg', w: 1400, h: 788, alt: 'Two people at the front of the room under a slide reading “Say hi to the team!”', caption: 'Introducing the team' },
      { src: '/img/haven-room.jpg', w: 1400, h: 788, alt: 'A packed room of participants working on laptops under stage lighting', caption: 'Hacking underway' },
      { src: '/img/haven-team-floor.jpg', w: 1400, h: 788, alt: 'Four participants sitting on the floor with their laptops, building a game together', caption: 'A team building on the floor' },
      { src: '/img/haven-screen.jpg', w: 1400, h: 788, alt: 'A wall screen reading Hacking in Progress', caption: 'Hacking in progress' },
      { src: '/img/haven-snacks.jpg', w: 1400, h: 788, alt: 'Paper bags full of chips and snacks on the floor', caption: 'Snacks for the afternoon' },
      { src: '/img/haven-husky.jpg', w: 1280, h: 963, alt: 'A brown and white husky lying on a tiled floor with its lead trailing behind it', caption: 'A four-legged visitor at the venue' },
      { src: '/img/haven-roundup.jpg', w: 1400, h: 788, alt: 'An organiser in a blue jersey talking to a room of seated participants', caption: 'Rounding up the room before voting' },
      { src: '/img/haven-vote.jpg', w: 1400, h: 788, alt: 'An organiser at a laptop under a screen reading “Submit & vote for your favorite games” with a QR code, a boxed keyboard on the desk', caption: 'Submit and vote, with the prize keyboard on the desk' },
      { src: '/img/haven-selfie-big.jpg', w: 1400, h: 788, alt: 'A big group selfie of smiling participants and organisers making peace signs and thumbs up', caption: 'End-of-day group selfie' },
      { src: '/img/haven-group.jpg', w: 1400, h: 788, alt: 'A group selfie of smiling participants and organisers making peace signs', caption: 'One more for the road' },
      { src: '/img/haven-venue.jpg', w: 1400, h: 788, alt: 'The AD 91 building lit up with fairy lights at night', caption: 'AD 91 - The Art Cafe, our venue' },
      { src: '/img/haven-soup.jpg', w: 1280, h: 963, alt: 'Souptik in a blue floral shirt holding Soup, the round plush mascot of Hack Club Fallout, up to his face', caption: 'Soup with Soup (Soup is the mascot of Hack Club’s Fallout event)', captionLink: { text: 'Hack Club’s Fallout', href: 'https://fallout.hackclub.com/' } },
    ],
    link: { label: 'haven.hackclub.com/kolkata', href: 'https://haven.hackclub.com/kolkata' },
  },
  {
    title: 'Build Guild Kolkata',
    kind: 'Hack Club Blueprint hardware meetup',
    where: 'My Cube, Kolkata, India',
    date: '18 Apr 2026',
    role: 'Organiser',
    desc: [
      'A free one-day hardware meetup for 13–18 year olds, part of Hack Club Blueprint’s global Build Guilds week. Attendees learned electronics basics, took a project from breadboard to PCB, and showed it off to the room at the end.',
      'The day ran from a kick-off and a speed-run through electronics basics, through two build phases with a lunch break, to debugging, a project showcase and photos. It was funded by Hack Club, with GenXYZ, EasyEDA, JLCPCB and OSHWLab as partners.',
    ],
    with: 'Tap',
    img: [],
    link: { label: 'kolkata.souptik.me', href: 'https://kolkata.souptik.me/' },
  },
];

export const categories:('All' | Category)[] = ['All', 'PCB', '3D / Mechanical', 'Firmware', 'Software', 'AI'];

export const skillGroups = [
  { name: 'Hardware', items: ['KiCad', 'PCB design', 'STM32', 'ESP32', 'RP2040', 'LoRa', 'Soldering'] },
  { name: 'Mechanical', items: ['Fusion 360', '3D printing', 'CoreXY', 'Klipper', 'Enclosure design'] },
  { name: 'Software', items: ['TypeScript', 'JavaScript', 'React', 'Node.js', 'Express', 'Python', 'C / C++'] },
  { name: 'Learning', items: ['AI / ML', 'Cybersecurity', 'Low-level / embedded'] },
];

export const testimonials = [
  {
    name: 'Dr. Sebastian Rachska',
    role: 'AI/ML Professor',
    text: 'Delivered a complex payment integration ahead of schedule. His attention to detail and problem-solving skills are remarkable.',
  },
  {
    name: 'Manan Sharma',
    role: 'Developer',
    text: "Souptik's PCB skills are exceptional, great innovator.",
  },
];
