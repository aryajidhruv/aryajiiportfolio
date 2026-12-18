/* A cartoon scene of three developers coding side by side. Pure SVG + CSS, no images. */

function Dev({ x, skin, shirt, hairBack, hairFront, extras, prop, delay = 0 }) {
  return (
    <g transform={`translate(${x},0)`}>
      {/* upper body bobs as if typing */}
      <g className="dev-bob" style={{ animationDelay: `${delay}s` }}>
        {hairBack}
        <rect x="-50" y="232" width="100" height="110" rx="36" fill={shirt} />
        <circle cx="0" cy="190" r="38" fill={skin} />
        {/* ears */}
        <circle cx="-38" cy="194" r="7" fill={skin} />
        <circle cx="38" cy="194" r="7" fill={skin} />
        {/* eyes */}
        <g className="dev-blink" style={{ animationDelay: `${delay}s` }}>
          <circle cx="-14" cy="194" r="4.5" fill="#1f2937" />
          <circle cx="14" cy="194" r="4.5" fill="#1f2937" />
        </g>
        {/* cheeks + smile */}
        <circle cx="-24" cy="206" r="5" fill="#fb7185" opacity="0.35" />
        <circle cx="24" cy="206" r="5" fill="#fb7185" opacity="0.35" />
        <path d="M-9 207 Q0 216 9 207" stroke="#1f2937" strokeWidth="3" fill="none" strokeLinecap="round" />
        {hairFront}
        {extras}
      </g>

      {/* laptop, back of the lid faces us */}
      <rect x="-64" y="238" width="128" height="62" rx="8" fill="#cbd5e1" />
      <rect x="-64" y="238" width="128" height="62" rx="8" fill="none" stroke="#94a3b8" strokeWidth="2" />
      <text x="0" y="276" textAnchor="middle" fontSize="20" fontWeight="900" fill="#f97316" fontFamily="monospace">
        {"</>"}
      </text>
      <rect x="-72" y="298" width="144" height="8" rx="4" fill="#94a3b8" />
      {/* screen glow on the face */}
      <ellipse cx="0" cy="222" rx="34" ry="9" fill="#67e8f9" opacity="0.18" className="dev-glow" style={{ animationDelay: `${delay}s` }} />

      {/* desk */}
      <rect x="-120" y="304" width="240" height="78" rx="10" fill="#4a2f22" />
      <rect x="-120" y="304" width="240" height="12" rx="6" fill="#8a5a3c" />
      <rect x="-30" y="330" width="60" height="6" rx="3" fill="#2f1d14" />
      {prop}
    </g>
  );
}

function Bubble({ x, y, text, color, delay }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <g className="dev-float" style={{ animationDelay: `${delay}s` }}>
        <rect x="-74" y="-18" width="148" height="36" rx="18" fill="#111827" stroke="rgba(255,255,255,0.18)" />
        <path d="M-8 17 L0 28 L8 17 Z" fill="#111827" stroke="rgba(255,255,255,0.18)" />
        <rect x="-10" y="15" width="20" height="4" fill="#111827" />
        <text x="0" y="5" textAnchor="middle" fontSize="14" fontWeight="700" fill={color} fontFamily="monospace">
          {text}
        </text>
      </g>
    </g>
  );
}

export default function CodingScene() {
  return (
    <svg
      viewBox="0 0 900 420"
      role="img"
      aria-label="Cartoon illustration of three developers coding on laptops at their desks"
      className="w-full h-auto"
    >
      <defs>
        <radialGradient id="cs-glow" cx="50%" cy="60%" r="60%">
          <stop offset="0%" stopColor="#f97316" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cs-floor" x1="0" x2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0" />
          <stop offset="50%" stopColor="#fff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <ellipse cx="450" cy="250" rx="420" ry="170" fill="url(#cs-glow)" />

      {/* floating code symbols */}
      {[
        ["{ }", 70, 90, "#22d3ee", 0],
        ["</>", 820, 110, "#f97316", 0.8],
        [";", 330, 60, "#a78bfa", 1.4],
        ["=>", 600, 52, "#34d399", 0.4],
        ["✱", 880, 250, "#f97316", 1.1],
        ["[ ]", 30, 230, "#a78bfa", 1.8],
      ].map(([t, x, y, c, d]) => (
        <text key={t + x} x={x} y={y} fontSize="22" fontWeight="900" fill={c} opacity="0.55" fontFamily="monospace" className="dev-float" style={{ animationDelay: `${d}s` }}>
          {t}
        </text>
      ))}

      {/* speech bubbles */}
      <Bubble x={170} y={96} text="<Hero />" color="#f97316" delay={0} />
      <Bubble x={450} y={80} text="npm run dev" color="#22d3ee" delay={0.7} />
      <Bubble x={730} y={96} text="git push ✔" color="#34d399" delay={1.4} />

      {/* Dev 1: short hair, orange hoodie, coffee */}
      <Dev
        x={170}
        delay={0}
        skin="#f2c9a0"
        shirt="#f97316"
        hairFront={<path d="M-41 188 C-44 146 -20 138 2 138 C26 138 44 152 40 188 C32 170 12 163 -6 165 C-24 167 -34 176 -41 188 Z" fill="#3b2418" />}
        extras={<path d="M-22 262 L-22 276 M22 262 L22 276" stroke="#c2410c" strokeWidth="4" strokeLinecap="round" />}
        prop={
          <g>
            <rect x="86" y="282" width="18" height="22" rx="4" fill="#fff" />
            <path d="M104 288 Q114 292 104 300" stroke="#fff" strokeWidth="3" fill="none" />
            <path d="M92 276 Q89 268 93 262 M99 276 Q96 268 100 262" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" className="dev-steam" />
          </g>
        }
      />

      {/* Dev 2: curly hair, glasses, blue tee, plant */}
      <Dev
        x={450}
        delay={0.3}
        skin="#8d5a3b"
        shirt="#3b82f6"
        hairBack={
          <g fill="#111827">
            <circle cx="-26" cy="160" r="22" />
            <circle cx="0" cy="150" r="26" />
            <circle cx="26" cy="160" r="22" />
            <circle cx="-38" cy="178" r="14" />
            <circle cx="38" cy="178" r="14" />
          </g>
        }
        hairFront={<path d="M-36 176 C-30 160 -10 158 0 160 C14 158 32 162 36 176 C24 170 -22 170 -36 176 Z" fill="#111827" />}
        extras={
          <g stroke="#e5e7eb" strokeWidth="3" fill="rgba(255,255,255,0.12)">
            <circle cx="-14" cy="194" r="11" />
            <circle cx="14" cy="194" r="11" />
            <path d="M-3 194 L3 194" fill="none" />
          </g>
        }
        prop={
          <g>
            <rect x="-112" y="284" width="20" height="20" rx="3" fill="#b45309" />
            <path d="M-102 284 C-116 270 -114 256 -104 252 C-100 262 -100 274 -102 284 Z" fill="#22c55e" />
            <path d="M-102 284 C-90 272 -88 260 -96 254 C-102 264 -102 274 -102 284 Z" fill="#16a34a" />
          </g>
        }
      />

      {/* Dev 3: long hair, headphones, purple hoodie, rubber duck */}
      <Dev
        x={730}
        delay={0.6}
        skin="#e8b98f"
        shirt="#8b5cf6"
        hairBack={<path d="M-46 192 C-50 140 50 140 46 192 L50 262 L-50 262 Z" fill="#7c2d12" />}
        hairFront={<path d="M-40 184 C-40 150 -14 146 6 148 C26 150 42 160 40 184 C26 168 6 160 -8 162 C-24 164 -34 172 -40 184 Z" fill="#7c2d12" />}
        extras={
          <g>
            <path d="M-44 190 C-48 134 48 134 44 190" stroke="#1f2937" strokeWidth="6" fill="none" strokeLinecap="round" />
            <rect x="-54" y="184" width="14" height="26" rx="7" fill="#f97316" />
            <rect x="40" y="184" width="14" height="26" rx="7" fill="#f97316" />
          </g>
        }
        prop={
          <g>
            <ellipse cx="98" cy="298" rx="14" ry="8" fill="#facc15" />
            <circle cx="106" cy="286" r="8" fill="#facc15" />
            <path d="M112 286 L120 288 L112 291 Z" fill="#f97316" />
            <circle cx="108" cy="284" r="1.8" fill="#1f2937" />
          </g>
        }
      />

      <rect x="40" y="382" width="820" height="2" fill="url(#cs-floor)" />
    </svg>
  );
}
