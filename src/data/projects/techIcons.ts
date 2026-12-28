import htmlIcon from '../../assets/logos/html5.svg';
import cssIcon from '../../assets/logos/css3.svg';
import jsIcon from '../../assets/logos/javascript.svg';
import phpIcon from '../../assets/logos/php.svg';
import mysqlIcon from '../../assets/logos/mysql.svg';
import figmaIcon from '../../assets/logos/figma.svg';
import cppIcon from '../../assets/logos/cpp.svg';
import pythonIcon from '../../assets/logos/python.svg';
import laravelIcon from '../../assets/logos/laravel.svg';
import tailwindIcon from '../../assets/logos/tailwind.svg';
import flutterIcon from '../../assets/logos/flutter.svg';
import hiveIcon from '../../assets/logos/hive.svg';
import supabaseIcon from '../../assets/logos/supabase.svg';

export const TECH_ICONS = {
  html: { name: 'HTML5', icon: htmlIcon },
  css: { name: 'CSS3', icon: cssIcon },
  js: { name: 'JavaScript', icon: jsIcon },
  php: { name: 'PHP', icon: phpIcon },
  mysql: { name: 'MySQL', icon: mysqlIcon },
  figma: { name: 'Figma', icon: figmaIcon },
  cpp: { name: 'C++', icon: cppIcon },
  python: { name: 'Python', icon: pythonIcon },
  laravel: { name: 'Laravel', icon: laravelIcon },
  tailwind: { name: 'Tailwind CSS', icon: tailwindIcon },
  flutter: { name: 'Flutter', icon: flutterIcon },
  hive: { name: 'Hive', icon: hiveIcon },
  supabase: { name: 'Supabase', icon: supabaseIcon },
} as const;
