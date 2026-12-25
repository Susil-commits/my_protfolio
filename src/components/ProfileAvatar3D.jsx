import { useState, useRef } from 'react';
import { personal } from '../data/portfolio';
import SafeImage from './SafeImage';

export default function ProfileAvatar3D() {
  const containerRef = useRef(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [shine, setShine] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Up to 25deg 3D tilt
    const rotateX = ((y - centerY) / centerY) * -25;
    const rotateY = ((x - centerX) / centerX) * 25;

    setRotate({ x: rotateX, y: rotateY });
    setShine({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.55,
    });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
    setShine({ x: 50, y: 50, opacity: 0 });
  };

  return (
    <div className="reveal-scale flex justify-center mb-8 select-none">
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative cursor-pointer group"
        style={{ perspective: 1200, width: 204, height: 204 }}
      >
        {/* Subtle outer geometric ring */}
        <div
          className="absolute -inset-3 rounded-[28px] border border-dashed border-slate-300/70 dark:border-white/[0.1] pointer-events-none transition-transform duration-500 group-hover:scale-105 group-hover:border-[#ff6363]/35"
        />

        {/* Pulsing ambient halo */}
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            inset: '-24px',
            background: isHovered
              ? 'radial-gradient(circle, rgba(255, 99, 99, 0.22) 0%, rgba(99, 161, 255, 0.15) 50%, transparent 70%)'
              : 'radial-gradient(circle, rgba(255, 99, 99, 0.1) 0%, transparent 60%)',
            filter: 'blur(20px)',
            transition: 'all 0.7s ease',
            transform: isHovered ? 'scale(1.2)' : 'scale(1)',
            animation: 'glowPulse 5s ease-in-out infinite',
          }}
        />

        {/* 3D Tilting Frame */}
        <div
          className="relative w-full h-full transition-transform duration-200 ease-out"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) ${isHovered ? 'scale3d(1.06, 1.06, 1.06)' : 'scale3d(1, 1, 1)'}`,
            willChange: 'transform',
          }}
        >
          {/* Chromatic aberration outer glow on hover */}
          <div
            className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{
              transform: 'translateZ(2px)',
              opacity: isHovered ? 1 : 0,
              transition: 'opacity 0.3s ease',
              boxShadow: isHovered
                ? `
                  0 0 0 1px rgba(255, 99, 99, 0.4),
                  4px 0 20px -4px rgba(255, 99, 99, 0.3),
                  -4px 0 20px -4px rgba(99, 161, 255, 0.3),
                  0 25px 50px -12px rgba(0, 0, 0, 0.35)
                `
                : 'none',
            }}
          />

          {/* Gradient border frame */}
          <div
            className="absolute inset-0 rounded-3xl"
            style={{
              padding: '2px',
              background: 'linear-gradient(135deg, #ff6363, #63a1ff, #59d499, #ff6363)',
              backgroundSize: '300% 300%',
              animation: 'gradientShift 5s ease infinite',
              transform: 'translateZ(5px)',
            }}
          >
            <div
              className="w-full h-full rounded-[22px]"
              style={{ background: 'var(--theme-obsidian)' }}
            />
          </div>

          {/* Avatar picture container */}
          <div
            className="absolute inset-0 rounded-2xl overflow-hidden"
            style={{
              transform: 'translateZ(18px)',
              border: '1px solid rgba(255, 99, 99, 0.25)',
            }}
          >
            <SafeImage
              src={personal.avatar}
              alt={personal.name}
              title={personal.name}
              loading="eager"
              className="w-full h-full object-cover object-top transition-transform duration-500"
              style={{
                transform: isHovered ? 'scale(1.08)' : 'scale(1)',
                filter: isHovered ? 'brightness(1.05) contrast(1.02)' : 'none',
              }}
            />

            {/* Specular holographic shine */}
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-300"
              style={{
                opacity: shine.opacity,
                background: `radial-gradient(circle at ${shine.x}% ${shine.y}%, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.08) 40%, transparent 70%)`,
                mixBlendMode: 'overlay',
              }}
            />

            {/* Chromatic aberration edge on hover */}
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-300"
              style={{
                opacity: isHovered ? 0.65 : 0,
                background: 'linear-gradient(135deg, rgba(255, 99, 99, 0.14) 0%, transparent 50%, rgba(99, 161, 255, 0.12) 100%)',
                mixBlendMode: 'overlay',
              }}
            />

            {/* Inner rim shadow */}
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1)' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
