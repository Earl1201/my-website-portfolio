import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { useDarkMode } from '../../contexts/DarkModeContext';

type Props = {
  lightPhoto: string; // front of the card (light mode)
  darkPhoto: string;  // back of the card (dark mode)
  alt: string;        // your name (also printed on the card)
  role: string;       // printed under the name
  label: string;      // small text at the top, e.g. "UCLM · BSIT"
};

/** One side of the ID card: photo on top, plain info panel below (no effects). */
const CardSide = ({ photo, photoAlt, name, role, label }: { photo: string; photoAlt: string; name: string; role: string; label: string }) => (
  <>
    <div className="pc-photo">
      <img src={photo} alt={photoAlt} draggable={false} />
    </div>
    {/* decorative: the card's aria-label already says who this is */}
    <div className="pc-info" aria-hidden="true">
      <span className="pc-label">{label}</span>
      <span className="pc-name">{name}</span>
      <span className="pc-role">{role}</span>
    </div>
  </>
);

const SWIPE_COMMIT_PX = 50; // drag further than this and the card flips + theme switches
const TAP_MAX_PX = 6;       // less movement than this counts as a tap
const DEG_PER_PX = 0.6;     // how fast the card turns while dragging

/**
 * Profile photo as a two-sided card, like flipping a bank card in a wallet app.
 * Front = light-mode photo, back = dark-mode photo. Swiping (or tapping) flips it and
 * switches the whole site's theme. The sidebar theme button doesn't flip it: the card
 * jumps to the new side underneath and the old side fades out on top (a crossfade).
 */
const ProfileCard = ({ lightPhoto, darkPhoto, alt, role, label }: Props) => {
  const { isDarkMode, setTheme } = useDarkMode();

  // Number of half-turns. Odd = showing the back (dark). Keeps growing/shrinking so the
  // card always keeps turning in the direction it was swiped instead of spinning back.
  const [halfTurns, setHalfTurns] = useState(isDarkMode ? 1 : 0);
  const [dragPx, setDragPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);

  // Crossfade state: which side is fading out, and a counter so a new fade restarts the animation.
  const [fadingFrom, setFadingFrom] = useState<'light' | 'dark' | null>(null);
  const [fadeCount, setFadeCount] = useState(0);

  // Theme changed elsewhere (sidebar button / another tab): switch sides without turning,
  // and fade the old side out on top.
  const showingBack = Math.abs(halfTurns) % 2 === 1;
  if (showingBack !== isDarkMode && !isDragging) {
    setHalfTurns(halfTurns + 1);
    setFadingFrom(showingBack ? 'dark' : 'light');
    setFadeCount(fadeCount + 1);
  }

  const flip = (direction: 1 | -1) => {
    setFadingFrom(null); // a swipe during a fade cancels the fade and flips as usual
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

  return (
    <>
      <div
        className={`frame profile-card${isDragging ? ' is-dragging' : ''}${fadingFrom ? ' is-fading' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={`Profile photo of ${alt}. Swipe or press Enter to switch to ${isDarkMode ? 'light' : 'dark'} mode.`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
      >
        <div className="profile-card-inner" style={{ transform: `rotateY(${angle}deg)` }}>
          <div className="profile-card-face front">
            <CardSide photo={lightPhoto} photoAlt={isDarkMode ? '' : alt} name={alt} role={role} label={label} />
          </div>
          <div className="profile-card-face back">
            <CardSide photo={darkPhoto} photoAlt={isDarkMode ? alt : ''} name={alt} role={role} label={label} />
          </div>
        </div>
        {fadingFrom && (
          // Flat copy of the old side, laid over the card, fading away (index.css: .profile-card-fade)
          <div
            key={fadeCount}
            className={`profile-card-face profile-card-fade ${fadingFrom === 'dark' ? 'back' : 'front'}`}
            aria-hidden="true"
            onAnimationEnd={() => setFadingFrom(null)}
          >
            <CardSide photo={fadingFrom === 'dark' ? darkPhoto : lightPhoto} photoAlt="" name={alt} role={role} label={label} />
          </div>
        )}
      </div>
      <div className="profile-card-hint" aria-hidden="true">← swipe to flip →</div>
    </>
  );
};

export default ProfileCard;
