import { useId } from 'react';
import type { IllustrationKey } from '../data/catalog';

interface ProductIllustrationProps {
  kind: IllustrationKey;
  className?: string;
}

export function ProductIllustration({ kind, className = '' }: ProductIllustrationProps) {
  const uid = useId().replace(/:/g, '');
  const patternId = `grid-${kind}-${uid}`;

  return (
    <div
      className={`relative flex items-center justify-center w-full h-full overflow-hidden bg-[#F5F5F6] dark:bg-[#19191B] transition-colors duration-200 ${className}`}
    >
      {/* Subtle architectural grid lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.35] dark:opacity-[0.18] pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <pattern id={patternId} width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              className="text-neutral-300 dark:text-neutral-700"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      {/* Studio subject SVG */}
      <svg
        viewBox="0 0 200 150"
        className="relative z-10 w-[78%] h-[78%] transition-transform duration-300 group-hover:scale-[1.04]"
        aria-hidden="true"
      >
        {renderGraphic(kind)}
      </svg>
    </div>
  );
}

function renderGraphic(kind: IllustrationKey) {
  switch (kind) {
    case 'notebook':
      return (
        <g>
          {/* Shadow */}
          <rect x="52" y="22" width="96" height="114" rx="6" className="fill-neutral-300/60 dark:fill-black/50" />
          {/* Cover */}
          <rect
            x="48"
            y="18"
            width="96"
            height="114"
            rx="6"
            className="fill-white dark:fill-[#242427] stroke-neutral-800 dark:stroke-neutral-300"
            strokeWidth="2"
          />
          {/* Orange Accent Band */}
          <rect x="48" y="34" width="96" height="16" fill="#F37021" />
          <rect x="64" y="64" width="56" height="6" rx="3" className="fill-neutral-800 dark:fill-neutral-200" />
          <rect x="64" y="76" width="40" height="4" rx="2" className="fill-neutral-400 dark:fill-neutral-500" />
          {/* Spiral coils */}
          {[28, 42, 56, 70, 84, 98, 112].map((y) => (
            <g key={y}>
              <circle cx="48" cy={y} r="3" className="fill-neutral-900 dark:fill-neutral-100" />
              <path
                d={`M40 ${y} C42 ${y - 4}, 47 ${y - 4}, 48 ${y}`}
                fill="none"
                stroke="#F37021"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
      );

    case 'gel_pens':
      return (
        <g>
          {/* Pen 1 (Orange) */}
          <g transform="rotate(-14 100 75)">
            <rect x="54" y="32" width="12" height="78" rx="3" fill="#F37021" />
            <polygon points="54,110 66,110 60,126" className="fill-neutral-800 dark:fill-neutral-200" />
            <rect x="54" y="26" width="12" height="10" rx="2" className="fill-neutral-900 dark:fill-neutral-100" />
            <rect x="65" y="34" width="3" height="22" rx="1.5" className="fill-neutral-700 dark:fill-neutral-300" />
          </g>
          {/* Pen 2 (Charcoal) */}
          <g transform="rotate(-2 100 75)">
            <rect
              x="92"
              y="26"
              width="13"
              height="84"
              rx="3"
              className="fill-neutral-900 dark:fill-neutral-100"
            />
            <rect x="92" y="88" width="13" height="14" fill="#F37021" />
            <polygon points="92,110 105,110 98.5,126" className="fill-neutral-500 dark:fill-neutral-400" />
          </g>
          {/* Pen 3 (White) */}
          <g transform="rotate(10 100 75)">
            <rect
              x="128"
              y="32"
              width="12"
              height="78"
              rx="3"
              className="fill-white dark:fill-[#2B2B2F] stroke-neutral-800 dark:stroke-neutral-300"
              strokeWidth="2"
            />
            <rect x="128" y="32" width="12" height="12" rx="2" fill="#F37021" />
            <polygon points="128,110 140,110 134,125" className="fill-neutral-800 dark:fill-neutral-200" />
          </g>
        </g>
      );

    case 'backpack':
      return (
        <g>
          {/* Top handle */}
          <path
            d="M84 26 C84 14, 116 14, 116 26"
            fill="none"
            stroke="#F37021"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Main body */}
          <rect
            x="56"
            y="28"
            width="88"
            height="100"
            rx="22"
            className="fill-neutral-900 dark:fill-[#252528] stroke-neutral-800 dark:stroke-neutral-300"
            strokeWidth="2"
          />
          {/* Flap trim */}
          <path
            d="M56 58 Q100 70 144 58"
            fill="none"
            stroke="#F37021"
            strokeWidth="3"
          />
          {/* Front pocket */}
          <rect
            x="70"
            y="78"
            width="60"
            height="36"
            rx="10"
            className="fill-neutral-800 dark:fill-[#1A1A1D] stroke-neutral-600 dark:stroke-neutral-400"
            strokeWidth="1.5"
          />
          {/* Zipper pull */}
          <rect x="78" y="88" width="44" height="3" rx="1.5" fill="#F37021" />
          <rect x="94" y="42" width="12" height="12" rx="3" fill="#F37021" />
        </g>
      );

    case 'geometry_set':
      return (
        <g>
          {/* Set square triangle */}
          <polygon
            points="44,118 44,32 132,118"
            className="fill-white/80 dark:fill-[#26262A] stroke-neutral-800 dark:stroke-neutral-200"
            strokeWidth="2.2"
          />
          <polygon
            points="60,104 60,64 100,104"
            className="fill-[#F5F5F6] dark:fill-[#19191B] stroke-neutral-400 dark:stroke-neutral-500"
            strokeWidth="1.5"
          />
          {/* Protractor arc */}
          <path
            d="M84 118 A40 40 0 0 1 164 118 Z"
            fill="#F37021"
            fillOpacity="0.88"
            className="stroke-neutral-900 dark:stroke-white"
            strokeWidth="1.5"
          />
          {/* Compass */}
          <line x1="124" y1="24" x2="104" y2="96" className="stroke-neutral-900 dark:stroke-white" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="124" y1="24" x2="144" y2="96" className="stroke-neutral-900 dark:stroke-white" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="124" cy="24" r="6" fill="#F37021" />
        </g>
      );

    case 'lever_files':
      return (
        <g>
          {/* Back binder */}
          <rect
            x="48"
            y="24"
            width="28"
            height="104"
            rx="3"
            className="fill-neutral-900 dark:fill-neutral-200"
          />
          <rect x="52" y="40" width="20" height="22" rx="2" className="fill-white dark:fill-neutral-800" />
          <circle cx="62" cy="108" r="5" fill="#F37021" />

          {/* Middle binder */}
          <rect x="84" y="24" width="28" height="104" rx="3" fill="#F37021" />
          <rect x="88" y="40" width="20" height="22" rx="2" fill="#FFFFFF" />
          <circle cx="98" cy="108" r="5" fill="#111111" />

          {/* Front tilted binder */}
          <g transform="rotate(6 134 76)">
            <rect
              x="120"
              y="24"
              width="28"
              height="104"
              rx="3"
              className="fill-white dark:fill-[#2B2B30] stroke-neutral-800 dark:stroke-neutral-300"
              strokeWidth="2"
            />
            <rect x="124" y="40" width="20" height="22" rx="2" fill="#F37021" />
            <circle cx="134" cy="108" r="5" className="fill-neutral-800 dark:fill-neutral-200" />
          </g>
        </g>
      );

    case 'stapler':
      return (
        <g>
          {/* Base */}
          <rect x="40" y="98" width="120" height="14" rx="4" className="fill-neutral-900 dark:fill-neutral-200" />
          {/* Anvil plate */}
          <rect x="46" y="94" width="28" height="4" rx="2" fill="#F37021" />
          {/* Top arm */}
          <path
            d="M42 78 L148 54 C156 52, 162 60, 158 70 L152 98 L136 98 L136 78 L42 90 Z"
            className="fill-white dark:fill-[#29292E] stroke-neutral-900 dark:stroke-neutral-200"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Orange grip cap */}
          <path d="M42 78 L120 60 L122 72 L42 86 Z" fill="#F37021" />
        </g>
      );

    case 'a4_paper':
      return (
        <g>
          {/* Stack layers */}
          <rect
            x="48"
            y="42"
            width="104"
            height="84"
            rx="3"
            className="fill-neutral-200 dark:fill-neutral-700 stroke-neutral-400 dark:stroke-neutral-500"
            strokeWidth="1.5"
          />
          <rect
            x="48"
            y="34"
            width="104"
            height="84"
            rx="3"
            className="fill-neutral-100 dark:fill-neutral-800 stroke-neutral-400 dark:stroke-neutral-500"
            strokeWidth="1.5"
          />
          {/* Top wrapped ream */}
          <rect
            x="48"
            y="24"
            width="104"
            height="84"
            rx="3"
            className="fill-white dark:fill-[#262629] stroke-neutral-800 dark:stroke-neutral-200"
            strokeWidth="2"
          />
          <rect x="48" y="54" width="104" height="24" fill="#F37021" />
          <text
            x="100"
            y="71"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="14"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            A4 · 80g
          </text>
        </g>
      );

    case 'desk_organizer':
      return (
        <g>
          {/* Back tall compartment */}
          <rect
            x="44"
            y="32"
            width="42"
            height="88"
            rx="4"
            className="fill-neutral-900 dark:fill-[#26262A] stroke-neutral-700 dark:stroke-neutral-400"
            strokeWidth="2"
          />
          {/* Pen sticking out */}
          <line x1="65" y1="18" x2="65" y2="48" stroke="#F37021" strokeWidth="6" strokeLinecap="round" />
          {/* Front compartments */}
          <rect
            x="90"
            y="58"
            width="66"
            height="62"
            rx="4"
            className="fill-neutral-800 dark:fill-[#1F1F22] stroke-neutral-700 dark:stroke-neutral-400"
            strokeWidth="2"
          />
          {/* Drawer */}
          <rect
            x="96"
            y="92"
            width="54"
            height="22"
            rx="3"
            className="fill-white dark:fill-neutral-300"
          />
          <rect x="114" y="101" width="18" height="4" rx="2" fill="#F37021" />
        </g>
      );

    case 'color_print':
      return (
        <g>
          {/* Printer body */}
          <rect
            x="38"
            y="52"
            width="124"
            height="54"
            rx="8"
            className="fill-neutral-900 dark:fill-[#26262A] stroke-neutral-700 dark:stroke-neutral-300"
            strokeWidth="2"
          />
          {/* Top paper tray */}
          <rect
            x="60"
            y="24"
            width="80"
            height="28"
            rx="2"
            className="fill-white dark:fill-neutral-200 stroke-neutral-800 dark:stroke-neutral-400"
            strokeWidth="2"
          />
          {/* Output printed sheet */}
          <rect
            x="58"
            y="88"
            width="84"
            height="42"
            rx="2"
            className="fill-white dark:fill-neutral-100 stroke-neutral-800 dark:stroke-neutral-400"
            strokeWidth="2"
          />
          {/* Color bars on printed page */}
          <rect x="68" y="98" width="22" height="10" rx="2" fill="#F37021" />
          <rect x="94" y="98" width="20" height="10" rx="2" fill="#111111" />
          <rect x="118" y="98" width="14" height="10" rx="2" fill="#3B82F6" />
          <rect x="68" y="114" width="64" height="4" rx="2" fill="#A3A3A3" />
          <circle cx="144" cy="68" r="4" fill="#F37021" />
        </g>
      );

    case 'spiral_binding':
      return (
        <g>
          <rect
            x="54"
            y="22"
            width="92"
            height="108"
            rx="4"
            className="fill-white dark:fill-[#252529] stroke-neutral-800 dark:stroke-neutral-300"
            strokeWidth="2"
          />
          {/* Acetate cover sheen */}
          <polygon points="54,22 146,22 146,80 54,48" fill="#F37021" fillOpacity="0.14" />
          {/* Spine rings */}
          {[32, 46, 60, 74, 88, 102, 116].map((y) => (
            <rect key={y} x="44" y={y} width="18" height="5" rx="2.5" fill="#F37021" />
          ))}
          <rect x="74" y="48" width="54" height="8" rx="2" className="fill-neutral-900 dark:fill-neutral-100" />
          <rect x="74" y="64" width="38" height="4" rx="2" className="fill-neutral-400 dark:fill-neutral-500" />
        </g>
      );

    case 'lamination':
      return (
        <g>
          {/* Outer glossy sleeve */}
          <rect
            x="44"
            y="24"
            width="112"
            height="102"
            rx="6"
            className="fill-white/50 dark:fill-white/5 stroke-[#F37021]"
            strokeWidth="2.5"
            strokeDasharray="6 3"
          />
          {/* Sealed document inside */}
          <rect
            x="54"
            y="34"
            width="92"
            height="82"
            rx="3"
            className="fill-white dark:fill-[#242428] stroke-neutral-800 dark:stroke-neutral-300"
            strokeWidth="2"
          />
          <circle cx="100" cy="64" r="14" fill="#F37021" />
          <rect x="70" y="88" width="60" height="5" rx="2.5" className="fill-neutral-800 dark:fill-neutral-200" />
          <rect x="80" y="98" width="40" height="4" rx="2" className="fill-neutral-400 dark:fill-neutral-500" />
        </g>
      );

    case 'large_format':
      return (
        <g>
          {/* Blueprint paper roll */}
          <rect
            x="40"
            y="30"
            width="116"
            height="90"
            rx="4"
            className="fill-white dark:fill-[#232327] stroke-neutral-800 dark:stroke-neutral-200"
            strokeWidth="2"
          />
          {/* Architectural elevation lines */}
          <rect x="56" y="48" width="52" height="52" fill="none" stroke="#F37021" strokeWidth="2" />
          <line x1="56" y1="74" x2="108" y2="74" stroke="#F37021" strokeWidth="1.5" />
          <line x1="82" y1="48" x2="82" y2="100" stroke="#F37021" strokeWidth="1.5" />
          <circle cx="128" cy="62" r="14" fill="none" className="stroke-neutral-800 dark:stroke-neutral-300" strokeWidth="1.8" />
          {/* Rolled cylinder edge */}
          <ellipse cx="156" cy="75" rx="10" ry="45" className="fill-neutral-900 dark:fill-neutral-200" />
          <ellipse cx="156" cy="75" rx="4" ry="18" fill="#F37021" />
        </g>
      );

    case 'watercolor':
      return (
        <g>
          {/* Tin tray */}
          <rect
            x="38"
            y="32"
            width="124"
            height="88"
            rx="8"
            className="fill-neutral-900 dark:fill-[#27272B] stroke-neutral-700 dark:stroke-neutral-300"
            strokeWidth="2"
          />
          {/* Color pans grid */}
          {[
            ['#F37021', '#EAB308', '#22C55E', '#3B82F6'],
            ['#EF4444', '#A855F7', '#06B6D4', '#171717'],
          ].map((row, rIdx) =>
            row.map((color, cIdx) => (
              <rect
                key={`${rIdx}-${cIdx}`}
                x={50 + cIdx * 26}
                y={46 + rIdx * 32}
                width="20"
                height="24"
                rx="3"
                fill={color}
              />
            ))
          )}
        </g>
      );

    case 'brushes':
      return (
        <g>
          {/* Brush 1 */}
          <g transform="rotate(-18 80 75)">
            <rect x="64" y="54" width="8" height="72" rx="3" className="fill-neutral-900 dark:fill-neutral-200" />
            <rect x="64" y="42" width="8" height="14" className="fill-neutral-400" />
            <path d="M64 42 Q68 20 72 42 Z" fill="#F37021" />
          </g>
          {/* Brush 2 */}
          <g transform="rotate(0 100 75)">
            <rect x="96" y="52" width="10" height="76" rx="3" fill="#F37021" />
            <rect x="96" y="38" width="10" height="14" className="fill-neutral-300 dark:fill-neutral-400" />
            <rect x="95" y="22" width="12" height="16" rx="2" className="fill-neutral-800 dark:fill-neutral-100" />
          </g>
          {/* Brush 3 */}
          <g transform="rotate(18 124 75)">
            <rect x="128" y="56" width="7" height="70" rx="3" className="fill-neutral-800 dark:fill-neutral-300" />
            <rect x="128" y="44" width="7" height="12" className="fill-neutral-400" />
            <path d="M128 44 Q131.5 26 135 44 Z" fill="#F37021" />
          </g>
        </g>
      );

    case 'sketchbook':
      return (
        <g>
          <rect
            x="48"
            y="24"
            width="104"
            height="104"
            rx="4"
            className="fill-white dark:fill-[#27272B] stroke-neutral-900 dark:stroke-neutral-200"
            strokeWidth="2.5"
          />
          <rect x="48" y="24" width="16" height="104" fill="#F37021" />
          {/* Minimalist sketch inside */}
          <polygon
            points="84,96 106,54 128,96"
            fill="none"
            className="stroke-neutral-800 dark:stroke-neutral-200"
            strokeWidth="2.2"
          />
          <circle cx="122" cy="52" r="8" fill="#F37021" fillOpacity="0.85" />
        </g>
      );

    case 'markers':
      return (
        <g>
          {[
            { x: 54, color: '#F37021', h: 92 },
            { x: 82, color: '#111111', h: 98 },
            { x: 110, color: '#2563EB', h: 92 },
            { x: 138, color: '#16A34A', h: 86 },
          ].map((m) => (
            <g key={m.x}>
              <rect
                x={m.x}
                y={128 - m.h}
                width="16"
                height={m.h}
                rx="3"
                className="fill-white dark:fill-[#26262A] stroke-neutral-800 dark:stroke-neutral-300"
                strokeWidth="1.8"
              />
              <rect x={m.x} y={128 - m.h} width="16" height="22" rx="2" fill={m.color} />
              <rect x={m.x + 3} y={128 - m.h - 8} width="10" height="8" rx="1" fill={m.color} />
            </g>
          ))}
        </g>
      );
  }
}
