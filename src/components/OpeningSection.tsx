import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionValueEvent,
} from 'framer-motion';

import bgLeft from '../assets/BackgroundLeft.webp';
import bgRight from '../assets/BackgroundRight.webp';
import cloudLeftBottom from '../assets/CloudLeftBottom.webp';
import cloudLeftUp from '../assets/CloudLeftUp.webp';
import cloudRightBottom from '../assets/CloudRightBottom.webp';
import cloudRightUp from '../assets/CloudRightUp.webp';
import cometImg from '../assets/Comet.svg';
import planetImg from '../assets/planet.webp';
import starImg from '../assets/Star.svg';

const STARS = [
  { top: '8%', left: '28%', size: 12, delay: 0.2, duration: 2.6 },
  { top: '14%', left: '44%', size: 16, delay: 0.1, duration: 2.8 },
  { top: '22%', left: '37%', size: 14, delay: 0.8, duration: 3.2 },
  { top: '10%', left: '69%', size: 16, delay: 0.4, duration: 2.5 },
  { top: '5%', left: '76%', size: 32, delay: 1.1, duration: 3.5 },
  { top: '24%', left: '64%', size: 12, delay: 1.5, duration: 2.9 },
  { top: '31%', left: '79%', size: 14, delay: 0.7, duration: 3.1 },
  { top: '19%', left: '6%', size: 30, delay: 0.6, duration: 3.0 },
  { top: '36%', left: '14%', size: 12, delay: 1.3, duration: 2.7 },
  { top: '52%', left: '7%', size: 22, delay: 0.4, duration: 3.3 },
  { top: '68%', left: '11%', size: 18, delay: 1.4, duration: 2.7 },
  { top: '65%', left: '15%', size: 12, delay: 0.9, duration: 2.4 },
  { top: '59%', left: '25%', size: 13, delay: 0.2, duration: 3.0 },
  { top: '64%', left: '30%', size: 15, delay: 1.1, duration: 2.8 },
  { top: '79%', left: '58%', size: 16, delay: 0.3, duration: 3.1 },
  { top: '82%', left: '66%', size: 18, delay: 0.9, duration: 2.6 },
  { top: '92%', left: '60%', size: 28, delay: 0.5, duration: 3.4 },
  { top: '75%', left: '84%', size: 14, delay: 1.6, duration: 2.8 },
  { top: '60%', left: '93%', size: 20, delay: 1.2, duration: 2.9 },
  { top: '42%', left: '88%', size: 12, delay: 0.6, duration: 2.5 },
  { top: '34%', left: '82%', size: 15, delay: 1.0, duration: 3.2 },
  { top: '44%', left: '71%', size: 18, delay: 0.8, duration: 3.5 },
];

const FLOAT_OFFSETS = [
  { y: -75, x: -24, r: -25 },
  { y: 65, x: 18, r: 22 },
  { y: -55, x: 26, r: -18 },
  { y: 80, x: -20, r: 28 },
  { y: -65, x: 14, r: -22 },
  { y: 55, x: -26, r: 19 },
];

export default function OpeningSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDone, setIsDone] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // 1. Progres DUA ARAH: untuk tirai penutup & teks (langsung terbuka saat scroll up)
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 45,
    damping: 20,
    restDelta: 0.001,
  });

  // 2. Progres SATU ARAH: langsung dipakai orbitRotate agar saat reset di atas tidak muter balik
  const oneWayOrbit = useMotionValue(0);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    // Begitu scroll mentok paling atas (<= 0.02), langsung reset instan ke 0 tanpa animasi mundur
    if (latest <= 0.02) {
      setIsDone(false);
      oneWayOrbit.jump(0);
      return;
    }

    // Selama scroll down, terus tambah putaran komet sampai mentok (1)
    if (!isDone && latest > oneWayOrbit.get()) {
      oneWayOrbit.set(latest);
      if (latest >= 0.98) {
        setIsDone(true);
      }
    }
  });

  // Komet berputar penuh 1 lingkaran (-360 derajat) sampai scroll mentok bawah
  const orbitRotate = useTransform(oneWayOrbit, [0, 1], [0, -360]);

  // Pembesaran komet, tirai penutup, & teks mengikuti scroll dengan lembut
  const cometWipeScale = useTransform(smoothProgress, [0.45, 0.98], [1, 14]);
  const curtainOpacity = useTransform(smoothProgress, [0.65, 0.98], [0, 1]);
  const titleOpacity = useTransform(smoothProgress, [0.55, 0.88], [1, 0]);
  const titleScale = useTransform(smoothProgress, [0.55, 0.88], [1, 0.92]);

  const titleText = 'PORTFOLIO EDITION';

  return (
    <section ref={containerRef} className="relative h-[380vh] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-BackgroundGradient">
        
        {/* LAYER 1: Nebula Kiri & Kanan */}
        <img
          src={bgLeft}
          alt=""
          className="absolute bottom-0 left-0 w-[58%] max-w-[820px] opacity-85 pointer-events-none select-none"
        />
        <img
          src={bgRight}
          alt=""
          className="absolute top-0 right-0 w-[58%] max-w-[820px] opacity-85 pointer-events-none select-none"
        />

        {/* LAYER 2 (z-10): 4 Awan Sudut */}
        <motion.img
          src={cloudLeftUp}
          alt=""
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 left-0 w-[195px] sm:w-[250px] md:w-[300px] pointer-events-none select-none z-10"
        />
        <motion.img
          src={cloudRightUp}
          alt=""
          animate={{ y: [5, -5, 5] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 right-0 w-[215px] sm:w-[275px] md:w-[330px] pointer-events-none select-none z-10"
        />
        <motion.img
          src={cloudLeftBottom}
          alt=""
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 left-0 w-[275px] sm:w-[380px] md:w-[460px] pointer-events-none select-none z-10"
        />
        <motion.img
          src={cloudRightBottom}
          alt=""
          animate={{ y: [4, -4, 4] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 right-0 w-[250px] sm:w-[350px] md:w-[420px] pointer-events-none select-none z-10"
        />

        {/* LAYER 3 (z-10): Planet Bercincin */}
        <motion.img
          src={planetImg}
          alt="Planet"
          animate={{ y: [-7, 7, -7], rotate: [-2, 2, -2] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[16%] left-[48%] w-20 md:w-28 pointer-events-none select-none z-10"
        />

        {/* LAYER 4 (z-20): Bintang Kelap-Kelip */}
        {STARS.map((star, index) => (
          <motion.img
            key={index}
            src={starImg}
            alt=""
            style={{ top: star.top, left: star.left, width: star.size }}
            animate={{
              opacity: [0.25, 1, 0.25],
              scale: [0.85, 1.2, 0.85],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute pointer-events-none select-none z-20"
          />
        ))}

        {/* LAYER 5 (z-25): Orbit 2 Komet (Satu arah / tidak mundur saat scroll up) */}
        <motion.div
          style={{ rotate: orbitRotate, scale: cometWipeScale }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-[25]"
        >
          <div className="relative w-[320px] sm:w-[560px] md:w-[820px] h-[260px] sm:h-[380px] md:h-[460px]">
            <motion.img
              src={cometImg}
              alt="Comet 1"
              style={{ rotate: 0 }}
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 left-4 md:left-8 w-32 sm:w-44 md:w-56"
            />
            <motion.img
              src={cometImg}
              alt="Comet 2"
              style={{ rotate: 193.78 }}
              animate={{ y: [6, -6, 6] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 right-4 md:right-8 w-32 sm:w-44 md:w-56"
            />
          </div>
        </motion.div>

        {/* LAYER 6 (z-30): Teks Utama (Melayang pelan luar angkasa -> tersusun -> goyang lembut) */}
        <motion.div
          style={{ opacity: titleOpacity, scale: titleScale }}
          className="relative z-30 text-center px-4 max-w-5xl mx-auto"
        >
          {/* Subjudul juga ikut mengapung lembut */}
          <motion.p
            initial={{ opacity: 0, y: -28, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-xs md:text-sm tracking-[0.35em] text-IvoryWhite/90 uppercase mb-3 md:mb-4"
          >
            <motion.span
              animate={{ y: [-2.5, 2.5, -2.5] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-block"
            >
              WELCOME TO MY
            </motion.span>
          </motion.p>

          <h1
            aria-label={titleText}
            className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[84px] font-normal tracking-[0.06em] text-IvoryWhite leading-none flex flex-wrap justify-center"
          >
            {titleText.split('').map((char, i) => {
              const offset = FLOAT_OFFSETS[i % FLOAT_OFFSETS.length];
              return (
                // Outer span: Melayang lambat dari posisi acak lalu tersusun rapi
                <motion.span
                  key={i}
                  initial={{
                    opacity: 0,
                    y: offset.y,
                    x: offset.x,
                    rotate: offset.r,
                    filter: 'blur(6px)',
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    x: 0,
                    rotate: 0,
                    filter: 'blur(0px)',
                  }}
                  transition={{
                    duration: 2.4,
                    delay: 0.15 + i * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {/* Inner span: Tetap goyang-goyang lembut di luar angkasa setelah tersusun */}
                  <motion.span
                    animate={{
                      y: i % 2 === 0 ? [-3.5, 3.5, -3.5] : [3.5, -3.5, 3.5],
                      rotate: i % 2 === 0 ? [-1.5, 1.5, -1.5] : [1.5, -1.5, 1.5],
                    }}
                    transition={{
                      duration: 4 + (i % 4) * 0.6,
                      delay: 2.2 + (i % 3) * 0.2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="inline-block"
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                </motion.span>
              );
            })}
          </h1>
        </motion.div>

        {/* LAYER 7 (z-40): Tirai Penutup Transisi ke Halaman Berikutnya */}
        <motion.div
          style={{ opacity: curtainOpacity }}
          className="absolute inset-0 bg-IndigoBlue pointer-events-none z-40"
        />

      </div>
    </section>
  );
}
