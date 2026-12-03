const OUTLINE = 'rgba(40, 33, 24, 0.34)';
const FILL = 'rgba(255, 253, 248, 0.62)';
const SHADE = 'rgba(40, 33, 24, 0.10)';
const STITCH = 'rgba(40, 33, 24, 0.26)';

function Tee() {
  return (
    <path d="M148 122 L176 108 Q200 123 224 108 L252 122 L292 168 L254 190 L244 176 L244 400 Q200 412 156 400 L156 176 L146 190 L108 168 Z" />
  );
}

function Hoodie() {
  return (
    <>
      <path d="M146 126 L174 110 Q200 126 226 110 L254 126 L296 178 L256 202 L246 186 L246 406 Q200 418 154 406 L154 186 L144 202 L104 178 Z" />
      <path d="M168 116 Q200 84 232 116 Q200 148 168 116 Z" fill={SHADE} stroke={OUTLINE} />
      <path d="M170 304 L230 304 L224 344 L176 344 Z" fill={SHADE} stroke={STITCH} strokeWidth="2" />
      <path d="M192 142 L190 186 M208 142 L210 186" fill="none" stroke={STITCH} strokeWidth="3" />
    </>
  );
}

function Shirt() {
  return (
    <>
      <path d="M150 122 L178 106 L200 132 L222 106 L250 122 L288 168 L250 192 L242 180 L242 404 Q200 414 158 404 L158 180 L150 192 L112 168 Z" />
      <path d="M178 106 L200 132 L222 106 L212 102 L200 118 L188 102 Z" fill={SHADE} stroke={OUTLINE} strokeWidth="2" />
      <path d="M200 134 L200 404" fill="none" stroke={STITCH} strokeWidth="2" />
      <path d="M162 210 L186 210 M214 210 L238 210" fill="none" stroke={STITCH} strokeWidth="2" />
    </>
  );
}

function Polo() {
  return (
    <>
      <path d="M150 122 L178 106 L200 128 L222 106 L250 122 L288 168 L250 192 L242 180 L242 400 Q200 410 158 400 L158 180 L150 192 L112 168 Z" />
      <path d="M178 106 L200 128 L222 106 L214 100 L200 116 L186 100 Z" fill={SHADE} stroke={OUTLINE} strokeWidth="2" />
      <path d="M200 130 L200 210" fill="none" stroke={STITCH} strokeWidth="2" />
      <circle cx="200" cy="152" r="2.6" fill={OUTLINE} />
      <circle cx="200" cy="180" r="2.6" fill={OUTLINE} />
    </>
  );
}

function Pants() {
  return (
    <>
      <rect x="152" y="106" width="96" height="20" rx="6" fill={SHADE} stroke={OUTLINE} strokeWidth="2" />
      <path d="M156 124 L244 124 L250 402 L208 402 L200 236 L192 402 L150 402 Z" />
      <path d="M200 236 L200 380" fill="none" stroke={STITCH} strokeWidth="2" strokeDasharray="5 7" />
      <path d="M158 160 L186 176 M242 160 L214 176" fill="none" stroke={STITCH} strokeWidth="2" />
      <path d="M148 384 L206 384 M194 384 L252 384" fill="none" stroke={STITCH} strokeWidth="2" />
    </>
  );
}

function Jeans() {
  return (
    <>
      <rect x="152" y="106" width="96" height="18" rx="5" fill={SHADE} stroke={OUTLINE} strokeWidth="2" />
      <path d="M156 122 L244 122 L248 404 L206 404 L200 230 L194 404 L152 404 Z" />
      <path d="M164 140 L186 168 L186 150 L172 132 Z" fill={SHADE} stroke={STITCH} strokeWidth="2" />
      <path d="M236 140 L214 168 L214 150 L228 132 Z" fill={SHADE} stroke={STITCH} strokeWidth="2" />
      <path d="M200 168 Q216 180 232 168" fill="none" stroke={STITCH} strokeWidth="2" />
      <path d="M160 190 L160 396 M240 190 L240 396" fill="none" stroke={STITCH} strokeWidth="1.6" strokeDasharray="4 8" />
    </>
  );
}

function Dress() {
  return (
    <>
      <path d="M172 112 L228 112 L232 158 L224 214 Q248 300 248 424 L152 424 Q152 300 176 214 L168 158 Z" />
      <path d="M186 150 L186 424 M200 150 L200 424 M214 150 L214 424" fill="none" stroke={STITCH} strokeWidth="1.5" opacity="0.7" />
      <path d="M224 250 L246 330" fill="none" stroke={STITCH} strokeWidth="2" />
      <path d="M176 130 Q200 142 224 130" fill="none" stroke={OUTLINE} strokeWidth="2" />
    </>
  );
}

function Slip() {
  return (
    <>
      <path d="M172 124 L228 124 L232 178 Q244 262 238 342 L236 420 L164 420 L162 342 Q156 262 168 178 Z" />
      <path d="M178 100 L176 128 M222 100 L224 128" fill="none" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
      <path d="M168 178 Q200 196 232 178" fill="none" stroke={SHADE} strokeWidth="9" />
      <path d="M200 210 L200 416" fill="none" stroke={STITCH} strokeWidth="1.5" opacity="0.55" />
      <path d="M232 344 L236 418" fill="none" stroke={STITCH} strokeWidth="2" />
    </>
  );
}

function Set() {
  return (
    <>
      <path d="M158 106 L180 96 L200 114 L220 96 L242 106 L268 142 L240 160 L234 150 L234 252 Q200 260 166 252 L166 150 L160 160 L132 142 Z" />
      <path d="M200 116 L200 252" fill="none" stroke={STITCH} strokeWidth="2" />
      <path d="M150 276 L250 276 L254 306 L248 392 L208 392 L200 316 L192 392 L152 392 L146 306 Z" />
      <rect x="146" y="270" width="108" height="12" rx="4" fill={SHADE} stroke={OUTLINE} strokeWidth="2" />
      <path d="M172 96 L200 114 L228 96" fill="none" stroke={OUTLINE} strokeWidth="2" />
    </>
  );
}

function Jacket() {
  return (
    <>
      <path d="M146 120 L176 104 L200 124 L224 104 L254 120 L298 172 L256 198 L248 182 L248 400 Q200 412 152 400 L152 182 L144 198 L102 172 Z" />
      <path d="M176 104 L200 124 L200 400 M224 104 L200 124" fill="none" stroke={OUTLINE} strokeWidth="3" />
      <path d="M172 104 L186 168 L200 124 L214 168 L228 104" fill={SHADE} stroke={OUTLINE} strokeWidth="2" />
      <path d="M162 300 L192 300 M208 300 L238 300" fill="none" stroke={OUTLINE} strokeWidth="3" />
      <path d="M156 124 L156 396 M244 124 L244 396" fill="none" stroke={STITCH} strokeWidth="1.6" strokeDasharray="5 8" />
    </>
  );
}

function Skirt() {
  return (
    <>
      <path d="M152 140 L248 140 L266 296 L256 408 L144 408 L134 296 Z" />
      <rect x="148" y="126" width="104" height="16" rx="5" fill={SHADE} stroke={OUTLINE} strokeWidth="2" />
      <path d="M180 156 L170 408 M200 156 L200 408 M220 156 L230 408" fill="none" stroke={STITCH} strokeWidth="1.8" />
      <path d="M150 300 L250 300" fill="none" stroke={STITCH} strokeWidth="1.4" opacity="0.6" />
    </>
  );
}

const SILHOUETTES = {
  tee: Tee,
  hoodie: Hoodie,
  shirt: Shirt,
  polo: Polo,
  pants: Pants,
  jeans: Jeans,
  dress: Dress,
  slip: Slip,
  set: Set,
  jacket: Jacket,
  skirt: Skirt,
};

export default function ProductArt({ product, alt, className = '' }) {
  const art = product?.art || {};
  const Silhouette = SILHOUETTES[art.silhouette] || Tee;
  const gradientId = `art-${product?.slug || 'default'}`;
  const label = alt || `${product?.name || 'Garment'} illustration`;

  if (product?.image) {
    return (
      <img
        src={product.image}
        alt={label}
        width={400}
        height={500}
        className={className}
        loading="lazy"
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 400 500"
      role="img"
      aria-label={label}
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor={art.from || '#ded5c5'} />
          <stop offset="100%" stopColor={art.to || '#a89c88'} />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill={`url(#${gradientId})`} />
      <ellipse cx="200" cy="432" rx="118" ry="16" fill="rgba(40,33,24,0.12)" />
      <g fill={FILL} stroke={OUTLINE} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
        <Silhouette />
      </g>
    </svg>
  );
}
