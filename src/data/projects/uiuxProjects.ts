import type { ProjectItem } from '../projectsData';
import { TECH_ICONS } from './techIcons';

import whooshh from '../../assets/projects/whooshh.webp';
import tiyamicu from '../../assets/projects/tiyamicu.webp';
import tiyamicuLogo from '../../assets/projects/tiyamicu.svg';
import infoKuliner from '../../assets/projects/dibimbing.webp';
import himasisfo from '../../assets/projects/himasisfo.webp';
import himasisfoLogo from '../../assets/projects/himasisfo.svg';
import studypal from '../../assets/projects/studypal.webp';
import studypalLogo from '../../assets/projects/studypal.svg';
import portoflow from '../../assets/projects/portoflow.webp';
import portoflowLogo from '../../assets/projects/portoflow.svg';
import rickAndMorty from '../../assets/projects/rickMorty.webp';
import rickAndMortyLogo from '../../assets/projects/rickMorty.svg';

export const uiuxProjects: ProjectItem[] = [
  {
    id: 'UIUX01',
    title: 'Whooshh',
    role: 'UI/UX Designer',
    team: '2-person Team',
    year: '2023',
    tag: 'UI/UX',
    description:
      'Whoosh is a mobile UI/UX design project for a high speed train ticket booking application created in a two person team. Designed to support fast and convenient rail travel, the app covers the complete passenger journey from searching schedules and selecting seats to completing payments and accessing digital boarding passes.',
    coverGradient: 'from-[#151A40] via-[#352A6E] to-[#7B52AB]',
    problem:
      'Booking train tickets on mobile devices can become frustrating when schedules are cluttered, seat selection feels unintuitive, and multi step checkout flows create unnecessary friction. Passengers traveling on tight schedules need a clear, reliable interface that minimizes cognitive load and lets them secure tickets in just a few taps.',
    solution:
      'Together with my teammate, I designed Whoosh with a clean visual hierarchy and a streamlined booking flow tailored for speed and clarity. The interface simplifies route and schedule discovery, provides an interactive seat map for effortless selection, and guides users smoothly through checkout into an easily accessible e ticket screen.',
    image: whooshh,
    techStack: [TECH_ICONS.figma],
    links: [
      {
        label: 'Figma Design',
        url: 'https://www.figma.com/proto/s3JIY2WVI70kWWGpZWf6om/tiket-kereta?node-id=106-77&page-id=0%3A1&starting-point-node-id=309%3A166&t=9NUv9LXkuf7G1nNO-1',
        icon: 'figma',
      },
    ],
  },
  {
    id: 'UIUX02',
    title: 'Tiyamicu',
    role: 'UI Designer',
    year: '2025',
    tag: 'UI/UX',
    description:
      'Tiyamicu is a warm and inviting web storefront designed for an artisanal tiramisu and dessert shop. Crafted to showcase signature creations ranging from classic single portions to takeaway boxes and whole celebration cakes, the website combines appetizing product photography, clear pricing, and direct customer inquiry features into a cohesive online presence.',
    coverGradient: 'from-[#151A40] via-[#352A6E] to-[#7B52AB]',
    problem:
      'Specialty dessert shops often struggle to translate the artisanal quality and richness of their products into an engaging online experience. When menus rely solely on plain text lists or scattered social media posts, customers have difficulty comparing portion sizes, checking prices, and placing inquiries quickly, which leads to missed orders and a weaker brand impression.',
    solution:
      'Designed Tiyamicu with a cozy cream and caramel color palette, clear visual hierarchy, and appetizing product cards that highlight key menu selections alongside transparent pricing and wishlist interactions. The landing page guides visitors smoothly from brand value propositions and featured desserts down to an integrated contact form and business details, making menu exploration and customer engagement effortless.',
    image: tiyamicu,
    logo: tiyamicuLogo,
    techStack: [TECH_ICONS.figma],
    links: [
      {
        label: 'Figma Design',
        url: 'https://www.figma.com/proto/BzmZv8dIQ6cIYrDWofm0DE/Website-Tiramisu?node-id=1-6&viewport=531%2C132%2C0.1&t=YI6aUGTSZj2QCWwk-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1',
        icon: 'figma',
      },
    ],
  },
  {
    id: 'UIUX03',
    title: 'Info Kuliner',
    role: 'UI Designer',
    year: '2026',
    tag: 'UI/UX',
    description:
      'InfoKuliner is a culinary directory and restaurant discovery website redesigned as part of a UI/UX bootcamp project at dibimbing.id. Tailored to help food lovers find nearby dining options, trending dishes, and active promotions, the platform brings together location based restaurant recommendations, categorized food browsing, and clear visual highlights into a modern and approachable interface.',
    coverGradient: 'from-[#151A40] via-[#352A6E] to-[#7B52AB]',
    problem:
      'Traditional culinary directory websites often suffer from outdated layouts, cluttered information hierarchy, and difficult navigation when users want to find nearby restaurants or ongoing food deals quickly. Without intuitive category filtering, clear distance indicators, and prominent promo visibility, hungry users face unnecessary friction when deciding where to eat.',
    solution:
      'Redesigned the InfoKuliner homepage with a clean, user friendly layout featuring an immediate location input hero section, visual cuisine category shortcuts, a horizontal promo carousel, and structured restaurant cards displaying ratings, categories, and distance. The refreshed design uses warm appetizing colors and casual friendly copywriting to make exploring local culinary recommendations faster, clearer, and more enjoyable.',
    image: infoKuliner,
    techStack: [TECH_ICONS.figma],
    links: [
      {
        label: 'Figma Design',
        url: 'https://www.figma.com/proto/lM5QhryFZb7OadkRiZk6pR/Bootcamp-Dibimbing.id?node-id=10-2&viewport=-834%2C122%2C0.1&t=hz7A7zgtCV14NnTT-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1',
        icon: 'figma',
      },
    ],
  },
  {
    id: 'UIUX04',
    title: 'Website Himasisfo',
    role: 'UI/UX Designer',
    year: '2025',
    tag: 'UI/UX',
    description:
      'HIMASISFO Kemahasiswaan Portal is a dedicated web section designed for the Information Systems Student Association to centralize student resources, organizational programs, and campus announcements. Created in a two person UI/UX team, this project focuses on delivering an accessible, well structured digital hub tailored specifically for Information Systems students.',
    coverGradient: 'from-[#151A40] via-[#352A6E] to-[#7B52AB]',
    problem:
      'Kemahasiswaan information, organizational events, and academic support updates are often scattered across different social media feeds and chat groups, making it easy for students to miss important announcements or struggle to find relevant resources. Without a dedicated, well organized web section, navigating student programs and organizational services becomes confusing and inefficient.',
    solution:
      'Together with my teammate, I served as a UI/UX Designer responsible for crafting both the low fidelity wireframes and high fidelity mockups for the Kemahasiswaan sub section of the HIMASISFO website. We structured the information architecture into clear, intuitive layouts that highlight student programs, news updates, and organizational contacts, creating a cohesive visual experience that makes essential campus information easy to find.',
    image: himasisfo,
    logo: himasisfoLogo, 
    techStack: [TECH_ICONS.figma],
    links: [
      {
        label: 'Website Design',
        url: 'https://www.figma.com/proto/kL0qv3tdElEHTWaXGNKS5x/Website-Himasisfo-MMXXV?node-id=7788-39148&viewport=1213%2C-1060%2C0.12&t=pYopg0CcUpKBNKI2-1&scaling=contain&content-scaling=fixed&starting-point-node-id=8428%3A47102&show-proto-sidebar=1&page-id=6508%3A15120',
        icon: 'figma',
      },
      {
        label: 'Mobile Design',
        url: 'https://www.figma.com/proto/kL0qv3tdElEHTWaXGNKS5x/Website-Himasisfo-MMXXV?node-id=8417-3725&viewport=2141%2C-3062%2C0.26&t=PHKKcJdesPFzKBZ6-1&scaling=contain&content-scaling=fixed&starting-point-node-id=8987%3A17700&show-proto-sidebar=1&page-id=6508%3A15120',
        icon: 'figma',
      },
    ],
  },
  {
    id: 'UIUX05',
    title: 'StudyPal',
    role: 'UI/UX Designer',
    team: 'Solo Project',
    year: '2026',
    tag: 'UI/UX',
    description: 'StudyPal is a versatile task management and academic note taking application available on both web and mobile platforms. Originally conceived to help college students track coursework and assignments, the application has evolved into an all purpose productivity tool capable of organizing daily tasks, personal notes, and various schedules seamlessly across devices.',
    coverGradient: 'from-[#151A40] via-[#352A6E] to-[#7B52AB]',
    problem: 'College students often juggle multiple deadlines, lecture notes, and personal tasks across disconnected notebooks and rigid single purpose apps. When task trackers are overly complex or restricted to only academic checklists, users struggle to keep both their coursework and everyday to do items organized in one accessible place.',
    solution: 'Built StudyPal across web and mobile interfaces as a flexible, intuitive productivity and note taking platform. The application combines clean to do list management with adaptable note organization, allowing students and everyday users to capture assignments, plan personal activities, and stay on top of their schedules anytime and anywhere.',
    image: studypal,
    logo: studypalLogo,
    techStack: [TECH_ICONS.figma],
    links: [
      {
        label: 'Website Design',
        url: 'https://www.figma.com/proto/98tbJ9LZT1N0cLMk9MMsXf/Studypal-Webiste?node-id=7-51&viewport=308%2C231%2C0.09&t=L7NJ5ea3ESsKfRhE-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=7%3A51&page-id=0%3A1',
        icon: 'figma',
      },
      {
        label: 'Mobile Design',
        url: 'https://www.figma.com/proto/lGGYYUZdOq44AuXnh9ztjh/StudyPal-Mobile-Ver?node-id=2-131&viewport=170%2C338%2C0.14&t=KzyQ1mNqpYF19pZL-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=39%3A47&show-proto-sidebar=1&page-id=0%3A1',
        icon: 'figma',
      },
    ],
  },
  {
    id: 'UIUX06',
    title: 'PortoFlow',
    role: 'UI/UX Designer',
    team: 'Solo Project',
    year: '2026',
    tag: 'UI/UX',
    coverGradient: 'from-[#151A40] via-[#352A6E] to-[#7B52AB]',
    description: 
    'Portoflow is an online learning and skill training platform developed as a collaborative project to help learners build practical competencies through structured courses. Inspired by modern tech education platforms, it offers curated training programs designed to guide users from foundational concepts to job ready portfolios.', 
    problem:
    'Aspiring learners often feel overwhelmed by scattered tutorials and unstructured learning paths that make it difficult to track skill progression or build tangible portfolio outcomes. Without a clear, guided course experience, users struggle to stay motivated and find training programs tailored to their career goals.',
    solution:
    'Serving as the UI/UX Designer in the collaborative team, I designed Portoflow with a clean, structured learning interface that organizes training programs into clear pathways and digestible modules. The design prioritizes intuitive course discovery, transparent progress tracking, and a distraction free study environment so learners can focus on mastering new skills and showcasing their growth.',
    image: portoflow,
    logo: portoflowLogo,
    techStack: [TECH_ICONS.figma],
    links: [
      {
        label: 'Website Design',
        url: 'https://www.figma.com/proto/Yn9J9ziY7Xozbk5gE9IwxJ/PortoFlow--Copy-?node-id=1581-5388&viewport=6404%2C-1440%2C0.25&t=ZRmTccCecRQVyWd0-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=946%3A1150&page-id=0%3A1',
        icon: 'figma',
      },
      {
        label: 'Mobile Design',
        url: 'https://www.figma.com/proto/Yn9J9ziY7Xozbk5gE9IwxJ/PortoFlow--Copy-?node-id=2256-14542&viewport=-2436%2C-1444%2C0.15&t=hG9vh3VIPKgo352Q-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=2242%3A13389&page-id=0%3A1',
        icon: 'figma',
      },
    ],
  },
  {
    id: 'UIUX07',
    title: 'Rick and Morty Fanpage',
    role: 'UI/UX Designer',
    team: 'Solo Project',
    year: '2026',
    tag: 'UI/UX',
    description: 
    'Rick and Morty Fanpage is a fan website dedicated to the popular animated series, designed to provide fans with character information, episode summaries, and interactive content. The site features a playful design that captures the essence of the show while offering an engaging user experience.', 
    coverGradient: 'from-[#151A40] via-[#352A6E] to-[#7B52AB]',
    problem:
    'Fans of Rick and Morty often struggle to find a centralized platform that offers comprehensive character details, episode guides, and interactive features. Existing fan sites may lack cohesive design or fail to provide an engaging user experience that reflects the show\'s unique style.',
    solution:
    'As the UI/UX Designer, I created a fanpage that combines visually appealing graphics, intuitive navigation, and interactive elements to enhance user engagement. The design incorporates thematic colors and motifs from the show, ensuring that fans can easily access character bios, episode summaries, and related content in an enjoyable and immersive environment.',
    image: rickAndMorty,
    logo: rickAndMortyLogo,
    techStack: [TECH_ICONS.figma],
    links: [
        {
            label: 'Mobile Design',
            url: 'https://www.figma.com/design/TUrvIBQiHym9Tjd5kwVq14/Rick-and-Morty?node-id=5-3&t=7b9pvSEWbYANdTRB-1',
            icon: 'figma',
        },
    ],
  },
];
