import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { useDarkMode } from '../../contexts/DarkModeContext';

type Props = {
  lightPhoto: string; // front of the card (light mode)
  darkPhoto: string;  // back of the card (dark mode)
  alt: string;        // your name (also printed on the card)
  role: string;       // printed under the name
  label: string;      // small text at the top, e.g. "UCLM · BSIT"
};

/** Small gold card-chip graphic (decorative). */
const CardChip = () => (
  <svg className="pc-chip" viewBox="0 0 26 20" aria-hidden="true">
    <defs>
      <linearGradient id="pc-chip-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f3dc9a" />
        <stop offset="0.5" stopColor="#c9a24e" />
        <stop offset="1" stopColor="#ecd08a" />
      </linearGradient>
    </defs>
    <rect x="0.5" y="0.5" width="25" height="19" rx="4" fill="url(#pc-chip-gold)" stroke="#a8843a" strokeWidth="0.6" />
    <path d="M0.5 7h7M0.5 13h7M18.5 7h7M18.5 13h7M7.5 3.5v13M18.5 3.5v13M7.5 10h11" stroke="#9c7a32" strokeWidth="0.7" fill="none" />
  </svg>
);

/** Everything printed on one side of the card (decorative: the card's aria-label already has the name). */
const CardPrint = ({ name, role, label }: { name: string; role: string; label: string }) => (
  <>
    <span className="pc-sheen" aria-hidden="true" />
    <div className="pc-top" aria-hidden="true">
      <span className="pc-label">{label}</span>
      <CardChip />
    </div>
    <div className="pc-strip" aria-hidden="true">
      <span className="pc-name">{name}</span>
      <span className="pc-role">{role}</span>
    </div>
    <span className="pc-edge" aria-hidden="true" />
  </>
);

const SWIPE_COMMIT_PX = 50; // drag further than this and the card flips + theme switches
const TAP_MAX_PX = 6;       // less movement than this counts as a tap
const DEG_PER_PX = 0.6;     // how fast the card turns while dragging

/**
 * Profile photo as a two-sided card, like flipping a bank card in a wallet app.
 * Front = light-mode photo, back = dark-mode photo. Swiping (or tapping) flips it and
 * switches the whole site's theme; the sidebar theme button flips it too.
 */
const ProfileCard = ({ lightPhoto, darkPhoto, alt, role, label }: Props) => {
  const { isDarkMode, setTheme } = useDarkMode();

  // Number of half-turns. Odd = showing the back (dark). Keeps growing/shrinking so the
  // card always keeps turning in the direction it was swiped instead of spinning back.
  const [halfTurns, setHalfTurns] = useState(isDarkMode ? 1 : 0);
  const [dragPx, setDragPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);

  // Theme changed elsewhere (sidebar button / another tab): turn the card to match.
  const showingBack = Math.abs(halfTurns) % 2 === 1;
  if (showingBack !== isDarkMode && !isDragging) setHalfTurns(halfTurns + 1);

  const flip = (direction: 1 | -1) => {
    setHalfTurns(halfTurns + direction);
    setTheme(isDarkMode ? 'light' : 'dark');
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartX.current = e.clientX;
    setDragPx(0);
    setIsDragging(true);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setDragPx(e.clientX - dragStartX.current);
  };

  const endDrag = () => {
    if (!isDragging) return;
    setIsDragging(false);
    setDragPx(0);
    if (Math.abs(dragPx) >= SWIPE_COMMIT_PX) flip(dragPx > 0 ? 1 : -1);
    else if (Math.abs(dragPx) <= TAP_MAX_PX) flip(1);
    // in between: not far enough, the card springs back
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      flip(1);
    }
  };

  // While dragging, the card follows the finger (capped at one half-turn either way)
  const dragDeg = Math.max(-180, Math.min(180, dragPx * DEG_PER_PX));
  const angle = halfTurns * 180 + dragDeg;
  // Light sheen slides across the card as it turns
  const sheen = `${50 - dragDeg / 3}%`;

  return (
    <>
      <div
        className={`frame profile-card${isDragging ? ' is-dragging' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={`Profile photo of ${alt}. Swipe or press Enter to switch to ${isDarkMode ? 'light' : 'dark'} mode.`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
      >
        <div className="profile-card-inner" style={{ transform: `rotateY(${angle}deg)`, ['--sheen' as string]: sheen }}>
          <div className="profile-card-face front">
            <img src={lightPhoto} alt={isDarkMode ? '' : alt} draggable={false} />
            <CardPrint name={alt} role={role} label={label} />
          </div>
          <div className="profile-card-face back">
            <img src={darkPhoto} alt={isDarkMode ? alt : ''} draggable={false} />
            <CardPrint name={alt} role={role} label={label} />
          </div>
        </div>
      </div>
      <div className="profile-card-hint" aria-hidden="true">← swipe to flip →</div>
    </>
  );
};

export default ProfileCard;
