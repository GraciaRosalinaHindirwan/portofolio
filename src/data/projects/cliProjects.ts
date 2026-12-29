import type { ProjectItem } from '../projectsData';
import { TECH_ICONS } from './techIcons';

import gugeomenCover from '../../assets/projects/gugeomen.webp';
import rockPaperScissors from '../../assets/projects/python.webp';

export const cliProjects: ProjectItem[] = [
  {
    id: 'CLI01',
    title: 'GuGeomen',
    role: 'Software Developer',
    team: '2-person Team',
    year: '2025',
    tag: 'CLI',
    image: gugeomenCover,
    description:
      'GuGeomen is a C++ command-line interface (CLI) employee management and payroll application developed in a two-person team to streamline workforce administration. Built using a Doubly Linked List data structure integrated with persistent text-file storage (karyawan.txt), the system provides admin authentication, role-based hierarchy sorting, automated monthly salary calculations, and full CRUD capabilities.',
    coverGradient: 'from-[#0D132E] via-[#23295E] to-[#6C4AB6]',
    problem:
      'Managing employee records, role hierarchies, and monthly payroll calculations manually is time-consuming and prone to human error such as duplicate employee IDs (NIP), inconsistent role assignments, and miscalculated wages based on working hours. Without persistent storage or structured searching and sorting mechanisms, retrieving or updating specific employee records becomes inefficient as staff data grows.',
    solution:
      'Together with my teammate, I built GuGeomen in C++ using a Doubly Linked List architecture paired with file I/O persistence to automate employee data handling and payroll processing. The application enforces strict input validation preventing duplicate NIPs and restricting the "Pemilik" (Owner) role to a single entry while automatically prioritizing records by job hierarchy (Staff, Supervisor, Manager, Pemilik), computing monthly salaries from working hours, and supporting bidirectional traversal, sorting, searching, editing, and deletion directly synchronized with local storage.',
    techStack: [TECH_ICONS.cpp],
    links: [
      {
        label: 'Github Repository',
        url: 'https://github.com/GraciaRosalinaHindirwan/PJ_Alpro.git',
        icon: 'github',
      },
    ],
  },
  {
    id: 'CLI02',
    title: 'Rock Paper Scissors Game',
    role: 'Software Developer',
    year: '2026',
    tag: 'CLI',
    image: rockPaperScissors,
    description:
      'Rock Paper Scissors Classic is a Python command-line interface (CLI) game built with an Object-Oriented Programming (OOP) architecture. Designed around modular player and AI classes (Player, AIPlayer, and HardAIPlayer), the game features selectable difficulty levels, multi-round best-of-three matches, persistent session score tracking, and clean terminal screen management.',
    coverGradient: 'from-[#0D132E] via-[#23295E] to-[#6C4AB6]',
    problem:
      'Basic consolebased RockPaperScissors implementations often rely on monolithic procedural scripts with purely random computer moves, offering minimal replayability and rigid code structure. Without modular separation between player logic, AI behavior, and difficulty states, scaling the game with smarter opponent strategies or session-based score tracking becomes cumbersome.',
    solution:
      "Built Rock Paper Scissors Classic using modular OOP design in Python to separate core game mechanics into dedicated classes and utility modules. The application dynamically instantiates standard (AIPlayer) or adaptive (HardAIPlayer, which references the player object) opponents based on the user's chosen difficulty, runs structured 3-round battle loops, tracks cumulative scores across replay sessions, and handles input validation cleanly.",
    techStack: [TECH_ICONS.python],
    links: [
      {
        label: 'Github Repository',
        url: 'https://github.com/GraciaRosalinaHindirwan/rock-paper-scissors-python.git',
        icon: 'github',
      },
    ],
  },
];
