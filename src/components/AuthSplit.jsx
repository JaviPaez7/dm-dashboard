import React from 'react';

// El corte y la mesa llevan la misma inclinación: 8° (0,14 = tan 8°).
const CUT =
  '[clip-path:polygon(0_0,100%_0,100%_calc(100%_-_min(14vw,7rem)),0_100%)] lg:[clip-path:polygon(0_0,100%_0,100%_100%,14dvh_100%)]';

// Un combate inventado, como los lleva el rastreador de iniciativa.
const TURNS = [
  { name: 'Kael', role: 'Guerrero', initiative: 21, hp: 44, max: 52, color: '#b91c1c', active: true },
  { name: 'Dragón rojo joven', role: 'Monstruo', initiative: 18, hp: 121, max: 178, color: '#c2410c' },
  { name: 'Nyra', role: 'Maga', initiative: 15, hp: 21, max: 28, color: '#6d28d9' },
  { name: 'Tordek', role: 'Clérigo', initiative: 12, hp: 30, max: 45, color: '#0f766e' },
  { name: 'Goblin', role: 'Monstruo', initiative: 7, hp: 2, max: 7, color: '#4d7c0f' },
];

/** Sombra por capas: los filtros SVG tardan muchísimo en pintarse a este tamaño. */
const Shadow = ({ width, height, radius }) =>
  Array.from({ length: 14 }, (_, i) => 3 * (14 - i)).map((spread) => (
    <rect
      key={spread}
      x={-spread}
      y={18 - spread}
      width={width + 2 * spread}
      height={height + 2 * spread}
      rx={radius + spread}
      fill="#000"
      opacity="0.04"
    />
  ));

const hpColor = ({ hp, max }) => (hp / max > 0.7 ? '#16a34a' : hp / max > 0.35 ? '#ca8a04' : '#dc2626');

/** Dado de veinte caras visto de frente. */
const D20 = () => (
  <g strokeLinejoin="round" stroke="#fbe7a1" strokeWidth="3">
    <path d="M0-120 104-60V60L0 120-104 60V-60Z" fill="#8a1c1c" />
    <path d="M0-120 104-60 0-68-104-60Z" fill="#c53030" />
    <path d="M0-68 64 40H-64Z" fill="#b22222" />
    <path d="M0-68 104-60 64 40ZM0-68-104-60-64 40Z" fill="#9b1f1f" />
    <path d="M104-60V60L64 40ZM-104-60V60L-64 40Z" fill="#7a1717" />
    <path d="M64 40 104 60 0 120ZM-64 40-104 60 0 120Z" fill="#651212" />
    <path d="M-64 40H64L0 120Z" fill="#7a1717" />
    <text x="0" y="26" textAnchor="middle" fontSize="54" fontWeight="900" fill="#fff6d6" stroke="none">
      20
    </text>
  </g>
);

const BattleArt = ({ className }) => (
  <svg viewBox="0 0 800 800" preserveAspectRatio="xMinYMid slice" aria-hidden="true" className={className}>
    <g transform="rotate(-8 400 400)" fontFamily="Cinzel, serif">
      <g transform="translate(112 92)">
        <Shadow width={640} height={620} radius={26} />
        <rect width="640" height="620" rx="26" fill="#14110f" stroke="#8a6d1f" strokeWidth="2" />
        <text x="36" y="64" fontSize="32" fontWeight="900" fill="#d4af37">
          Iniciativa
        </text>
        <text x="604" y="62" textAnchor="end" fontSize="19" fontWeight="700" fill="#a8a29e">
          Ronda 3
        </text>
        {TURNS.map((turn, i) => (
          <g key={turn.name} transform={`translate(24 ${94 + i * 101})`}>
            <rect
              width="592"
              height="89"
              rx="16"
              fill={turn.active ? '#2a1512' : '#1c1815'}
              stroke={turn.active ? '#d4af37' : '#2c2622'}
              strokeWidth={turn.active ? 3 : 1.5}
            />
            <circle cx="50" cy="44" r="27" fill={turn.color} />
            <text x="50" y="53" textAnchor="middle" fontSize="25" fontWeight="900" fill="#fff">
              {turn.name[0]}
            </text>
            <text x="94" y="38" fontSize="22" fontWeight="700" fill="#f5f0e6">
              {turn.name}
            </text>
            <g fontFamily="Lato, sans-serif">
              <text x="94" y="65" fontSize="16" fill="#a8a29e">
                {turn.role}
              </text>
              <rect x="190" y="54" width="220" height="10" rx="5" fill="#2c2622" />
              <rect x="190" y="54" width={(220 * turn.hp) / turn.max} height="10" rx="5" fill={hpColor(turn)} />
              <text x="424" y="65" fontSize="16" fontWeight="700" fill="#d6d3d1">
                {turn.hp}/{turn.max} PG
              </text>
            </g>
            <text x="562" y="56" textAnchor="end" fontSize="34" fontWeight="900" fill="#d4af37">
              {turn.initiative}
            </text>
          </g>
        ))}
      </g>
      <g transform="translate(690 640) rotate(14)">
        <circle r="136" fill="#fbbf24" opacity="0.07" />
        <circle r="152" fill="#fbbf24" opacity="0.05" />
        <D20 />
      </g>
    </g>
  </svg>
);

/**
 * Marco de las pantallas de acceso: formulario a la izquierda y mesa de juego a
 * la derecha, con el corte en diagonal. En móvil la mesa es una franja arriba.
 */
const AuthSplit = ({ title, subtitle, children }) => (
  <div className="flex min-h-dvh flex-col bg-[#0b0908] text-gray-200 lg:grid lg:grid-cols-[minmax(26rem,5fr)_7fr]">
    <div
      className={`h-40 shrink-0 overflow-hidden bg-[radial-gradient(circle_at_30%_20%,#b91c1c,#5f1010_55%,#2a0707)] sm:h-64 lg:sticky lg:top-0 lg:order-2 lg:h-dvh ${CUT}`}
    >
      {/* En móvil se corta 10 px antes: el filo rojo separa la mesa de la página. */}
      <BattleArt className={`block h-[calc(100%-10px)] w-full lg:h-full ${CUT}`} />
    </div>
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 pb-8 pt-2 lg:max-w-[25rem] lg:py-10">
      <header className="mb-6">
        <div className="mb-3 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-yellow-700 bg-[#1a1a1a] text-xl">
            🐲
          </span>
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-gray-400">{subtitle}</span>
        </div>
        <h1 className="bg-gradient-to-b from-red-500 to-red-700 bg-clip-text font-fantasy text-4xl font-black uppercase tracking-[0.06em] text-transparent">
          {title}
        </h1>
      </header>
      {children}
    </div>
  </div>
);

export default AuthSplit;
