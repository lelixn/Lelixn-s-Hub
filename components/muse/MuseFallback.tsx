"use client";

export function MuseFallback() {
  return (
    <svg
      viewBox="0 0 180 200"
      className="w-full h-full select-none pointer-events-none"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Ground contact shadow */}
      <ellipse cx="86" cy="182" rx="34" ry="7" fill="#000000" opacity="0.34" />

      {/* Right leg (viewer left) */}
      <rect x="66" y="132" width="16" height="22" rx="2" fill="#a61d24" />
      <rect x="69" y="135" width="10" height="11" rx="1" fill="#dba83e" />
      <rect x="66" y="152" width="16" height="22" rx="2" fill="#a61d24" />
      <rect x="69" y="152" width="10" height="6" rx="1" fill="#dba83e" />
      <rect x="63" y="170" width="20" height="10" rx="2" fill="#6f1116" />

      {/* Left leg (viewer right) */}
      <rect x="90" y="132" width="16" height="22" rx="2" fill="#a61d24" />
      <rect x="93" y="135" width="10" height="11" rx="1" fill="#dba83e" />
      <rect x="90" y="152" width="16" height="22" rx="2" fill="#a61d24" />
      <rect x="93" y="152" width="10" height="6" rx="1" fill="#dba83e" />
      <rect x="89" y="170" width="20" height="10" rx="2" fill="#6f1116" />

      {/* Pelvis */}
      <rect x="64" y="122" width="44" height="12" rx="2" fill="#a61d24" />
      <rect x="80" y="123" width="12" height="9" rx="1" fill="#dba83e" />

      {/* Right arm resting */}
      <rect x="46" y="92" width="14" height="12" rx="2" fill="#dba83e" />
      <rect x="48" y="102" width="12" height="16" rx="2" fill="#a61d24" />
      <rect x="48" y="116" width="12" height="12" rx="2" fill="#dba83e" />

      {/* Torso */}
      <rect x="60" y="88" width="52" height="36" rx="3" fill="#a61d24" />
      <rect x="60" y="88" width="12" height="8" rx="1" fill="#dba83e" />
      <rect x="100" y="88" width="12" height="8" rx="1" fill="#dba83e" />
      <rect x="63" y="114" width="10" height="6" rx="1" fill="#dba83e" />
      <rect x="99" y="114" width="10" height="6" rx="1" fill="#dba83e" />

      {/* Arc Reactor */}
      <rect x="78" y="98" width="16" height="16" rx="2" fill="#262c34" />
      <rect x="80" y="100" width="12" height="12" rx="2" fill="#dba83e" />
      <rect x="82" y="102" width="8" height="8" rx="1" fill="#7dd3fc" />
      <rect x="84" y="104" width="4" height="4" rx="1" fill="#f0fbff" />

      {/* Left arm raised forward with blue repulsor */}
      <rect x="112" y="92" width="14" height="12" rx="2" fill="#dba83e" />
      <rect x="116" y="98" width="18" height="16" rx="2" fill="#a61d24" />
      <circle cx="136" cy="106" r="14" fill="#38bdf8" opacity="0.24" />
      <circle cx="136" cy="106" r="7" fill="#38bdf8" opacity="0.85" />
      <circle cx="136" cy="106" r="3.5" fill="#f0fbff" />

      {/* Helmet */}
      <rect x="54" y="34" width="64" height="54" rx="5" fill="#a61d24" />
      {/* Gold ear pods */}
      <rect x="49" y="54" width="6" height="16" rx="1" fill="#dba83e" />
      <rect x="117" y="54" width="6" height="16" rx="1" fill="#dba83e" />
      {/* Gold faceplate */}
      <rect x="64" y="42" width="44" height="42" rx="3" fill="#dba83e" />
      {/* Forehead red notch */}
      <rect x="79" y="36" width="14" height="10" rx="1" fill="#a61d24" />
      {/* Eye visor recess & glowing blue eyes */}
      <rect x="68" y="56" width="16" height="7" rx="1" fill="#262c34" />
      <rect x="88" y="56" width="16" height="7" rx="1" fill="#262c34" />
      <rect x="70" y="58" width="12" height="3.5" rx="1" fill="#bae6fd" />
      <rect x="90" y="58" width="12" height="3.5" rx="1" fill="#bae6fd" />
      {/* Mouth slit */}
      <rect x="76" y="75" width="20" height="3" rx="1" fill="#262c34" />
    </svg>
  );
}
