export type ProjectDomain = 'hardware' | 'software'

export interface SchematicReference {
  designator: string
  part: string
  role: string
}

export interface ProjectItem {
  id: string
  title: string
  subtitle?: string
  domain: ProjectDomain
  domainLabel: string
  featured?: boolean
  image?: {
    src: string
    alt: string
    caption: string
    surface: 'schematic' | 'cad'
  }
  tags: string[]
  summary: string
  repoUrl?: string
  caseStudy: {
    problem: string
    designDecisions: string[]
    result: string
    schematicRefs?: SchematicReference[]
  }
}

export interface SkillGroup {
  category: string
  items: {
    name: string
    detail?: string
  }[]
}

export const PROFILE = {
  name: 'Aadil Habib Sattar',
  initials: 'AHS',
  subtitle: 'Electrical Engineering @ University of Toronto (PEY Co-op, Class of 2031)',
  focus:
    'Focused on hardware, PCB design, embedded systems, and practical engineering builds.',
  quickStack: ['KiCad', 'Arduino', 'Onshape', 'Python', 'C', 'JavaScript'],
  links: {
    resume: '/assets/Aadil_Resume.pdf',
    github: 'https://github.com/aadilhabibsattar',
    linkedin: 'https://www.linkedin.com/in/aadil-habib-sattar-64389732b/',
    email: 'mailto:aadilhabibsattar@gmail.com',
    emailDisplay: 'aadilhabibsattar@gmail.com',
  },
} as const

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rsx-battery-display',
    title: 'Rover Battery-Charge Display Board (RSX — U of T)',
    subtitle: 'Robotics for Space Exploration · Electrical Sub-Team',
    domain: 'hardware',
    domainLabel: 'Hardware · PCB Schematic',
    featured: true,
    image: {
      src: '/assets/rsx_battery_display_schematic.png',
      alt: 'KiCad schematic for the RSX rover battery-charge display board showing Arduino Nano Every A1, 16-pin LCD header J1, contrast potentiometer RV1, and +5V/GND screw terminal J2',
      caption:
        'KiCad schematic — Arduino Nano Every (A1) driving Newhaven NHD-0216K1Z via 16-pin header (J1), contrast trim pot (RV1), and +5V/GND screw terminal (J2).',
      surface: 'schematic',
    },
    tags: ['KiCad', 'Arduino Nano Every', '16x2 LCD', 'BMS Interface'],
    summary:
      'Collaborated in a team of 3 on the Robotics for Space Exploration (RSX) electrical team to design a rover battery-charge display board around a Newhaven NHD-0216K1Z transflective 16x2 character LCD for sunlight readability. Drew the KiCad schematic interfacing the LCD, contrast potentiometer (RV1), +5V/GND screw terminal (J2), and an Arduino Nano Every to convert the BMS analog charge signal into a visible charge percentage.',
    caseStudy: {
      problem:
        'Field testing a rover outdoors requires an at-a-glance battery-charge readout that stays readable in direct sunlight and cleanly translates an analog Battery Management System (BMS) charge signal into a live percentage.',
      designDecisions: [
        'Selected the Newhaven NHD-0216K1Z transflective 16x2 character LCD so the display maintains high legibility under bright outdoor lighting.',
        'Wired the 16-pin LCD header (J1) to an Arduino Nano Every (A1) in 4-bit parallel data mode (D4–D7 on pins 11–14, RS on D2, E on D3, RW tied to GND), conserving GPIO while keeping analog pins free for the BMS signal.',
        'Added a contrast potentiometer (RV1) on LCD pin 3 and a 2-pin +5V/GND screw terminal (J2) with KiCad power flags and explicit no-connect markers for clean ERC verification.',
      ],
      result:
        'Delivered a peer-reviewed KiCad schematic within a 3-person RSX electrical team, defining the power entry, contrast tuning, and microcontroller-to-LCD interface for the rover battery readout.',
      schematicRefs: [
        {
          designator: 'A1',
          part: 'Arduino_Nano_Every',
          role: 'Reads analog BMS charge signal and drives LCD over 4-bit bus (D2–D7)',
        },
        {
          designator: 'J1',
          part: 'Conn_01x16_Pin',
          role: '16-pin header to Newhaven NHD-0216K1Z transflective 16x2 LCD',
        },
        {
          designator: 'RV1',
          part: 'R_Potentiometer',
          role: 'Contrast adjustment wiper connected to LCD pin 3 (VO)',
        },
        {
          designator: 'J2',
          part: 'Screw_Terminal_01x02',
          role: '+5V / GND board power entry terminal with PWR_FLAG annotation',
        },
      ],
    },
  },
  {
    id: 'gear-cad-exercise',
    title: '3D CAD Modeling — Gear Exercise',
    subtitle: 'Parametric Mechanical Modeling',
    domain: 'hardware',
    domainLabel: 'CAD · Mechanical',
    image: {
      src: '/assets/gear-cad-exercise.png',
      alt: 'Isometric 3D CAD render of a spoked spur gear with a keyed central bore modeled in Onshape',
      caption:
        'Spoked spur gear with radial weight-reduction cutouts and keyed shaft bore modeled in Onshape.',
      surface: 'cad',
    },
    tags: ['Onshape', 'CAD'],
    summary: 'Mechanical part modeling practice in Onshape.',
    caseStudy: {
      problem:
        'Build practical fluency in parametric 3D CAD workflows for mechanical enclosures, mounts, and drivetrain components that pair with electrical hardware.',
      designDecisions: [
        'Modeled the gear geometry in Onshape using fully constrained sketches, symmetric extrusions, and circular feature patterns for uniform tooth spacing and 8 radial spokes.',
        'Incorporated a keyed central bore and stepped hub shoulder to practice functional shaft-fit geometry and clean feature-tree organization.',
      ],
      result:
        'Produced a clean, parameterized spur gear model demonstrating repeatable sketching, patterning, and mechanical feature design in Onshape.',
    },
  },
  {
    id: 'aci-hr-chatbot',
    title: 'ACI Pharmaceuticals — HR AI Chatbot & Data Analysis',
    subtitle: 'July 2025 Intern',
    domain: 'software',
    domainLabel: 'Experience · Data & AI',
    tags: ['Python', 'Pandas', 'Matplotlib', 'AI Automation'],
    summary:
      'Configured and deployed an AI chatbot for routine HR queries (~8 hrs/week saved across 30+ staff) and analyzed 200+ employee feedback responses into 5 key trend visualizations.',
    caseStudy: {
      problem:
        'HR staff spent recurring hours answering routine policy and operational questions while 200+ employee feedback responses remained unaggregated for leadership review.',
      designDecisions: [
        'Configured and deployed an AI chatbot scoped to routine HR queries so employees could self-serve common questions without waiting on manual responses.',
        'Built a Python analysis pipeline using Pandas and Matplotlib to clean, categorize, and plot patterns across 200+ employee feedback entries.',
      ],
      result:
        'Saved approximately 8 hours per week across 30+ staff members and delivered 5 clear trend visualizations highlighting actionable themes from employee feedback.',
    },
  },
  {
    id: 'weather-app',
    title: 'Weather App',
    subtitle: 'Web Application',
    domain: 'software',
    domainLabel: 'Software · Web',
    tags: ['JavaScript', 'HTML/CSS', 'Webpack', 'Visual Crossing API'],
    summary:
      'Real-time weather and forecast web app bundled with Webpack and deployed via GitHub Pages.',
    repoUrl: 'https://github.com/aadilhabibsattar/weather-app',
    caseStudy: {
      problem:
        'Fetch, normalize, and display live weather conditions and multi-day forecasts cleanly without bloated frameworks.',
      designDecisions: [
        'Integrated asynchronous fetches against the Visual Crossing API with error handling for invalid locations and network failures.',
        'Structured modular JavaScript and CSS assets bundled through Webpack for fast static delivery on GitHub Pages.',
      ],
      result:
        'Shipped a responsive, fast-loading weather and forecast client with clean module separation and automated static bundling.',
    },
  },
  {
    id: 'knights-travails',
    title: "Knight's Travails & Data Structures",
    subtitle: 'Algorithms & CS Foundations',
    domain: 'software',
    domainLabel: 'Software · Algorithms',
    tags: ['JavaScript', 'BFS', 'Algorithms'],
    summary:
      'Breadth-first search shortest-path solver on an 8x8 board alongside from-scratch implementations of linked lists, hash maps, BSTs, and graphs.',
    repoUrl: 'https://github.com/aadilhabibsattar/knights-travails',
    caseStudy: {
      problem:
        'Compute the minimum sequence of legal knight moves between any two squares on an 8x8 chessboard while solidifying low-level data structure mechanics.',
      designDecisions: [
        'Modeled board squares as graph vertices and applied Breadth-First Search (BFS) with visited-state tracking and parent pointers to guarantee shortest-path optimality.',
        'Implemented core data structures from scratch—linked lists, hash maps, binary search trees, and graphs—without relying on library abstractions.',
      ],
      result:
        'Verified optimal shortest-path traversal across all board coordinates and built a reusable suite of foundational data structure implementations.',
    },
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Hardware & Design',
    items: [
      { name: 'KiCad', detail: 'PCB schematic design' },
      { name: 'Onshape', detail: 'CAD modeling' },
      { name: 'Arduino', detail: 'Breadboard prototyping with sensors & motors' },
    ],
  },
  {
    category: 'Languages',
    items: [
      { name: 'Python' },
      { name: 'C' },
      { name: 'JavaScript' },
      { name: 'HTML / CSS' },
    ],
  },
  {
    category: 'Libraries & Tools',
    items: [
      { name: 'Pandas' },
      { name: 'NumPy' },
      { name: 'Matplotlib' },
      { name: 'Webpack' },
      { name: 'Figma' },
    ],
  },
]

export const EDUCATION = [
  {
    institution: 'University of Toronto',
    credential: 'B.A.Sc. in Electrical Engineering, PEY Co-op',
    period: '2026–2031',
    detail: 'First-year Electrical Engineering student pursuing hardware, PCB design, and embedded systems.',
  },
  {
    institution: 'Scholastica, Mirpur Campus',
    credential: 'Graduated 2026',
    period: '2026',
    detail: 'A Levels: A in Mathematics, Physics, and Chemistry (96% average).',
  },
] as const

export const LEADERSHIP_AND_CERTS = [
  {
    title: 'Head of Academics — Programming Club Tech Summit',
    period: '2025',
    detail: 'Led academic programming and technical event coordination for 300+ participants.',
  },
  {
    title: 'Python Coding Competition Winner',
    period: '2023',
    detail: 'First place in competitive Python problem-solving.',
  },
  {
    title: 'Certifications',
    period: 'Completed',
    detail: 'freeCodeCamp (Data Analysis with Python) · Udemy (Python Games, Data Structures & Algorithms).',
  },
] as const
