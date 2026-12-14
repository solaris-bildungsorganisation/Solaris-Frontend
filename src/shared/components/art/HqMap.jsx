/** Stylised map used by the profile "Headquarter" card. */
export function HqMap() {
  return (
    <svg className="block h-full w-full" viewBox="0 0 180 154" aria-hidden="true">
      <rect width="180" height="154" fill="#b7d8e8" />
      <path d="M0 0h180v34c-20 4-36-4-52 2-14 6-30 2-44 6-18 5-44 0-84 8V0Z" fill="#c9d9c1" />
      <path d="M0 40c40-8 66-2 84-8s30-2 52-6c16-3 28 2 44-2v38c-16 4-28 0-42 6-16 6-34 2-52 8-28 8-56 2-86 12V40Z" fill="#cfe0a9" />
      <path d="M0 86c30-10 58-4 86-12 18-6 36-2 52-8 16-6 28-2 42-6v40c-24 6-40 0-62 8-26 8-52 4-118 14V86Z" fill="#dfe7a8" />
      <path d="M0 122c40-8 70 0 108-10 24-6 48-2 72-6v48H0v-32Z" fill="#8fc7a4" />
      <path d="M52 78c8-10 24-12 34-8 4 8 2 16-6 22-8 6-20 6-28-2-2-4-2-8 0-12Z" fill="#e45b4e" stroke="#c23c33" strokeWidth="1" />
      <path d="M20 90c20-4 36-2 50-8M96 40c14 2 26 0 40 4M60 20c10 6 20 8 34 6" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1" />
      <g fontFamily="Georgia, serif" fontSize="7.500" fill="#3a3a3a" fontStyle="italic">
        <text x="68" y="52">Germany</text>
        <text x="40" y="38" fontSize="6">Netherlands</text>
        <text x="92" y="64" fontSize="6">Frankfurt</text>
        <text x="108" y="30" fontSize="6">Berlin</text>
        <text x="106" y="110" fontSize="6.500">Italy</text>
        <text x="46" y="100" fontSize="6">Switzerland</text>
        <text x="6" y="14" fontSize="6">THE HEART</text>
      </g>
      <circle cx="68" cy="82" r="9" fill="#fff" stroke="#2c4a6e" strokeWidth="1.500" />
      <path d="m68 76 2 5 5 .6-3.800 3.400 1.200 5L68 87.400 63.600 90l1.200-5L61 81.600l5-.6 2-5Z" fill="#2c4a6e" />
    </svg>
  );
}
