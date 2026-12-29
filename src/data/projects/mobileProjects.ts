import type { ProjectItem } from '../projectsData';
import { TECH_ICONS } from './techIcons';

import wayloIcon from '../../assets/projects/Waylo.svg';
import wayloCover from '../../assets/projects/waylo.webp';
import studypalIcon from '../../assets/projects/studypal.svg';
import studypalCover from '../../assets/projects/studypal_app.webp';
import studypalPreview from '../../assets/projects/studypal_preview.webp';
import rickmortyIcon from '../../assets/projects/rickMorty.svg';
import rickmortyCover from '../../assets/projects/RM.webp';
import rickmortyPreview from '../../assets/projects/RM_preview.webp';

export const mobileProjects: ProjectItem[] = [
  {
    id: 'M01',
    title: 'WAYLO',
    role: 'Mobile Developer',
    team: '3-person Team',
    year: '2026',
    tag: 'Mobile',
    image: wayloCover,
    logo: wayloIcon,
    screenshots: [wayloCover],
    description:
      'WAYLO is a mobile travel companion application developed in a three person team specifically tailored for travelers exploring destinations across China. Integrating Large Language Model (LLM) AI capabilities with filter based search, the app helps tourists discover curated locations, plan itineraries, and access essential travel utilities in one unified mobile experience.',
    coverGradient: 'from-[#1B1F4B] via-[#3A286B] to-[#6C4AB6]',
    problem:
      'Traveling across China often presents unique challenges for international visitors, including language barriers, scattered destination information, and difficulty finding places tailored to specific travel preferences. On top of discovery hurdles, travelers frequently have to switch between multiple apps just to check local time differences and convert currencies while planning their trips.',
    solution:
      'Together with my team, I built WAYLO to simplify travel discovery in China through AI powered LLM recommendations and structured filter based search. I specifically developed the Destination Section, building the Explore page, detailed destination views, and integrated timezone and currency converter tools so travelers can discover relevant spots and manage practical travel calculations seamlessly within a single app.',
    techStack: [TECH_ICONS.flutter, TECH_ICONS.hive, TECH_ICONS.supabase],
    links: [
      {
        label: 'Github Repository',
        url: 'https://github.com/GraciaRosalinaHindirwan/waylo.git',
        icon: 'github',
      },
      {
        label: 'Figma Design',
        url: 'https://www.figma.com/design/L3h9JOUGJLaVMWP1O9DQPX/TA-Mobile?node-id=1-44&t=z218NZVEWZgeM45J-1', 
        icon: 'figma',
      }
    ],
  },
  {
    id: 'M02',
    title: 'StudyPal',
    role: 'Mobile Developer',
    year: '2026',
    tag: 'Mobile',
    image: studypalCover,
    logo: studypalIcon,
    screenshots: [studypalPreview],
    description: 
    'StudyPal is a mobile task management and note taking application designed to help college students organize lecture notes, coursework, and daily activities right from their smartphones. Enhanced with interactive map location tagging and automated notification reminders, the app serves as a versatile everyday productivity companion for managing schedules, places, and to do lists on the go.',
    coverGradient: 'from-[#13193D] via-[#2B2D6E] to-[#7B52AB]',
    problem: 
    'Students frequently miss assignment deadlines, forget scheduled activities, or lose track of location specific tasks when relying on static checklists and scattered notes. Without timely alerts and contextual location details attached to their tasks, staying punctual and organized across busy campus routines and daily errands becomes challenging.',
    solution:
    'Built StudyPal as an intuitive mobile application that combines flexible note taking and to do list management with built in map integration and smart notification reminders. Users can pin specific locations directly onto their tasks or notes and schedule timely push notifications, ensuring they never miss a deadline, class, or important destination throughout their day.',
    team: '2-Person Team',
    techStack: [TECH_ICONS.flutter, TECH_ICONS.hive],
    links: [
      {
        label: 'Github Repository',
        url: 'https://github.com/GraciaRosalinaHindirwan/studypal_app.git',
        icon: 'github',
      },
      {
        label: 'Figma Design',
        url: 'https://www.figma.com/design/lGGYYUZdOq44AuXnh9ztjh/StudyPal-Mobile-Ver?node-id=0-1&t=q2AjDGg5x6b4zoIc-1', 
        icon: 'figma',
      },
    ],
  },
  {
    id: 'M03',
    title: 'Rick and Morty Fanpage',
    role: 'Mobile Developer',
    year: '2026',
    tag: 'Mobile',
    image: rickmortyCover,
    logo: rickmortyIcon,
    screenshots: [rickmortyPreview],
    description: 
    'Rick and Morty Explorer is a mobile application built to browse and explore character profiles, episodes, and universe details from the Rick and Morty series. Powered by live REST API integration paired with local Hive database caching, the app delivers fast, reliable access to series data even when offline.',
    coverGradient: 'from-[#13193D] via-[#2B2D6E] to-[#7B52AB]',
    problem: 
    'Repeatedly fetching character and episode information directly from external APIs can lead to slow loading times, unnecessary network usage, and an unusable app experience whenever internet connectivity drops. Fans exploring large character catalogs need quick data retrieval alongside persistent local storage to save and access information smoothly.',
    solution:
    'Built Rick and Morty Explorer by integrating the public Rick and Morty API with Hive, a lightweight and fast local NoSQL database. The application fetches live character and episode data cleanly while caching records locally in Hive, ensuring instant load times, smooth browsing, and seamless offline access across sessions.',
    techStack: [TECH_ICONS.flutter],
    links: [
      {
        label: 'Github Repository',
        url: 'https://github.com/GraciaRosalinaHindirwan/124240080_Latres.git',
        icon: 'github',
      },
      {
        label: 'Figma Design',
        url: 'https://www.figma.com/design/TUrvIBQiHym9Tjd5kwVq14/Rick-and-Morty?node-id=5-92&t=1CCaiIIWHkDWn5Yi-1',
        icon: 'figma',
      }
    ],
  },
];
