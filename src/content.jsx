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
        Older users open the NHS App to read things and rarely to do things; <b>9 of 10</b> went outside it to get
        health tasks done.
      </>
    ),
    findingText: 'Older users open the NHS App to read things and rarely to do things; 9 of 10 went outside it to get health tasks done.',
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
    title: 'Who Knows You?',
    status: null,
    year: '2025',
    text: 'A PS1-style avatar that shows what 12 apps know about you, from your own data exports. Cards link one app to another, and everything runs offline on your own computer.',
    links: [
      { label: 'Case study', href: '/work/who-knows-you' },
      { label: 'Source on GitHub', href: 'https://github.com/Abel4773/who-knows-you' },
    ],
  },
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
    text: 'My previous site: a retro command-line portfolio with typed commands, tabs and easter eggs. I’ve left it as it was.',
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
   Photos are square 800px crops centred on the nose, in public/faces; chart n uses face-n.jpg. */
const GROUPS = [
  {
    h: 'Research',
    note: 'How I find out what is actually going on.',
    skills: [
      ['Interviews', 0.95, 'Interviews: the start of every project.'],
      ['Usability testing', 0.85, 'Usability testing: watching people use the thing.'],
      ['Card sorts', 0.55, 'Card sorts: for structure and naming.'],
      ['Stakeholder analysis', 0.7, 'Stakeholder analysis: who is affected, who decides.'],
      ['Value analysis', 0.6, 'Value analysis: who wins, who pays.'],
      ['Thematic analysis', 0.85, 'Thematic analysis, in f4analyse and FigJam.'],
    ],
  },
  {
    h: 'Interface design',
    note: 'Screens, and the systems behind them.',
    skills: [
      ['Figma', 0.95, 'Figma: interfaces, flows and prototypes.'],
      ['Wireframing', 0.8, 'Wireframing: structure before style.'],
      ['Design systems', 0.65, 'Design systems: tokens, components, documentation.'],
      ['Illustrator', 0.55, 'Adobe Illustrator.'],
      ['Photoshop', 0.6, 'Adobe Photoshop.'],
      ['Adobe XD', 0.45, 'Adobe XD.'],
    ],
  },
  {
    h: 'Making',
    note: 'Objects you can hold, measure and break.',
    skills: [
      ['Parametric CAD', 0.8, 'Parametric CAD in Fusion.'],
      ['BS 8888 drawings', 0.55, 'Technical drawings to BS 8888.'],
      ['FDM printing', 0.85, 'FDM prototyping on a Bambu X1C.'],
      ['Physical prototyping', 0.75, 'Physical prototypes: print, fit, fix, reprint.'],
      ['Test planning', 0.5, 'Planned physical testing for hardware prototypes.'],
    ],
  },
  {
    h: 'Front end and creative code',
    note: 'Interfaces that move.',
    skills: [
      ['React', 1.0, 'React: this site, and the visualiser.'],
      ['Vite', 0.85, 'Vite: builds, multi-page sites, subpath deploys.'],
      ['Three.js', 0.7, 'Three.js: real-time 3D in the browser.'],
      ['WebGL / GLSL', 0.6, 'WebGL and GLSL shaders.'],
      ['Web Audio', 0.65, 'Web Audio API: live frequency analysis.'],
      ['Tailwind', 0.6, 'Tailwind CSS.'],
    ],
  },
  {
    h: 'Data and visualisation',
    note: 'Numbers, tested and then drawn.',
    skills: [
      ['pandas', 0.85, 'pandas: cleaning and shaping data.'],
      ['SciPy', 0.7, 'SciPy: statistical tests.'],
      ['statsmodels', 0.65, 'statsmodels: regression and models.'],
      ['D3', 0.7, 'D3: custom data visualisation.'],
      ['Plotly', 0.55, 'Plotly: interactive charts.'],
      ['Chart.js', 0.5, 'Chart.js: quick dashboards.'],
    ],
  },
  {
    h: 'Back end and tooling',
    note: 'The plumbing behind it.',
    skills: [
      ['Python', 0.85, 'Python: analysis, scripts and small services.'],
      ['Node.js', 0.7, 'Node.js.'],
      ['Flask', 0.5, 'Flask: lightweight Python web apps.'],
      ['REST APIs', 0.75, 'REST APIs: Spotify, Last.fm, OpenWeather and more.'],
      ['Git / GitHub', 0.9, 'Git and GitHub, for everything.'],
      ['PowerShell', 0.65, 'PowerShell: automation on Windows.'],
    ],
  },
  {
    h: 'Security and forensics',
    note: 'Looking for the failure first.',
    skills: [
      ['Microsoft Sentinel', 0.75, 'Microsoft Sentinel: SIEM detections and workbooks.'],
      ['KQL', 0.75, 'KQL: querying logs at scale.'],
      ['Azure Monitor', 0.6, 'Azure Monitor: cloud telemetry.'],
      ['Wireshark', 0.65, 'Wireshark: reading the network.'],
      ['Autopsy', 0.6, 'Autopsy: disk forensics.'],
      ['Nessus', 0.5, 'Nessus: vulnerability scanning.'],
    ],
  },
  {
    h: 'Standards I work to',
    note: 'The rulebooks I check my work against.',
    skills: [
      ['WCAG 2.2 AA', 0.85, 'WCAG 2.2 AA: accessible by default.'],
      ['ISO 9241‑210', 0.7, 'ISO 9241-210: human-centred design.'],
      ['NIST SP 800‑86', 0.65, 'NIST SP 800-86: forensics in incident response.'],
      ['ISO/IEC 27037', 0.55, 'ISO/IEC 27037: collecting and preserving evidence.'],
      ['MITRE ATT&CK', 0.7, 'MITRE ATT&CK: mapping detections to techniques.'],
      ['Core Web Vitals', 0.6, 'Core Web Vitals: fast pages.'],
    ],
  },
];

export const SKILL_FACES = GROUPS.map((g, i) => ({
  ...g,
  face: { src: `/faces/face-${i + 1}.jpg`, cx: 400, cy: 400, r: 380 },
  skills: g.skills.map(([k, v, d]) => ({ k, v, d })),
}));
