import { useState, useRef, useMemo, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
} from 'framer-motion';
import {
  Heart,
  ExternalLink,
  Figma,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

import {
  CATEGORIES,
  CATEGORY_TABS,
  PROJECTS_BY_CATEGORY,
  type Category,
  type ProjectItem,
  type ProjectLink,
} from '../data/projectsData';

import bgRight from '../assets/BackgroundRight.webp';
import nebulaTopLeft from '../assets/BackgroundRightRotate.webp';
import cloudMid from '../assets/CloudMid.webp';
import shootingStarImg from '../assets/ShootingStar.svg';
import starImg from '../assets/Star.svg';
import worksMoonImg from '../assets/moon.svg';
import githubIcon from '../assets/logos/github.svg';

const WORKS_STARS = [
  { top: '26%', left: '4.5%', size: 13, delay: 0.2, duration: 2.8 },
  { top: '25.5%', left: '11%', size: 7, delay: 0.9, duration: 2.4 },
  { top: '4%', left: '48.5%', size: 7, delay: 0.5, duration: 3.0 },
  { top: '21%', left: '77.5%', size: 7, delay: 1.2, duration: 2.6 },
  { top: '27.5%', left: '90.5%', size: 7, delay: 0.6, duration: 2.9 },
  { top: '30.5%', left: '93.5%', size: 15, delay: 0.3, duration: 3.1 },
  { top: '79%', left: '8%', size: 13, delay: 0.8, duration: 2.7 },
];

const GRADIENT_PILL_BORDER: React.CSSProperties = {
  background:
    'linear-gradient(#0E1330, #0E1330) padding-box, linear-gradient(90deg, rgba(108, 74, 182, 0.55) 0%, #E98BCB 100%) border-box',
  border: '1.2px solid transparent',
};

function PrevTrackIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 24" className={className} fill="none">
      <rect
        x="2"
        y="3"
        width="4.5"
        height="18"
        rx="2.25"
        fill="url(#goldIvoryIconGrad)"
      />
      <path
        d="M23.5 4.4C24.8 3.6 26.5 4.5 26.5 6.1V17.9C26.5 19.5 24.8 20.4 23.5 19.6L11.8 13.7C10.5 13 10.5 11 11.8 10.3L23.5 4.4Z"
        fill="url(#goldIvoryIconGrad)"
      />
    </svg>
  );
}

function NextTrackIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 24" className={className} fill="none">
      <path
        d="M4.5 4.4C3.2 3.6 1.5 4.5 1.5 6.1V17.9C1.5 19.5 3.2 20.4 4.5 19.6L16.2 13.7C17.5 13 17.5 11 16.2 10.3L4.5 4.4Z"
        fill="url(#goldIvoryIconGrad)"
      />
      <rect
        x="21.5"
        y="3"
        width="4.5"
        height="18"
        rx="2.25"
        fill="url(#goldIvoryIconGrad)"
      />
    </svg>
  );
}

function renderLinkIcon(icon?: ProjectLink['icon']) {
  switch (icon) {
    case 'github':
      return (
        <img
          src={githubIcon}
          alt="GitHub"
          className="w-4 h-4 object-contain opacity-85 group-hover/link:opacity-100 transition-opacity"
        />
      );
    case 'figma':
      return (
        <Figma className="w-4 h-4 text-IvoryWhite/75 group-hover/link:text-IvoryWhite" />
      );
    default:
      return (
        <ExternalLink className="w-4 h-4 text-IvoryWhite/75 group-hover/link:text-IvoryWhite" />
      );
  }
}

function MarqueeText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [overflowDistance, setOverflowDistance] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!containerRef.current || !textRef.current) return;
      const diff =
        textRef.current.scrollWidth - containerRef.current.clientWidth;
      setOverflowDistance(diff > 2 ? diff : 0);
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [text]);

  return (
    <div ref={containerRef} className="w-full overflow-hidden whitespace-nowrap">
      <motion.span
        ref={textRef}
        key={text}
        initial={{ x: 0 }}
        animate={
          overflowDistance > 0
            ? { x: [0, -overflowDistance, -overflowDistance, 0] }
            : { x: 0 }
        }
        transition={
          overflowDistance > 0
            ? {
                duration: Math.max(4.5, overflowDistance / 18 + 2.5),
                times: [0, 0.45, 0.75, 1],
                ease: 'easeInOut',
                repeat: Infinity,
                repeatDelay: 1.5,
              }
            : { duration: 0.2 }
        }
        className={`inline-block whitespace-nowrap ${className}`}
      >
        {text}
      </motion.span>
    </div>
  );
}

function ActiveProjectCard({
  project,
  index,
  total,
  onOpenModal,
}: {
  project: ProjectItem;
  index: number;
  total: number;
  onOpenModal: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isDescExpanded, setIsDescExpanded] = useState(false);

  useEffect(() => {
    setIsDescExpanded(false);
  }, [project.id]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const spotlightGlow = useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, rgba(233, 139, 203, 0.28), rgba(108, 74, 182, 0.16) 45%, transparent 80%)`;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={onOpenModal}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="relative w-full h-full rounded-[24px] bg-[#0B122C] border border-white/25 hover:border-[#E98BCB]/60 shadow-[0_25px_60px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col justify-between cursor-pointer group pointer-events-auto"
    >
      {project.image ? (
        <img
          src={project.image}
          alt={project.title}
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
        />
      ) : (
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.coverGradient} opacity-95`}
        />
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080C1F] via-[#0A1026]/55 to-black/20 z-10" />

      <motion.div
        initial={false}
        animate={{ opacity: isDescExpanded ? 1 : 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 bg-[#060A1C]/90 backdrop-blur-md z-10"
      />

      <motion.div
        style={{ background: spotlightGlow }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
      />

      {/* Tag Kategori Atas */}
      <div className="relative z-20 flex items-center justify-center pt-5 px-5 shrink-0">
        <span
          style={GRADIENT_PILL_BORDER}
          className="font-mono text-xs tracking-wider px-4 py-1.5 rounded-full text-IvoryWhite/95 shadow-[0_4px_16px_rgba(10,16,38,0.5)]"
        >
          {project.tag}
        </span>
      </div>

      {/* Judul + Nomor Urut + Deskripsi */}
      <motion.div
        layout
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`relative z-20 p-6 flex flex-col gap-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
          isDescExpanded
            ? 'pt-4 max-h-[84%] overflow-y-auto'
            : 'pt-10 overflow-hidden'
        }`}
      >
        <motion.div
          layout="position"
          className="flex items-baseline justify-between gap-3"
        >
          <h3 className="font-sans font-medium text-2xl sm:text-[28px] text-IvoryWhite leading-tight">
            {project.title}
          </h3>
          <span className="font-mono text-xs text-IvoryWhite/75 shrink-0">
            {index + 1} / {total}
          </span>
        </motion.div>

        <motion.p
          layout="position"
          onClick={(e) => {
            e.stopPropagation();
            setIsDescExpanded((prev) => !prev);
          }}
          title={
            isDescExpanded
              ? 'Klik untuk mengecilkan deskripsi'
              : 'Klik untuk baca selengkapnya'
          }
          className={`font-sans font-light text-xs sm:text-sm text-IvoryWhite/90 leading-relaxed transition-colors hover:text-SoftGold ${
            isDescExpanded ? '' : 'line-clamp-3'
          }`}
        >
          {project.description}
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

function MobileSwipePreview({ project }: { project: ProjectItem }) {
  const slides = useMemo(() => {
    const list: { label: string; src?: string }[] = [];

    if (project.image) {
      list.push({ label: 'Cover', src: project.image });
    }

    if (project.screenshots?.length) {
      project.screenshots.forEach((shot, i) => {
        if (shot) {
          list.push({ label: `Preview ${i + 1}`, src: shot });
        }
      });
    }

    if (list.length === 0) {
      list.push({ label: 'Cover', src: undefined });
    }

    return list;
  }, [project]);

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    setCurrentSlide(0);
  }, [project.id]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full h-full bg-[#162C52] overflow-hidden select-none group/swipe">
      {/* Track Multi-Slide yang Bisa Di-Swipe / Drag */}
      <motion.div
        drag={slides.length > 1 ? 'x' : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.18}
        onDragEnd={(_, info) => {
          if (slides.length <= 1) return;
          if (info.offset.x < -45) {
            setCurrentSlide((prev) =>
              prev === slides.length - 1 ? 0 : prev + 1
            );
          } else if (info.offset.x > 45) {
            setCurrentSlide((prev) =>
              prev === 0 ? slides.length - 1 : prev - 1
            );
          }
        }}
        animate={{ x: `-${currentSlide * 100}%` }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        className={`flex w-full h-full ${
          slides.length > 1 ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
      >
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className="w-full h-full shrink-0 flex items-center justify-center overflow-hidden"
          >
            {slide.src ? (
              <img
                src={slide.src}
                alt={`${project.title} - ${slide.label}`}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="w-full h-full object-cover object-center pointer-events-none"
              />
            ) : (
              <div className="flex items-center justify-center text-[#0A1326]/80">
                <ImageIcon className="w-20 h-20 stroke-[1.5]" />
              </div>
            )}
          </div>
        ))}
      </motion.div>

      {/* Tombol Panah & Pagination Dots (Muncul jika slide > 1) */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Slide sebelumnya"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-[#080E24]/70 hover:bg-[#080E24]/95 border border-white/15 flex items-center justify-center text-IvoryWhite/90 opacity-0 group-hover/swipe:opacity-100 transition-opacity cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Slide berikutnya"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-[#080E24]/70 hover:bg-[#080E24]/95 border border-white/15 flex items-center justify-center text-IvoryWhite/90 opacity-0 group-hover/swipe:opacity-100 transition-opacity cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#080E24]/75 backdrop-blur-md border border-white/15">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentSlide(idx);
                }}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentSlide === idx
                    ? 'w-5 bg-gradient-to-r from-[#6C4AB6] to-[#E98BCB]'
                    : 'w-1.5 bg-IvoryWhite/40 hover:bg-IvoryWhite/75'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function CaseStudyModalCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const modalRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const isWebShowcase = project.tag === 'Fullstack';

  const gallerySlides = useMemo(() => {
    const raw = project.screenshots?.length
      ? project.screenshots
      : project.image
        ? [project.image]
        : [];
    const labels = ['Overview', 'Workflow', 'System View'];
    return [0, 1, 2].map((i) => ({
      src: raw[i],
      number: `0${i + 1}`,
      label: labels[i],
    }));
  }, [project]);

  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  useEffect(() => {
    setActiveSlideIdx(0);
  }, [project]);

  const handlePrevSlide = () => {
    const validCount = gallerySlides.filter((s) => Boolean(s.src)).length || 1;
    setActiveSlideIdx((prev) => (prev === 0 ? validCount - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    const validCount = gallerySlides.filter((s) => Boolean(s.src)).length || 1;
    setActiveSlideIdx((prev) => (prev === validCount - 1 ? 0 : prev + 1));
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!modalRef.current) return;
    const rect = modalRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    mouseX.set(x);
    mouseY.set(y);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    rotateX.set(((y - centerY) / centerY) * -1.5);
    rotateY.set(((x - centerX) / centerX) * 1.5);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const spotlightGlow = useMotionTemplate`radial-gradient(560px circle at ${mouseX}px ${mouseY}px, rgba(233, 139, 203, 0.14), rgba(108, 74, 182, 0.08) 45%, transparent 80%)`;

  const renderTechStack = () =>
    project.techStack &&
    project.techStack.length > 0 && (
      <div className="space-y-2">
        <h4 className="font-serif text-base sm:text-lg tracking-wide text-SoftGold uppercase">
          TECH STACK
        </h4>
        <div className="flex flex-wrap items-center gap-3">
          {project.techStack.map((tech) => (
            <div
              key={tech.name}
              title={tech.name}
              className="group/tech relative flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#E98BCB]/50 hover:bg-white/[0.08] transition-all duration-200"
            >
              <img
                src={tech.icon}
                alt={tech.name}
                className="w-4 h-4 sm:w-5 sm:h-5 object-contain"
              />
              <span className="font-mono text-[11px] text-IvoryWhite/85">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    );

  const renderLinks = () =>
    project.links &&
    project.links.length > 0 && (
      <div className="flex flex-wrap items-center gap-2.5">
        {project.links.map((linkItem, idx) => (
          <a
            key={idx}
            href={linkItem.url}
            target="_blank"
            rel="noreferrer"
            style={{
              background:
                'linear-gradient(135deg, rgba(20, 26, 64, 0.95) 0%, rgba(14, 19, 48, 0.98) 100%) padding-box, linear-gradient(90deg, rgba(108, 74, 182, 0.75) 0%, #E98BCB 100%) border-box',
              border: '1.2px solid transparent',
            }}
            className="group/link relative inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs text-IvoryWhite/95 shadow-[0_6px_20px_rgba(108,74,182,0.22)] hover:shadow-[0_0_24px_rgba(233,139,203,0.45)] hover:text-SoftGold hover:-translate-y-0.5 transition-all duration-300"
          >
            {renderLinkIcon(linkItem.icon)}
            <span>{linkItem.label}</span>
          </a>
        ))}
      </div>
    );

  const activeSlide = gallerySlides[activeSlideIdx] ?? gallerySlides[0];
  const validSlidesCount =
    gallerySlides.filter((s) => Boolean(s.src)).length || 1;

  return (
    <motion.div
      ref={modalRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.6, rotateY: -180 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      exit={{ opacity: 0, scale: 0.6, rotateY: 180 }}
      transition={{
        duration: 0.7,
        type: 'spring',
        stiffness: 85,
        damping: 16,
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      onClick={(e) => e.stopPropagation()}
      className="relative w-full max-w-5xl max-h-[90vh] rounded-[28px] bg-[#080E24] border border-white/15 hover:border-[#E98BCB]/45 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col transition-colors duration-300 group"
    >
      <motion.div
        style={{ background: spotlightGlow }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
      />

      <div className="relative z-10 w-full flex-1 overflow-y-auto [scrollbar-width:thin] [scrollbar-color:rgba(108,74,182,0.6)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-track]:my-5 [&::-webkit-scrollbar-thumb]:bg-[#6C4AB6]/60 hover:[&::-webkit-scrollbar-thumb]:bg-[#E98BCB]/80 [&::-webkit-scrollbar-thumb]:rounded-full">
        {isWebShowcase ? (
          /* =========================================================
             LAYOUT A: FULLSTACK (Editorial Header + Framed Gallery + 2-Col)
             ========================================================= */
          <div className="p-6 sm:p-9 lg:px-11 lg:py-9 space-y-6 text-left">
            {/* 1. Editorial Header (Tanpa Tanda X) */}
            <div className="flex flex-col gap-3">
              <p className="font-mono text-[11px] sm:text-xs tracking-[0.18em] text-IvoryWhite/55 uppercase">
                {String(index + 1).padStart(2, '0')} &bull; {project.tag} &bull;{' '}
                {project.year}
              </p>

              <div>
                <h3 className="font-serif italic text-3xl sm:text-4xl lg:text-[42px] text-IvoryWhite leading-tight">
                  {project.title}
                </h3>
                <div className="flex flex-wrap items-center gap-3 mt-1.5 font-sans text-xs sm:text-sm text-IvoryWhite/65">
                  <span>{project.role}</span>
                  {project.team && <span>({project.team})</span>}
                </div>
              </div>


              {/* Action Links Bar */}
              <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                {renderLinks()}
              </div>
            </div>

            {/* 2. Main Showcase Frame (Rounded + HUD Badge + Left/Right Controls) */}
            <div className="relative w-full aspect-[16/9] rounded-[20px] bg-[#0B132B] border border-white/15 overflow-hidden group/viewer flex items-center justify-center">
              {activeSlide?.src ? (
                <img
                  src={activeSlide.src}
                  alt={`${project.title} - ${activeSlide.label}`}
                  decoding="async"
                  className="w-full h-full object-contain bg-[#060A19] transition-all duration-500"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-IvoryWhite/30">
                  <ImageIcon className="w-20 h-20 stroke-[1.4]" />
                </div>
              )}

              {/* Top-Left HUD Badge */}
              <div className="pointer-events-none absolute top-4 left-4 z-20 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#080E24]/80 backdrop-blur-md border border-white/15 font-mono text-[11px] text-IvoryWhite/90">
                <span className="text-SoftGold">{activeSlide.number}</span>
                <span className="text-IvoryWhite/40">/</span>
                <span>{String(validSlidesCount).padStart(2, '0')}</span>
                <span className="text-IvoryWhite/40">&bull;</span>
                <span>{activeSlide.label}</span>
              </div>

              {/* Prev / Next Overlay Buttons */}
              {validSlidesCount > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Previous slide"
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#080E24]/80 hover:bg-[#080E24] border border-white/15 flex items-center justify-center text-IvoryWhite/90 opacity-85 hover:opacity-100 hover:scale-105 transition-all cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Next slide"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#080E24]/80 hover:bg-[#080E24] border border-white/15 flex items-center justify-center text-IvoryWhite/90 opacity-85 hover:opacity-100 hover:scale-105 transition-all cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  {/* Bottom Pagination Dots */}
                  <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#080E24]/80 backdrop-blur-md border border-white/15">
                    {gallerySlides.map(
                      (s, idx) =>
                        s.src && (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveSlideIdx(idx)}
                            aria-label={`Select ${s.label}`}
                            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                              activeSlideIdx === idx
                                ? 'w-5 bg-gradient-to-r from-[#6C4AB6] to-[#E98BCB]'
                                : 'w-1.5 bg-IvoryWhite/40 hover:bg-IvoryWhite/75'
                            }`}
                          />
                        )
                    )}
                  </div>
                </>
              )}
            </div>

            {/* 3. Full-Width 3 Thumbnail Cards dengan Nomor & Label */}
            <div className="grid grid-cols-3 gap-3.5 sm:gap-5">
              {gallerySlides.map((shot, idx) => {
                const isSelected = activeSlideIdx === idx && Boolean(shot.src);

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={!shot.src}
                    onClick={() => {
                      if (shot.src) setActiveSlideIdx(idx);
                    }}
                    className={`relative rounded-[14px] overflow-hidden border transition-all duration-300 text-left group/thumb ${
                      shot.src ? 'cursor-pointer' : 'cursor-default opacity-45'
                    } ${
                      isSelected
                        ? 'border-[#E98BCB] ring-2 ring-[#E98BCB]/35 shadow-[0_8px_24px_rgba(233,139,203,0.25)]'
                        : 'border-white/12 hover:border-white/35'
                    }`}
                  >
                    <div className="relative w-full aspect-[16/9] bg-[#0B132B] overflow-hidden">
                      {shot.src ? (
                        <img
                          src={shot.src}
                          alt={`${project.title} ${shot.label}`}
                          loading="lazy"
                          decoding="async"
                          className={`w-full h-full object-cover object-top transition-all duration-300 ${
                            isSelected
                              ? 'opacity-100 scale-[1.02]'
                              : 'opacity-55 group-hover/thumb:opacity-85'
                          }`}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <ImageIcon className="w-7 h-7 text-IvoryWhite/30" />
                        </div>
                      )}

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A19]/90 via-[#060A19]/25 to-transparent" />

                      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px]">
                        <span className="truncate text-IvoryWhite/90">
                          <span className="text-SoftGold">{shot.number}</span>{' '}
                          &bull; {shot.label}
                        </span>
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            isSelected ? 'bg-[#E98BCB]' : 'bg-white/30'
                          }`}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* 4. Two-Column Problem & Solution + Tech Stack */}
            <div className="pt-3 border-t border-white/10 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-start">
                <div className="space-y-1.5">
                  <h4 className="font-serif text-base sm:text-lg tracking-wide text-SoftGold uppercase">
                    THE PROBLEM
                  </h4>
                  <p className="font-sans font-light text-xs sm:text-[13.5px] text-IvoryWhite/85 leading-relaxed">
                    {project.problem ?? project.description}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-serif text-base sm:text-lg tracking-wide text-SoftGold uppercase">
                    THE SOLUTION
                  </h4>
                  <p className="font-sans font-light text-xs sm:text-[13.5px] text-IvoryWhite/85 leading-relaxed">
                    {project.solution ?? project.description}
                  </p>
                </div>
              </div>

              {renderTechStack()}
            </div>
          </div>
        ) : (
          /* =========================================================
             LAYOUT B: UI/UX, MOBILE (Multi-Slide Swipe), & CLI (1 Gambar Kiri)
             ========================================================= */
          <div
            style={{ height: 520 }}
            className="w-full grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className="lg:col-span-5 h-full bg-[#162C52] border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden flex items-center justify-center">
              {project.tag === 'Mobile' ? (
                <MobileSwipePreview project={project} />
              ) : project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-[#0A1326]/80">
                  <ImageIcon className="w-24 h-24 stroke-[1.5]" />
                </div>
              )}
            </div>

            <div className="lg:col-span-7 h-full overflow-y-auto p-6 sm:p-10 lg:px-12 lg:py-9 flex flex-col text-left [scrollbar-width:thin] [scrollbar-color:rgba(108,74,182,0.6)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-[#6C4AB6]/60 [&::-webkit-scrollbar-thumb]:rounded-full">
              <div className="my-auto space-y-4">
                <div className="space-y-1.5">
                  <h4 className="font-serif text-base sm:text-lg tracking-wide text-SoftGold uppercase">
                    THE PROBLEM
                  </h4>
                  <p className="font-sans font-light text-xs sm:text-[13.5px] text-IvoryWhite/85 leading-relaxed">
                    {project.problem ?? project.description}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-serif text-base sm:text-lg tracking-wide text-SoftGold uppercase">
                    THE SOLUTION
                  </h4>
                  <p className="font-sans font-light text-xs sm:text-[13.5px] text-IvoryWhite/85 leading-relaxed">
                    {project.solution ?? project.description}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-serif text-base sm:text-lg tracking-wide text-SoftGold uppercase">
                    ROLE
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-md font-sans text-xs sm:text-sm text-IvoryWhite/90">
                    <span>{project.role}</span>
                    {project.team && <span>{project.team}</span>}
                  </div>
                </div>

                {renderTechStack()}
                <div className="pt-1">{renderLinks()}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function WorksSection() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});

  const activeProjects = useMemo(() => {
    if (activeCategory !== 'All') {
      return PROJECTS_BY_CATEGORY[activeCategory];
    }

    const seenIds = new Set<string>();
    const allUnique: ProjectItem[] = [];

    for (const tab of CATEGORY_TABS) {
      for (const project of PROJECTS_BY_CATEGORY[tab]) {
        if (!seenIds.has(project.id)) {
          seenIds.add(project.id);
          allUnique.push(project);
        }
      }
    }

    return allUnique
      .sort((a, b) => Number(b.year) - Number(a.year))
      .slice(0, 5);
  }, [activeCategory]);

  const total = activeProjects.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;
  const currentProject = activeProjects[safeIndex];

  const handleCategoryChange = (cat: Category) => {
    setActiveCategory(cat);
    setActiveIndex(0);
  };

  const handlePrev = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getRelativeOffset = (idx: number) => {
    if (total <= 1) return 0;
    let diff = idx - safeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="works"
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between py-16 sm:py-20 px-6 sm:px-12 lg:px-20 bg-gradient-to-b from-[#0A1026] via-[#11163A] to-IndigoBlue"
    >
      {/* === 1. LAYER BACKGROUND === */}
      <img
        src={nebulaTopLeft}
        alt=""
        className="absolute -top-6 -left-6 w-[52%] max-w-[740px] opacity-90 pointer-events-none select-none"
      />

      <motion.img
        src={cloudMid}
        alt=""
        animate={{ x: [-14, 14, -14], y: [-3, 3, -3] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[4%] right-[10%] w-[24%] max-w-[340px] opacity-85 pointer-events-none select-none"
      />

      <motion.img
        src={worksMoonImg}
        alt=""
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="absolute top-[2%] right-[3%] w-[140px] sm:w-[190px] lg:w-[150px] opacity-90 pointer-events-none select-none"
      />

      <motion.img
        src={cloudMid}
        alt=""
        style={{ scaleX: -1 }}
        animate={{ x: [12, -12, 12], y: [3, -3, 3] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[10%] -right-20 w-[22%] max-w-[310px] opacity-90 pointer-events-none select-none"
      />

      <img
        src={bgRight}
        alt=""
        className="absolute -bottom-4 -right-4 w-[58%] max-w-[840px] opacity-90 pointer-events-none select-none"
      />

      {WORKS_STARS.map((star, idx) => (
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

      <svg
        className="absolute bottom-[16%] left-[27%] hidden md:block w-8 h-8 text-[#D8B4E2]/45 pointer-events-none select-none z-10"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path d="M16 1C16 11 21 16 31 16C21 16 16 21 16 31C16 21 11 16 1 16C11 16 16 11 16 1Z" />
      </svg>
      <svg
        className="absolute bottom-[4%] right-[26%] hidden md:block w-8 h-8 text-[#D8B4E2]/45 pointer-events-none select-none z-10"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path d="M16 1C16 11 21 16 31 16C21 16 16 21 16 31C16 21 11 16 1 16C11 16 16 11 16 1Z" />
      </svg>

      {/* === 2. KONTEN UTAMA === */}
      <div className="relative z-20 max-w-7xl mx-auto w-full flex flex-col">
        {/* HEADER ROW */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <motion.img
              src={shootingStarImg}
              alt=""
              style={{ scaleX: -1 }}
              animate={{
                opacity: [0, 0.95, 0.95, 0],
                x: [18, 0, -14, -28],
                y: [-8, 0, 7, 14],
              }}
              transition={{
                duration: 2.4,
                times: [0, 0.25, 0.7, 1],
                ease: 'linear',
                repeat: Infinity,
                repeatDelay: 3,
              }}
              className="absolute -top-6 left-[135px] sm:left-[185px] lg:left-[180px] w-24 sm:w-28 pointer-events-none select-none"
            />

            <h2 className="text-4xl sm:text-5xl lg:text-[56px] leading-[1.15] text-IvoryWhite tracking-tight">
              <span className="font-sans font-normal">Featured </span>
              <span className="font-serif italic font-normal">Case</span>
              <br />
              <span className="font-serif italic font-normal">Studies</span>
            </h2>
          </motion.div>

          {/* Category Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap items-center gap-2.5 sm:gap-3"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  style={
                    isActive
                      ? {
                          background:
                            'linear-gradient(90deg, #6C4AB6 0%, #E98BCB 100%)',
                        }
                      : GRADIENT_PILL_BORDER
                  }
                  className={`font-mono text-xs sm:text-[13px] tracking-wider px-4 sm:px-5 py-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'text-IvoryWhite shadow-[0_0_20px_rgba(233,139,203,0.45)] scale-105'
                      : 'text-IvoryWhite/85 hover:text-SoftGold hover:scale-105'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* === 3. AREA 3D COVERFLOW CAROUSEL === */}
        <div
          style={{ perspective: 1300 }}
          className="relative my-auto py-6 flex items-center justify-center h-[450px] sm:h-[480px] w-full"
        >
          {activeProjects.map((project, idx) => {
            const offset = getRelativeOffset(idx);
            const absOffset = Math.abs(offset);

            if (absOffset > 2) return null;

            const isCenter = offset === 0;
            const translateX =
              offset === 0
                ? 0
                : offset === -1
                  ? -220
                  : offset === 1
                    ? 220
                    : offset === -2
                      ? -385
                      : 385;
            const scale = isCenter ? 1 : absOffset === 1 ? 0.86 : 0.74;
            const rotateY =
              offset === 0
                ? 0
                : offset === -1
                  ? 16
                  : offset === 1
                    ? -16
                    : offset === -2
                      ? 24
                      : -24;
            const zIndex = isCenter ? 30 : absOffset === 1 ? 20 : 10;

            return (
              <motion.div
                key={`${activeCategory}-${project.id}`}
                onClick={() => {
                  if (!isCenter) setActiveIndex(idx);
                }}
                animate={{
                  x: translateX,
                  scale,
                  rotateY,
                  opacity: isCenter ? 1 : absOffset === 1 ? 0.85 : 0.65,
                }}
                whileHover={
                  !isCenter
                    ? {
                        scale: scale + 0.03,
                        opacity: 0.95,
                      }
                    : undefined
                }
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ zIndex }}
                className={`absolute w-[310px] sm:w-[345px] h-[410px] sm:h-[440px] will-change-transform ${
                  !isCenter ? 'cursor-pointer hidden sm:block' : ''
                }`}
              >
                {isCenter ? (
                  <ActiveProjectCard
                    project={project}
                    index={idx}
                    total={total}
                    onOpenModal={() => setModalProject(project)}
                  />
                ) : (
                  <div className="relative w-full h-full rounded-[24px] bg-[#0B122C] border border-white/15 shadow-[0_20px_45px_rgba(0,0,0,0.75)] overflow-hidden flex flex-col justify-between">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover object-center opacity-75"
                      />
                    ) : (
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${project.coverGradient} opacity-80`}
                      />
                    )}
                    <div className="absolute inset-0 bg-[#0A1026]/45 backdrop-blur-[1px]" />

                    <div className="relative z-10 flex items-center justify-center pt-5 px-5">
                      <span
                        style={GRADIENT_PILL_BORDER}
                        className="font-mono text-[11px] tracking-wider px-3.5 py-1 rounded-full text-IvoryWhite/85"
                      >
                        {project.tag}
                      </span>
                    </div>

                    <div className="relative z-10 p-6 bg-gradient-to-t from-[#080C1F] via-[#080C1F]/80 to-transparent">
                      <h4 className="font-sans font-medium text-lg text-IvoryWhite/90">
                        {project.title}
                      </h4>
                      <p className="font-sans font-light text-xs text-IvoryWhite/65 line-clamp-2 mt-1">
                        {project.description}
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* === 4. AREA CAPSULE CONTROL BAWAH (Lebar Sama dengan Card: 310px / 345px) === */}
        {currentProject && (
          <div className="flex justify-center mt-4">
            <svg width="0" height="0" className="absolute pointer-events-none">
              <defs>
                <linearGradient
                  id="goldIvoryIconGrad"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="16%" stopColor="#F8F6EE" />
                  <stop offset="82%" stopColor="#D4B06A" />
                </linearGradient>
              </defs>
            </svg>

            <div className="relative flex items-center gap-3 sm:gap-3.5 w-[310px] sm:w-[345px] px-4 sm:px-5 py-3.5 rounded-full bg-transparent">
              <span
                aria-hidden="true"
                style={{
                  background:
                    'linear-gradient(180deg, #F8F6EE 16%, #D4B06A 82%)',
                  WebkitMask:
                    'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                  padding: '1.3px',
                }}
                className="pointer-events-none absolute inset-0 rounded-full"
              />

              <button
                onClick={handlePrev}
                aria-label="Previous project"
                className="relative z-10 shrink-0 hover:scale-110 active:scale-95 transition-transform cursor-pointer"
              >
                <PrevTrackIcon className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

              {/* Lingkaran Logo / Thumbnail Berputar */}
              <div className="relative z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#F8F6EE] p-[2px] overflow-hidden flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(240,215,154,0.28)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeCategory}-${currentProject.id}`}
                    initial={{ scale: 0.65, opacity: 0, rotate: -90 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0.65, opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full rounded-full overflow-hidden flex items-center justify-center"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 18,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                      className="w-full h-full flex items-center justify-center"
                    >
                      {currentProject.logo || currentProject.image ? (
                        <img
                          src={currentProject.logo ?? currentProject.image}
                          alt={currentProject.title}
                          className="w-full h-full object-cover rounded-full"
                        />
                      ) : (
                        <span className="font-serif italic text-xl font-semibold text-IndigoBlue select-none">
                          {currentProject.title.charAt(0)}
                        </span>
                      )}
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Info Project Name, Role, Year (Flex-1 + Marquee Otomatis) */}
              <div className="relative z-10 flex-1 min-w-0 text-left overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeCategory}-${currentProject.id}-info`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                  >
                    <MarqueeText
                      text={currentProject.title}
                      className="font-serif text-base sm:text-lg text-[#F8F6EE] leading-tight"
                    />
                    <MarqueeText
                      text={currentProject.role}
                      className="font-sans text-xs text-[#F8F6EE]/90 leading-snug"
                    />
                    <p className="font-sans text-xs text-[#F8F6EE]/85 leading-snug">
                      {currentProject.year}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <button
                onClick={() => toggleLike(currentProject.id)}
                aria-label="Like project"
                className="relative z-10 shrink-0 text-[#E98BCB] hover:scale-115 active:scale-95 transition-transform cursor-pointer"
              >
                <Heart
                  strokeWidth={2.2}
                  className={`w-5 h-5 transition-colors ${
                    likedIds[currentProject.id] ? 'fill-[#E98BCB]' : ''
                  }`}
                />
              </button>

              <button
                onClick={handleNext}
                aria-label="Next project"
                className="relative z-10 shrink-0 hover:scale-110 active:scale-95 transition-transform cursor-pointer"
              >
                <NextTrackIcon className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* === 5. FULL-PAGE ROTATING CASE STUDY MODAL === */}
      <AnimatePresence>
        {modalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setModalProject(null)}
            style={{ perspective: 1600 }}
            className="fixed inset-0 z-50 bg-[#050817]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <CaseStudyModalCard project={modalProject} index={safeIndex} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
