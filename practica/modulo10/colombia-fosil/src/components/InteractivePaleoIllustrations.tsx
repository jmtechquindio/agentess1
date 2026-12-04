import React from 'react';
import { Episode } from '../types';

interface PaleoIllustrationProps {
  theme: Episode['keyVisualTheme'];
  title: string;
  className?: string;
}

export const PaleoIllustration: React.FC<PaleoIllustrationProps> = ({ theme, title, className = 'w-full h-48' }) => {
  switch (theme) {
    case 'snake':
      return (
        <div className={`relative overflow-hidden rounded-t-lg bg-stone-900 ${className}`}>
          <svg viewBox="0 0 600 340" className="w-full h-full object-cover">
            <defs>
              <linearGradient id="swampWater" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1e2922" />
                <stop offset="60%" stopColor="#14211a" />
                <stop offset="100%" stopColor="#0d1611" />
              </linearGradient>
              <linearGradient id="snakeSkin" x1="0%" y1="0%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#3d4e3b" />
                <stop offset="50%" stopColor="#556b4f" />
                <stop offset="100%" stopColor="#2c382b" />
              </linearGradient>
              <linearGradient id="sunMist" x1="20%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#d4af37" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect width="600" height="340" fill="url(#swampWater)" />
            {/* Sun rays through mist */}
            <polygon points="120,0 260,0 380,340 180,340" fill="url(#sunMist)" />
            <polygon points="280,0 420,0 520,340 320,340" fill="url(#sunMist)" />
            {/* Distant Paleocene palms */}
            <g stroke="#1c2c22" strokeWidth="2" opacity="0.6">
              <path d="M60,200 Q80,120 70,40" fill="none" strokeWidth="5" />
              <path d="M70,40 Q30,60 10,90 M70,40 Q90,30 130,50 M70,40 Q110,70 120,110 M70,40 Q40,30 20,40" fill="none" strokeWidth="3" />
              <path d="M540,220 Q510,130 520,30" fill="none" strokeWidth="6" />
              <path d="M520,30 Q470,50 450,90 M520,30 Q550,20 580,45 M520,30 Q560,70 570,110" fill="none" strokeWidth="3" />
            </g>
            {/* Water surface ripples */}
            <ellipse cx="280" cy="240" rx="180" ry="16" fill="none" stroke="#3b5243" strokeWidth="1.5" opacity="0.4" />
            <ellipse cx="340" cy="250" rx="120" ry="10" fill="none" stroke="#4c6654" strokeWidth="1" opacity="0.5" />
            {/* Titanoboa coiled body */}
            <path
              d="M-20,290 C90,260 130,220 220,230 C310,240 340,190 420,195 C490,200 520,250 620,240"
              fill="none"
              stroke="url(#snakeSkin)"
              strokeWidth="48"
              strokeLinecap="round"
            />
            {/* Head and eyes */}
            <ellipse cx="440" cy="192" rx="36" ry="24" fill="#364534" transform="rotate(-6 440 192)" />
            <circle cx="458" cy="186" r="4" fill="#d97706" />
            <circle cx="458" cy="186" r="1.5" fill="#18181b" />
            {/* Dorsal pattern spots */}
            <ellipse cx="140" cy="245" rx="14" ry="9" fill="#202920" opacity="0.8" />
            <ellipse cx="230" cy="232" rx="16" ry="10" fill="#202920" opacity="0.8" />
            <ellipse cx="320" cy="215" rx="18" ry="11" fill="#202920" opacity="0.8" />
            {/* Water reflections and highlights */}
            <path d="M120,260 Q180,255 240,262 M290,235 Q350,230 400,238" stroke="#8ca893" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4" />
            {/* Foreground giant ferns */}
            <g fill="#1f3326" opacity="0.9">
              <path d="M-10,340 C20,260 80,240 110,270 C60,290 20,320 -10,340 Z" />
              <path d="M520,340 C500,270 450,260 430,290 C470,305 500,325 520,340 Z" />
            </g>
          </svg>
        </div>
      );

    case 'marine-reptile':
      return (
        <div className={`relative overflow-hidden rounded-t-lg bg-cyan-950 ${className}`}>
          <svg viewBox="0 0 600 340" className="w-full h-full object-cover">
            <defs>
              <linearGradient id="cretaceousOcean" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0891b2" />
                <stop offset="40%" stopColor="#0e7490" />
                <stop offset="100%" stopColor="#155e75" />
              </linearGradient>
              <linearGradient id="pliosaurBody" x1="0%" y1="0%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="70%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>
            <rect width="600" height="340" fill="url(#cretaceousOcean)" />
            {/* Sun rays penetrating water */}
            <polygon points="180,0 240,0 360,340 260,340" fill="#ffffff" opacity="0.12" />
            <polygon points="340,0 410,0 520,340 430,340" fill="#ffffff" opacity="0.09" />
            <polygon points="60,0 110,0 180,340 120,340" fill="#ffffff" opacity="0.1" />
            {/* Distant ammonites in water column */}
            <g opacity="0.35" stroke="#cbd5e1" strokeWidth="1.5" fill="none">
              <ellipse cx="140" cy="90" rx="16" ry="12" />
              <ellipse cx="140" cy="90" rx="9" ry="7" />
              <ellipse cx="490" cy="110" rx="22" ry="16" />
              <ellipse cx="490" cy="110" rx="12" ry="9" />
            </g>
            {/* Monquirasaurus body */}
            {/* Back flipper (far) */}
            <polygon points="210,170 170,120 150,150" fill="#1e293b" opacity="0.8" />
            {/* Front flipper (far) */}
            <polygon points="360,170 330,90 300,120" fill="#1e293b" opacity="0.8" />
            {/* Main torso and tail */}
            <path
              d="M100,195 Q140,190 200,180 Q320,165 420,185 Q480,190 510,195 Q470,210 390,215 Q260,225 180,205 Z"
              fill="url(#pliosaurBody)"
            />
            {/* Front flipper (near, large) */}
            <path
              d="M330,200 C320,260 270,300 240,310 C260,280 290,240 310,200 Z"
              fill="#1e293b"
            />
            {/* Rear flipper (near) */}
            <path
              d="M190,198 C180,240 150,270 130,280 C145,250 170,225 180,198 Z"
              fill="#1e293b"
            />
            {/* Massive pliosaur head & jaws */}
            <path
              d="M400,185 Q460,180 520,195 Q470,210 400,212 Z"
              fill="#0f172a"
            />
            {/* Eye and snout details */}
            <circle cx="450" cy="189" r="4" fill="#fbbf24" />
            <circle cx="450" cy="189" r="1.5" fill="#000000" />
            {/* Sharp conical teeth hints */}
            <path d="M475,198 L478,203 L481,198 M490,197 L493,202 L496,197 M505,196 L507,200 L509,196" stroke="#f8fafc" strokeWidth="1.5" fill="none" opacity="0.7" />
            {/* Ventral pale countershading */}
            <path d="M220,205 Q320,218 390,210 Q320,206 220,205 Z" fill="#94a3b8" opacity="0.4" />
          </svg>
        </div>
      );

    case 'ammonite':
      return (
        <div className={`relative overflow-hidden rounded-t-lg bg-stone-900 ${className}`}>
          <svg viewBox="0 0 600 340" className="w-full h-full object-cover">
            <defs>
              <radialGradient id="fossilLight" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#44403c" />
                <stop offset="80%" stopColor="#1c1917" />
                <stop offset="100%" stopColor="#0c0a09" />
              </radialGradient>
              <linearGradient id="goldRib" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#d97706" />
                <stop offset="50%" stopColor="#b45309" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>
            </defs>
            <rect width="600" height="340" fill="url(#fossilLight)" />
            {/* Matrix texture background */}
            <g stroke="#292524" strokeWidth="1" opacity="0.5">
              <line x1="0" y1="80" x2="600" y2="75" />
              <line x1="0" y1="170" x2="600" y2="175" />
              <line x1="0" y1="260" x2="600" y2="255" />
            </g>
            {/* Ammonite spiral shell */}
            <g transform="translate(300, 170)">
              {/* Outer whorls */}
              <circle cx="0" cy="0" r="130" fill="none" stroke="#78716c" strokeWidth="24" opacity="0.9" />
              <circle cx="10" cy="-5" r="95" fill="none" stroke="#a8a29e" strokeWidth="20" opacity="0.95" />
              <circle cx="15" cy="-8" r="65" fill="none" stroke="#d6d3d1" strokeWidth="16" />
              <circle cx="18" cy="-10" r="40" fill="none" stroke="#e7e5e4" strokeWidth="12" />
              <circle cx="20" cy="-12" r="20" fill="none" stroke="#f5f5f4" strokeWidth="8" />
              <circle cx="21" cy="-13" r="8" fill="#d97706" />
              {/* Radial ribs (costae) */}
              {Array.from({ length: 36 }).map((_, i) => {
                const angle = (i * 10 * Math.PI) / 180;
                const r1 = 30 + (i * 2.8);
                const r2 = r1 + 18;
                const x1 = Math.cos(angle) * r1;
                const y1 = Math.sin(angle) * r1;
                const x2 = Math.cos(angle) * r2;
                const y2 = Math.sin(angle) * r2;
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#d97706"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity={0.85}
                  />
                );
              })}
              {/* Suture lines (ammonitic pattern) */}
              <path
                d="M-90,-40 Q-85,-55 -80,-40 Q-75,-60 -70,-45 Q-65,-70 -60,-50"
                stroke="#fef3c7"
                strokeWidth="1.5"
                fill="none"
                opacity="0.7"
              />
              <path
                d="M-50,60 Q-45,75 -40,60 Q-35,80 -30,65 Q-25,90 -20,70"
                stroke="#fef3c7"
                strokeWidth="1.5"
                fill="none"
                opacity="0.7"
              />
            </g>
            {/* Museum millimeter scale bar */}
            <g transform="translate(420, 290)">
              <rect x="0" y="0" width="120" height="6" fill="#f5f5f4" />
              <rect x="0" y="0" width="60" height="6" fill="#1c1917" />
              <text x="60" y="-6" textAnchor="middle" fill="#a8a29e" fontSize="10" fontFamily="sans-serif">
                5 cm
              </text>
            </g>
          </svg>
        </div>
      );

    case 'caiman':
      return (
        <div className={`relative overflow-hidden rounded-t-lg bg-emerald-950 ${className}`}>
          <svg viewBox="0 0 600 340" className="w-full h-full object-cover">
            <defs>
              <linearGradient id="mioceneRiver" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1e3a2f" />
                <stop offset="60%" stopColor="#142820" />
                <stop offset="100%" stopColor="#0b1712" />
              </linearGradient>
            </defs>
            <rect width="600" height="340" fill="url(#mioceneRiver)" />
            {/* Mud bank and river reeds */}
            <path d="M0,260 Q180,240 380,270 Q520,290 600,280 L600,340 L0,340 Z" fill="#2d241c" />
            {/* Purussaurus silhouette & armored scutes */}
            {/* Body */}
            <path
              d="M60,250 Q160,210 320,215 Q460,205 540,230 Q440,265 300,260 Q180,270 60,250 Z"
              fill="#1b2820"
            />
            {/* Massive broad skull */}
            <path
              d="M380,215 Q440,210 520,225 Q545,232 540,242 Q490,252 420,248 Z"
              fill="#141f18"
            />
            {/* Eye ridge bulbous */}
            <ellipse cx="440" cy="214" rx="10" ry="7" fill="#27382c" />
            <circle cx="442" cy="213" r="3.5" fill="#f59e0b" />
            <circle cx="442" cy="213" r="1.5" fill="#000000" />
            {/* Armored osteoderms on back */}
            <g fill="#2d4234">
              <polygon points="200,225 210,215 220,225" />
              <polygon points="230,223 240,213 250,223" />
              <polygon points="260,220 270,210 280,220" />
              <polygon points="290,218 300,208 310,218" />
              <polygon points="320,216 330,206 340,216" />
              <polygon points="350,216 360,207 370,216" />
            </g>
            {/* Heavy tail extending left */}
            <path d="M60,250 C-10,265 -50,290 -80,310" stroke="#141f18" strokeWidth="26" strokeLinecap="round" fill="none" />
            {/* Water reflections */}
            <path d="M360,255 Q450,250 530,256" stroke="#4a7c59" strokeWidth="2" fill="none" opacity="0.6" />
            {/* Reeds on mudbank */}
            <g stroke="#3a5a40" strokeWidth="2">
              <line x1="80" y1="280" x2="70" y2="180" />
              <line x1="90" y1="285" x2="88" y2="190" />
              <line x1="105" y1="290" x2="115" y2="175" />
              <line x1="560" y1="310" x2="570" y2="200" />
              <line x1="575" y1="315" x2="590" y2="210" />
            </g>
          </svg>
        </div>
      );

    case 'andes-mountain':
    case 'mountain-marine':
      return (
        <div className={`relative overflow-hidden rounded-t-lg bg-stone-800 ${className}`}>
          <svg viewBox="0 0 600 340" className="w-full h-full object-cover">
            <defs>
              <linearGradient id="mountainSky" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0284c7" />
                <stop offset="50%" stopColor="#bae6fd" />
                <stop offset="100%" stopColor="#fef3c7" />
              </linearGradient>
            </defs>
            <rect width="600" height="340" fill="url(#mountainSky)" />
            {/* Distant Andean peaks */}
            <polygon points="40,260 160,110 280,260" fill="#475569" opacity="0.5" />
            <polygon points="200,260 340,80 480,260" fill="#334155" opacity="0.7" />
            <polygon points="380,260 500,120 620,260" fill="#475569" opacity="0.5" />
            {/* Folded sedimentary strata on closer mountain (anticline fold) */}
            <path
              d="M-20,340 Q160,160 320,180 Q460,200 620,340 Z"
              fill="#57534e"
            />
            {/* Chevron fold bands inside the mountain */}
            <g fill="none" strokeWidth="6">
              <path d="M20,340 Q180,210 320,220 Q440,230 580,340" stroke="#78716c" />
              <path d="M40,340 Q190,230 320,240 Q430,250 560,340" stroke="#d97706" opacity="0.8" />
              <path d="M60,340 Q200,250 320,260 Q420,270 540,340" stroke="#a8a29e" />
              <path d="M80,340 Q210,270 320,280 Q410,290 520,340" stroke="#44403c" />
            </g>
            {/* Páramo vegetation (frailejones) on foreground slope */}
            <g fill="#ca8a04" stroke="#713f12" strokeWidth="1">
              <rect x="120" y="270" width="8" height="24" rx="3" fill="#78350f" />
              <circle cx="124" cy="265" r="14" fill="#eab308" opacity="0.9" />
              <rect x="160" y="285" width="6" height="18" rx="2" fill="#78350f" />
              <circle cx="163" cy="280" r="10" fill="#eab308" opacity="0.9" />
            </g>
            {/* Marine fossil highlighted on summit */}
            <g transform="translate(320, 180)">
              <circle cx="0" cy="0" r="12" fill="#ffffff" opacity="0.9" />
              <path d="M-6,0 Q0,-6 6,0 Q0,6 -6,0" stroke="#0284c7" strokeWidth="1.5" fill="none" />
            </g>
          </svg>
        </div>
      );

    case 'strata':
    case 'sediments':
    case 'dating':
      return (
        <div className={`relative overflow-hidden rounded-t-lg bg-stone-900 ${className}`}>
          <svg viewBox="0 0 600 340" className="w-full h-full object-cover">
            {/* Stratigraphic layers */}
            <rect x="0" y="0" width="600" height="60" fill="#78716c" />
            <rect x="0" y="60" width="600" height="50" fill="#a8a29e" />
            <rect x="0" y="110" width="600" height="70" fill="#57534e" />
            <rect x="0" y="180" width="600" height="40" fill="#d97706" opacity="0.75" />
            <rect x="0" y="220" width="600" height="60" fill="#44403c" />
            <rect x="0" y="280" width="600" height="60" fill="#292524" />
            {/* Fine layer laminations */}
            {Array.from({ length: 24 }).map((_, i) => (
              <line
                key={i}
                x1="0"
                y1={i * 14}
                x2="600"
                y2={i * 14 + (i % 2 === 0 ? 2 : -2)}
                stroke="#1c1917"
                strokeWidth="1"
                opacity="0.3"
              />
            ))}
            {/* Embedded fossil silhouettes in strata */}
            <g transform="translate(140, 140)" opacity="0.8">
              <ellipse cx="0" cy="0" rx="18" ry="12" fill="#d6d3d1" />
              <path d="M-10,0 Q0,-8 10,0 Q0,8 -10,0" stroke="#1c1917" strokeWidth="1.5" fill="none" />
            </g>
            <g transform="translate(420, 245)" opacity="0.85">
              <circle cx="0" cy="0" r="16" fill="none" stroke="#f59e0b" strokeWidth="3" />
              <circle cx="0" cy="0" r="8" fill="none" stroke="#f59e0b" strokeWidth="2" />
            </g>
            {/* Geologist Jacob Staff / Scale ruler */}
            <g transform="translate(530, 40)">
              <rect x="0" y="0" width="12" height="250" fill="#ef4444" />
              {Array.from({ length: 5 }).map((_, i) => (
                <rect key={i} x="0" y={i * 50} width="12" height="25" fill="#f8fafc" />
              ))}
            </g>
          </svg>
        </div>
      );

    case 'desert-miocene':
      return (
        <div className={`relative overflow-hidden rounded-t-lg bg-amber-950 ${className}`}>
          <svg viewBox="0 0 600 340" className="w-full h-full object-cover">
            <defs>
              <linearGradient id="tatacoaSky" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="60%" stopColor="#fed7aa" />
                <stop offset="100%" stopColor="#ffedd5" />
              </linearGradient>
            </defs>
            <rect width="600" height="340" fill="url(#tatacoaSky)" />
            {/* Tatacoa Red Canyon Gullies */}
            <polygon points="-10,340 80,180 180,340" fill="#9a3412" />
            <polygon points="120,340 240,160 360,340" fill="#b45309" />
            <polygon points="300,340 430,170 540,340" fill="#9a3412" />
            <polygon points="460,340 560,190 620,340" fill="#78350f" />
            {/* Horizontal clay strata lines in the badlands */}
            <g stroke="#451a03" strokeWidth="2" opacity="0.6">
              <line x1="30" y1="240" x2="130" y2="245" />
              <line x1="50" y1="280" x2="150" y2="285" />
              <line x1="180" y1="220" x2="300" y2="225" />
              <line x1="190" y1="270" x2="320" y2="275" />
              <line x1="360" y1="230" x2="480" y2="235" />
            </g>
            {/* Desert cacti silhouettes */}
            <g fill="#14532d">
              <rect x="220" y="270" width="6" height="30" rx="3" />
              <path d="M214,285 L220,285 M214,280 L214,285" stroke="#14532d" strokeWidth="3" />
              <path d="M226,288 L232,288 M232,283 L232,288" stroke="#14532d" strokeWidth="3" />
            </g>
          </svg>
        </div>
      );

    default:
      // Elegant museum editorial placeholder
      return (
        <div className={`relative overflow-hidden rounded-t-lg bg-stone-850 flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 bg-gradient-to-br from-stone-800 via-stone-900 to-stone-950 opacity-90" />
          <div className="relative text-center p-6">
            <span className="text-xs uppercase tracking-widest text-amber-500 font-mono block mb-1">
              COLOMBIA FÓSIL · REGISTRO PALEONTOLÓGICO
            </span>
            <span className="text-base font-serif text-stone-200 block max-w-sm mx-auto">
              {title}
            </span>
          </div>
        </div>
      );
  }
};
