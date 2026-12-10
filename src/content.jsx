export const CONTACT = {
  email: 'habtuabel@proton.me',
  linkedin: 'https://www.linkedin.com/in/abelhb',
  github: 'https://github.com/Abel4773',
  cv: '/resume.pdf',
};

export const HIRE_MAILTO =
  'mailto:habtuabel@proton.me?subject=' +
  encodeURIComponent('I want to hire you (so badly)') +
  '&body=' +
  encodeURIComponent("Hi Abel,\n\nThe spiral worked. I'd like to talk about...\n\n");

// Featured MSc projects, newest work first. Each has an interactive page at /work/<slug>.
export const PROJECTS = [
  {
    slug: 'tool-trailer',
    code: 'DEP',
    title: 'Technician Tool Trailer',
    meta: 'Design engineering · Solo · Imperial, autumn 2026',
    finding: (
      <>
        One tool case that tows, climbs stairs and is worn. A printed prototype showed the lock hole was{' '}
        <b>13° off</b>; moving it gave <b>10/10 one-motion locks</b>.
      </>
    ),
    findingText:
      'One tool case that tows, climbs stairs and is worn. A printed prototype showed the lock hole was 13° off; moving it gave 10/10 one-motion locks.',
    spin: 0,
  },
  {
    slug: 'nhs-app',
    code: 'FTRM',
    title: 'The NHS App, aged 65+',
    meta: 'Usability research · Group · Imperial, autumn 2026',
    finding: (
      <>
        Older users treat the NHS App as an inbox, not a tool: <b>9 of 10</b> went outside it to get health tasks
        done.
      </>
    ),
    findingText: 'Older users treat the NHS App as an inbox, not a tool: 9 of 10 went outside it to get health tasks done.',
    spin: 60,
  },
  {
    slug: 'crash-data',
    code: 'REDI',
    title: 'Who gets your crash data?',
    meta: 'Values research · Group · Imperial, autumn 2026',
    finding: (
      <>
        Road users back sharing that helps them <b>in the moment</b>, and want everything else anonymous, minimal and
        short-lived.
      </>
    ),
    findingText:
      'Road users back sharing that helps them in the moment, and want everything else anonymous, minimal and short-lived.',
    spin: 120,
  },
  {
    slug: 'happy-songs',
    code: 'STATS',
    title: 'Do happy songs win?',
    meta: 'Inferential statistics · Individual · Imperial, autumn 2026',
    finding: (
      <>
        Across 176,773 tracks, positive-sounding songs were more popular by <b>under one point</b>: significant, and
        negligible (d = 0.043).
      </>
    ),
    findingText:
      'Across 176,773 tracks, positive-sounding songs were more popular by under one point: significant, and negligible (d = 0.043).',
    spin: 180,
  },
];

export const ARCHIVE = [
  {
    title: 'Spotify Particle Visualizer',
    status: 'Live',
    year: '2025',
    text: 'Audio-reactive visuals driven by whatever you play. Version 1 was a custom WebGL engine; version 2 moved to Butterchurn so it runs on ordinary laptops. Try it with your microphone, no account needed.',
    links: [
      { label: 'Case study and live demo', href: '/work/spotify-visualizer' },
      { label: 'Source on GitHub', href: 'https://github.com/Abel4773/Spotify-visualizer' },
    ],
  },
  {
    title: 'Weather–Scrobble Mapper',
    status: 'In development',
    year: '2025–',
    text: 'A 3D globe that sets Last.fm listening history against local weather, to ask whether the sky changes what people play.',
    links: [{ label: 'Case study', href: '/terminal/' }],
  },
  {
    title: 'Digital Forensics Toolkit',
    status: null,
    year: '2023–24',
    text: 'Enriched Microsoft Sentinel logs with location and host context, mapped brute-force attempts, and automated patching, following NIST SP 800-86 evidence handling.',
    links: [{ label: 'Case study', href: '/terminal/' }],
  },
  {
    title: 'The terminal portfolio',
    status: 'Retired, still running',
    year: '2025',
    text: 'My previous site: a retro command-line portfolio with typed commands, tabs and easter eggs. It is kept as it was.',
    links: [{ label: 'Open the terminal', href: '/terminal/' }],
  },
];

export const FACTS = [
  { k: 'MSc Design with Behaviour Science', v: 'Imperial College London, in progress' },
  { k: 'BSc Cybersecurity & Digital Forensics', v: 'First Class Honours' },
  { k: 'Data centre engineer, Akamai', v: 'Three years keeping critical infrastructure running' },
  { k: 'Freelance web developer', v: 'Designing and shipping client sites since 2021' },
];

export const TOOLKIT = [
  {
    h: 'Research and design',
    items: [
      'Interviews, usability testing, card sorts',
      'Stakeholder and value analysis',
      'Thematic analysis (f4analyse, FigJam)',
      'Figma, prototyping, design systems',
    ],
  },
  {
    h: 'Engineering and making',
    items: ['Fusion: parametric CAD, BS 8888 drawings', 'FDM prototyping (Bambu X1C)', 'Planned physical testing'],
  },
  {
    h: 'Code and data',
    items: [
      'React, Vite, Three.js, WebGL, D3',
      'Python: pandas, SciPy, statsmodels',
      'Sentinel, KQL, PowerShell, Wireshark',
    ],
  },
];

/* Skills drawn as faces (Home > What I work with). Each spoke is a skill; v (0.3 to 1.1)
   is how far the face is pulled along it: how much of my work leans on that skill.
   faces: photos for that chart (square 800px crops centred on the nose, in public/faces);
   the button under each chart steps through them. */
const face = (n) => ({ src: `/faces/face-${n}.jpg`, cx: 400, cy: 400, r: 380 });

export const SKILL_FACES = [
  {
    h: 'Research',
    note: 'How I find out what is actually going on.',
    faces: [face(1), face(4), face(7)],
    skills: [
      { k: 'Interviews', v: 0.95, d: 'Interviews: the start of every project.' },
      { k: 'Usability testing', v: 0.85, d: 'Usability testing: watching people use the thing.' },
      { k: 'Card sorts', v: 0.55, d: 'Card sorts: for structure and naming.' },
      { k: 'Stakeholder analysis', v: 0.7, d: 'Stakeholder and value analysis: who wins, who pays.' },
      { k: 'Thematic analysis', v: 0.85, d: 'Thematic analysis, in f4analyse and FigJam.' },
      { k: 'Test planning', v: 0.5, d: 'Planned physical testing for hardware prototypes.' },
    ],
  },
  {
    h: 'Design and making',
    note: 'Screens and objects.',
    faces: [face(2), face(5), face(8)],
    skills: [
      { k: 'Figma', v: 0.95, d: 'Figma: interfaces and flows.' },
      { k: 'Prototyping', v: 0.85, d: 'Prototyping, on screen and in plastic.' },
      { k: 'Design systems', v: 0.65, d: 'Design systems: tokens, components, documentation.' },
      { k: 'Parametric CAD', v: 0.75, d: 'Parametric CAD in Fusion.' },
      { k: 'BS 8888 drawings', v: 0.5, d: 'Technical drawings to BS 8888.' },
      { k: 'FDM printing', v: 0.8, d: 'FDM prototyping on a Bambu X1C.' },
    ],
  },
  {
    h: 'Code and data',
    note: 'Building it, measuring it, keeping it safe.',
    faces: [face(3), face(6)],
    skills: [
      { k: 'React / Vite', v: 1.0, d: 'React and Vite: this site, and the visualiser.' },
      { k: 'Three.js / WebGL', v: 0.7, d: 'Three.js and WebGL: real-time graphics.' },
      { k: 'D3', v: 0.6, d: 'D3: data visualisation.' },
      { k: 'Python stats', v: 0.8, d: 'Python: pandas, SciPy, statsmodels.' },
      { k: 'Sentinel / KQL', v: 0.65, d: 'Microsoft Sentinel and KQL: security monitoring.' },
      { k: 'PowerShell / Wireshark', v: 0.55, d: 'PowerShell and Wireshark: systems and networks.' },
    ],
  },
];
