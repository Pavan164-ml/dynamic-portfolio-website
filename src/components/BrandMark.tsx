import "./styles/BrandMark.css";

const BrandMark = () => (
  <span className="brand-lockup">
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 36 36" fill="none">
        <rect
          x="1.25"
          y="1.25"
          width="33.5"
          height="33.5"
          rx="8"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <path
          d="M8 26V10h6a4 4 0 0 1 0 8H8m13-8v16m0-8 8-8m-8 8 8 8"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
        <circle cx="29" cy="10" r="2" fill="var(--accentColor)" />
      </svg>
    </span>
    <span className="brand-lockup-copy">
      <span className="brand-name">PAVAN KUMAR</span>
      <span className="brand-tagline">DATA + APPLIED AI</span>
    </span>
  </span>
);

export default BrandMark;
