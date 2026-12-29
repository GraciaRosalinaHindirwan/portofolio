import type { ProjectItem } from '../projectsData';
import { TECH_ICONS } from './techIcons';

import owhcCover from '../../assets/projects/owhcCover.webp';
import owhcLogo from '../../assets/projects/owhc.webp';
import owhcScreen1 from '../../assets/projects/owhc1.webp';
import owhcScreen2 from '../../assets/projects/owhc2.webp';
import owhcScreen3 from '../../assets/projects/owhc3.webp';

import plotifyLogo from '../../assets/projects/plotify.svg';
import plotifyCover from '../../assets/projects/plotifyCover.webp';
import plotifyScreen2 from '../../assets/projects/plotify2.webp';
import plotifyScreen3 from '../../assets/projects/plotify3.webp';

import ppatkLogo from '../../assets/projects/ppatk.svg';
import ppatkCover from '../../assets/projects/ppatk_cover.webp';
import ppatkScreen2 from '../../assets/projects/ppatkScreen2.webp';
import ppatkScreen3 from '../../assets/projects/ppatkScreen3.webp';

import studypalLogo from '../../assets/projects/studypal.webp';
import studypalCover  from '../../assets/projects/studypalCover.webp';
import studypalScreen1  from '../../assets/projects/studypalScreen1.webp';
import studypalScreen2  from '../../assets/projects/studypalScreen2.webp';
import studypalScreen3  from '../../assets/projects/studypalScreen3.webp';




export const fullstackProjects: ProjectItem[] = [
  {
    id: 'FS01',
    title: 'One World Help Care',
    role: 'Fullstack Developer',
    team: '3 Person Team',
    year: '2025',
    tag: 'Fullstack',
    description:
      'One World Help Care (OWHC) is a web-based non-profit crowdfunding platform developed in a three-person team to connect communities with meaningful causes. It streamlines fundraising across diverse categories including natural disaster relief, healthcare assistance, and small business support through an accessible digital platform.',
    coverGradient: 'from-[#13193D] via-[#2B2D6E] to-[#8E549E]',
    image: owhcCover,
    screenshots: [owhcScreen1, owhcScreen2, owhcScreen3],
    logo: owhcLogo,
    problem:
      'Many urgent causes whether victims of natural disasters, patients needing critical medical care, or struggling small businesses—often fail to gain timely financial support because fundraising efforts are scattered across informal channels. Potential donors frequently face a lack of centralized visibility, unclear campaign categorization, and cumbersome donation processes, which creates friction and reduces trust when they want to contribute to specific causes.',
    solution:
      'To bridge this gap, we built One World Help Care (OWHC) as a centralized, user-friendly crowdfunding web application. As the UI/UX Designer, Frontend Slicer, and Database Architect, I led the end-to-end visual design, translated the layouts into responsive web interfaces through clean web slicing, and designed the relational database schema to reliably manage campaigns, categories, and donor transactions. The resulting platform organizes initiatives into clear categories such as disaster relief, healthcare, and small businesses allowing donors to easily explore verified causes and contribute seamlessly.',
    techStack: [
      TECH_ICONS.html,
      TECH_ICONS.css,
      TECH_ICONS.js,
      TECH_ICONS.php,
      TECH_ICONS.mysql,
    ],
    links: [
      {
        label: 'Github Repository',
        url: 'https://github.com/GraciaRosalinaHindirwan/PJ_PWD.git',
        icon: 'github',
      },
    ],
  },
  {
    id: 'FS02',
    title: 'Plotify',
    role: 'Fullstack Developer',
    team: '2 Person Team',
    year: '2026',
    tag: 'Fullstack',
    description:
      'Plotify is a web-based property marketplace platform developed in a two-person team that allows users to list, search, negotiate, and buy or sell properties online in a structured and user-friendly system. Designed to streamline real estate transactions, the platform connects property owners and prospective buyers within a single centralized digital environment.',
    coverGradient: 'from-[#181D47] via-[#32296B] to-[#7850A8]',
    problem:
      'Property transactions are often slowed down by fragmented listing channels, unstructured property details, and disorganized back-and-forth price negotiations between buyers and sellers. Without a centralized platform that supports both clear property discovery and direct negotiation workflows, buyers struggle to compare listings reliably while sellers face friction in managing inquiries and offers.',
    solution:
      'Together with my teammate, I built Plotify as an end-to-end web property marketplace featuring structured property listings, intuitive search and filtering, and a built-in online negotiation system. The platform guides users seamlessly from discovering properties to submitting offers and closing deals within one cohesive, easy-to-navigate interface.',
    techStack: [TECH_ICONS.laravel, TECH_ICONS.mysql, TECH_ICONS.tailwind],
    links: [
      {
        label: 'Github Repository',
        url: 'https://github.com/GraciaRosalinaHindirwan/Plotify.git',
        icon: 'github',
      },
      {
        label: 'Figma Design',
        url: 'https://www.figma.com/design/BcXBEWPrzrKrapdzGIq90l/RKPL_Teori?node-id=103-47&t=758mRPWELCC0Ldl0-1',
        icon: 'figma',
      },
    ],
    logo: plotifyLogo,
    image: plotifyCover,
    screenshots: [plotifyCover, plotifyScreen2, plotifyScreen3],
  },
  {
    id: 'FS03',
    title: 'Website Magang dan Penelitian PPATK',
    role: 'Fullstack Developer',
    team: '2 Person Team',
    year: '2026',
    tag: 'Fullstack',
    description:
    'PPATK Internship and Research Portal is a full stack web platform redesigned and developed in a two person team for Pusat Pelaporan dan Analisis Transaksi Keuangan (PPATK). Built to streamline student internship and academic research applications, the system modernizes the end to end registration workflow from initial program discovery and document submission to administrative verification.', 
    problem: 
    'The previous internship and research registration process suffered from an outdated user interface, unclear application guidelines, and fragmented data handling. Prospective applicants often faced confusion regarding required documents and submission steps, while administrators lacked a modernized, well structured database system to manage applicant records and review statuses efficiently.', 
    solution: 
    'Together with my teammate, I handled the full lifecycle redesign and development of the PPATK Internship and Research Portal, covering UI/UX design, frontend web slicing, and relational database architecture. We crafted a clean, trustworthy institutional interface paired with responsive web pages and a normalized database structure, making it seamless for applicants to submit their internship or research proposals while enabling staff to track and manage applications reliably.', 
    coverGradient: 'from-[#181D47] via-[#32296B] to-[#7850A8]',
    techStack: [TECH_ICONS.laravel, TECH_ICONS.mysql, TECH_ICONS.tailwind, TECH_ICONS.php, TECH_ICONS.html, TECH_ICONS.js],
    logo: ppatkLogo,
    image: ppatkCover,
    screenshots: [ppatkCover, ppatkScreen2, ppatkScreen3],
  },
  {
    id: 'FS04',
    title: 'Studypal Website',
    role: 'Fullstack Developer',
    year: '2026', 
    tag: 'Fullstack',
    description: 
    'StudyPal is a web based task management and note taking application designed to help college students and everyday users organize coursework, assignments, and personal schedules from a desktop workspace. Originally created for tracking academic deadlines, the platform has evolved into a versatile all purpose productivity web app for managing structured to do lists and detailed notes in one place.', 
    problem: 
    'Managing extensive lecture notes, multi step assignments, and personal schedules across cluttered browser tabs or rigid desktop tools often leads to scattered information and missed deadlines. Users need a clean, spacious workspace where they can write detailed notes and organize their daily to do lists without getting overwhelmed by complex enterprise project management software.', 
    solution:
    'Built StudyPal as a clean, responsive web application that brings together structured task tracking and flexible note taking in a distraction free browser interface. Taking advantage of a wider desktop layout, the platform makes it effortless for students and general users to draft notes, categorize tasks, and monitor upcoming deadlines seamlessly.',
    coverGradient: 'from-[#181D47] via-[#32296B] to-[#7850A8]',
    techStack: [TECH_ICONS.php, TECH_ICONS.html, TECH_ICONS.tailwind, TECH_ICONS.html, TECH_ICONS.tailwind], 
    links: [
      {
        label: 'Github Repository',
        url: 'https://github.com/GraciaRosalinaHindirwan/studypal.git',
        icon: 'github',
      },
      {
        label: 'Figma Design',
        url: 'https://www.figma.com/design/98tbJ9LZT1N0cLMk9MMsXf/Studypal-Webiste?node-id=0-1&t=s8zuc1f8ve2n3obi-1',
        icon: 'figma',
      },
    ],
    logo: studypalLogo, 
    image: studypalCover, 
    screenshots: [studypalScreen1, studypalScreen2, studypalScreen3],
  },
];
