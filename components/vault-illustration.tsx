export function VaultIllustration() {
  return <svg className="vault-art" viewBox="0 0 520 360" role="img" aria-label="Diagram of buyer, seller and arbiter connected to an escrow contract">
    <defs>
      <pattern id="dots" width="19" height="19" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#34394d" /></pattern>
      <radialGradient id="fade"><stop offset="0" stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/></radialGradient>
      <mask id="dotmask"><rect width="520" height="360" fill="url(#fade)"/></mask>
      <linearGradient id="vaultface" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#333D78"/><stop offset="1" stopColor="#192043"/></linearGradient>
    </defs>
    <rect width="520" height="360" fill="url(#dots)" mask="url(#dotmask)" />
    <g fill="none" stroke="#353c60" strokeWidth="1">
      <ellipse cx="265" cy="185" rx="179" ry="115" transform="rotate(-15 265 185)" />
      <ellipse cx="265" cy="185" rx="147" ry="89" transform="rotate(-15 265 185)" strokeDasharray="4 6" />
      <path d="M95 105 194 149M342 213l85 45M252 253l-25 56" stroke="#6979d1" strokeDasharray="4 5" />
    </g>
    <g fill="#8999ff"><circle cx="95" cy="105" r="3"/><circle cx="427" cy="258" r="3"/><circle cx="227" cy="309" r="3"/></g>
    <path d="m265 78 81 46v94l-81 47-81-47v-94l81-46Z" fill="#141a34" stroke="#6d80ee" strokeWidth="1.5" />
    <path d="m184 124 81 47 81-47-81-46-81 46Z" fill="#303b72" stroke="#8394ff" strokeWidth="1.5" />
    <path d="M184 124v94l81 47v-94l-81-47Z" fill="url(#vaultface)" stroke="#7183e4" strokeWidth="1.5" />
    <path d="m265 171 81-47v94l-81 47v-94Z" fill="#20294e" stroke="#7183e4" strokeWidth="1.5" />
    <path d="m200 124 65-37 65 37-65 37-65-37Z" fill="none" stroke="#6375ce" />
    <path d="m235 119 30-17 30 17-30 18-30-18Z" fill="#697ef0" fillOpacity=".3" stroke="#a5b1ff" />
    <g transform="translate(283 175) skewY(-30)" stroke="#abb8ff" fill="none" strokeWidth="2.5" strokeLinecap="round">
      <rect x="0" y="10" width="34" height="27" rx="5"/><path d="M7 10V5a10 10 0 0 1 20 0v5M17 21v7" />
    </g>
    {[["Buyer", 42, 79], ["Seller", 409, 270], ["Arbiter", 168, 311]].map(([label, x, y]) => <g key={label} transform={`translate(${x} ${y})`}>
      <rect width="78" height="29" rx="9" fill="#1b2032" stroke="#434d77"/><circle cx="13" cy="14.5" r="3" fill="#8697ff"/><text x="23" y="19" fill="#c8cfff" fontSize="12" fontFamily="Arial, sans-serif">{label}</text>
    </g>)}
  </svg>;
}
