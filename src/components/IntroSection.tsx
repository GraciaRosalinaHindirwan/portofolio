import { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
} from 'framer-motion';
import { RotateCw } from 'lucide-react';

import bgRight from '../assets/BackgroundRight.webp';
import bgLeftUp from '../assets/BackgroundLeftUp.webp';
import cloudMid from '../assets/CloudMid.webp';
import shootingStarImg from '../assets/ShootingStar.svg';
import starImg from '../assets/Star.svg';
import profilePhoto from '../assets/profil.webp';
import QR from '../assets/QR.webp';

const STARS = [
  { top: '9%', left: '44%', size: 13, delay: 0.2, duration: 2.8 },
  { top: '4.5%', left: '86.5%', size: 16, delay: 0.7, duration: 3.1 },
  { top: '22%', left: '93.5%', size: 12, delay: 1.1, duration: 2.6 },
  { top: '70%', left: '27.2%', size: 11, delay: 0.4, duration: 2.9 },
  { top: '70%', left: '50.2%', size: 15, delay: 0.9, duration: 3.2 },
  { top: '82%', left: '59.5%', size: 15, delay: 0.3, duration: 2.7 },
];

const ROLES = [
  'Systems Builder',
  'UI/UX Designer',
  'Mobile Developer',
  'Fullstack Web Developer',
  'System Analyst',
];

function DraggableSpaceLetter({
  char,
  index,
}: {
  char: string;
  index: number;
}) {
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const dragRotate = useMotionValue(0);

  return (
    <motion.span
      initial={{
        opacity: 0,
        y: index % 2 === 0 ? -24 : 24,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.9,
        delay: index * 0.02,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="inline-block select-none"
    >
      <motion.span
        drag
        dragMomentum={false}
        dragElastic={0.08}
        style={{
          x: dragX,
          y: dragY,
          rotate: dragRotate,
          WebkitTextStroke: '1.5px #0A1026',
          paintOrder: 'stroke fill',
        }}
        onDragEnd={() => {
          dragRotate.set((Math.random() - 0.5) * 10);
        }}
        whileHover={{ color: '#F0D79A' }}
        whileDrag={{
          scale: 1.12,
          color: '#E98BCB',
          zIndex: 50,
          cursor: 'grabbing',
        }}
        animate={{
          translateY: index % 2 === 0 ? [-3.5, 3.5, -3.5] : [3.5, -3.5, 3.5],
          rotate: index % 3 === 0 ? [-2, 2, -2] : [2, -2, 2],
        }}
        transition={{
          translateY: {
            duration: 4.5 + (index % 4) * 0.6,
            repeat: Infinity,
            ease: 'easeInOut',
          },
          rotate: {
            duration: 5.2 + (index % 3) * 0.7,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }}
        className="inline-block text-IvoryWhite cursor-grab transition-colors duration-200 drop-shadow-[0_4px_12px_rgba(10,16,38,0.65)]"
      >
        {char}
      </motion.span>
    </motion.span>
  );
}

export default function IntroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const spotlightGlow = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(233, 139, 203, 0.24), rgba(108, 74, 182, 0.12) 45%, transparent 80%)`;

  const fullName = 'GRACIA ROSALINA HINDIRWAN';

  return (
    <section
      id="about"
      className="relative min-h-screen w-full overflow-hidden flex items-center py-20 px-6 sm:px-12 lg:px-20 bg-gradient-to-b from-IndigoBlue via-[#11163A] to-[#0A1026]"
    >
      {/* === LAYER BACKGROUND === */}
      <img
        src={bgLeftUp}
        alt=""
        className="absolute top-[4%] left-0 w-[56%] max-w-[880px] pointer-events-none select-none"
      />
      <img
        src={bgRight}
        alt=""
        className="absolute top-[15%] right-0 w-[65%] max-w-[1020px] pointer-events-none select-none"
      />
      <img
        src={cloudMid}
        alt=""
        className="absolute top-[4%] left-[47%] w-[21%] max-w-[310px] pointer-events-none select-none z-10"
      />

      {STARS.map((star, idx) => (
        <motion.img
          key={idx}
          src={starImg}
          alt=""
          style={{ top: star.top, left: star.left, width: star.size }}
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1.15, 0.85] }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute pointer-events-none select-none z-10"
        />
      ))}

      {/* === KONTEN UTAMA 2 KOLOM (Kiri: Teks | Kanan: 3D Flip Card) === */}
      <div className="relative z-20 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* KOLOM KIRI (7 Kolom) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* 0. Shooting Star */}
          <div className="relative h-8 sm:h-10 w-full pointer-events-none select-none">
            <motion.img
              src={shootingStarImg}
              alt=""
              animate={{
                opacity: [0, 0.95, 0.95, 0],
                x: [-25, 0, 20, 40],
                y: [-12, 0, 10, 20],
              }}
              transition={{
                duration: 2.4,
                times: [0, 0.25, 0.7, 1],
                ease: 'linear',
                repeat: Infinity,
                repeatDelay: 2.5,
              }}
              className="absolute -top-14 sm:-top-16 -left-2 w-36 sm:w-44 md:w-48"
            />
          </div>

          {/* 1. Nama Utama */}
          <h1
            aria-label={fullName}
            className="font-sans text-2xl sm:text-4xl lg:text-[46px] xl:text-[48px] font-medium tracking-[0.03em] leading-normal flex flex-wrap gap-x-4 sm:gap-x-5 gap-y-3 sm:gap-y-4 mb-3"
          >
            {fullName.split(' ').map((word, wordIdx) => {
              const baseIndex = fullName
                .split(' ')
                .slice(0, wordIdx)
                .join(' ').length;

              return (
                <span key={wordIdx} className="inline-flex whitespace-nowrap">
                  {word.split('').map((char, charIdx) => (
                    <DraggableSpaceLetter
                      key={charIdx}
                      char={char}
                      index={baseIndex + charIdx}
                    />
                  ))}
                </span>
              );
            })}
          </h1>

          {/* 2. Subheading (Plus Jakarta Sans Extra Light + Role Dinamis) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-sans font-extralight flex flex-wrap items-baseline gap-x-1.5 text-base sm:text-lg md:text-[20px] text-IvoryWhite/90 mb-5"
          >
            <span>A</span>

            <span className="inline-flex items-baseline">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES[roleIndex]}
                  initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="font-serif italic font-normal text-xl sm:text-2xl md:text-[26px] text-IvoryWhite inline-block pr-1.5"
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>

            <span>based in Jakarta, Indonesia</span>
          </motion.div>

          {/* 3. Paragraf Deskripsi (Plus Jakarta Sans Light + Spasi Kata Lega) */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="font-sans font-light text-sm sm:text-base md:text-[17px] text-IvoryWhite/85 leading-relaxed [word-spacing:0.12em] max-w-[580px] mb-8"
          >
            An Computer Science student and software developer crafting fullstack web applications,
            mobile apps, and intuitive UI/UX experiences from system analysis to
            working code.
          </motion.p>

          {/* 4. Dua Tombol CTA */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#works"
              style={{
                background: 'linear-gradient(90deg, #6C4AB6 0%, #E98BCB 100%)',
              }}
              className="font-mono text-xs sm:text-[13px] tracking-wider px-6 py-3 rounded-full text-IvoryWhite font-normal shadow-[0_0_24px_rgba(233,139,203,0.28)] hover:shadow-[0_0_32px_rgba(233,139,203,0.55)] hover:scale-105 transition-all duration-300"
            >
              See Works
            </a>

            <a
              href="#contact"
              style={{
                background:
                  'linear-gradient(#12173B, #12173B) padding-box, linear-gradient(90deg, rgba(108, 74, 182, 0.25) 0%, #E98BCB 100%) border-box',
                border: '1.5px solid transparent',
              }}
              className="font-mono text-xs sm:text-[13px] tracking-wider px-6 py-3 rounded-full text-IvoryWhite/95 hover:text-SoftGold hover:scale-105 hover:shadow-[0_0_22px_rgba(233,139,203,0.25)] transition-all duration-300"
            >
              Get In Touch
            </a>
          </motion.div>
        </div>

        {/* KOLOM KANAN (5 Kolom): 3D Flip Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ perspective: 1200 }}
            className="w-full max-w-[330px] sm:max-w-[350px] h-[440px] sm:h-[470px]"
          >
            <motion.div
              ref={cardRef}
              onMouseMove={handleCardMouseMove}
              onClick={() => setIsFlipped(!isFlipped)}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.75, type: 'spring', stiffness: 75, damping: 15 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative w-full h-full cursor-pointer group"
            >
              {/* SISI DEPAN KARTU (FULL FOTO + "click to flip") */}
              <div
                style={{ backfaceVisibility: 'hidden' }}
                className="absolute inset-0 rounded-[24px] bg-[#0B122C] border border-[#2D3B73]/80 shadow-[0_20px_50px_rgba(0,0,0,0.65)] overflow-hidden"
              >
                <img
                  src={profilePhoto}
                  alt="Gracia Rosalina Hindirwan"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A1026]/85 to-transparent z-10" />

                <motion.div
                  style={{ background: spotlightGlow }}
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
                />

                <div className="absolute bottom-5 right-5 z-20 flex items-center gap-1.5 text-IvoryWhite/85 group-hover:text-SoftGold transition-colors">
                  <span className="font-mono text-[11px] tracking-wider">
                    click to flip
                  </span>
                  <RotateCw className="w-3 h-3 group-hover:rotate-90 transition-transform duration-300" />
                </div>
              </div>

              {/* SISI BELAKANG KARTU (QR CODE LINKEDIN) */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
                className="absolute inset-0 rounded-[24px] bg-[#0D1433]/95 backdrop-blur-md border border-[#6C4AB6]/60 shadow-[0_20px_50px_rgba(108,74,182,0.3)] p-6 flex flex-col justify-between overflow-hidden"
              >
                <motion.div
                  style={{ background: spotlightGlow }}
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div className="relative z-10 text-center pt-1">
                  <p className="font-mono text-[10px] tracking-[0.24em] text-SoftGold uppercase mb-1">
                    LET&apos;S CONNECT
                  </p>
                  <h3 className="font-serif italic text-2xl text-IvoryWhite">
                    LinkedIn Profile
                  </h3>
                </div>

                <div className="relative z-10 my-auto flex flex-col items-center">
                  <div className="relative p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 shadow-[0_0_30px_rgba(108,74,182,0.25)]">
                    <span className="absolute -top-1 -left-1 w-3.5 h-3.5 border-t-2 border-l-2 border-SoftGold rounded-tl-md" />
                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 border-t-2 border-r-2 border-SoftGold rounded-tr-md" />
                    <span className="absolute -bottom-1 -left-1 w-3.5 h-3.5 border-b-2 border-l-2 border-SoftGold rounded-bl-md" />
                    <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 border-b-2 border-r-2 border-SoftGold rounded-br-md" />

                    <div className="w-44 h-44 sm:w-48 sm:h-48 rounded-xl bg-IvoryWhite p-2.5 flex items-center justify-center overflow-hidden">
                      <img
                        src={QR}
                        alt="LinkedIn QR Code - Gracia Rosalina Hindirwan"
                        className="w-full h-full object-contain rounded-lg"
                      />
                    </div>
                  </div>

                  <p className="font-mono text-[11px] text-IvoryWhite/65 tracking-wider mt-4 text-center">
                    Scan with your camera to visit LinkedIn
                  </p>
                </div>

                <div className="relative z-10 flex justify-end border-t border-white/10 pt-3">
                  <span className="font-mono text-[11px] tracking-wider text-SoftGold/90 flex items-center gap-1.5">
                    click to flip
                    <RotateCw className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
