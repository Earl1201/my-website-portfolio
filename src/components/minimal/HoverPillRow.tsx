import { useRef, type FocusEvent, type HTMLAttributes, type PointerEvent, type TransitionEvent } from 'react';

/**
 * A row of links where the black button fill follows the mouse (or keyboard focus).
 * The `.btn` in the row (Resume) is the resting spot: point at another link and the fill
 * slides over to it; leave the row and it slides back to the `.btn`.
 * Styles: `.pill-row` in index.css.
 */
const HoverPillRow = ({ children, className = '', ...rest }: HTMLAttributes<HTMLDivElement>) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const litLinkRef = useRef<HTMLElement | null>(null); // link the fill is on (gets light text)
  const isSlidingRef = useRef(false);

  const restingLink = () => rowRef.current?.querySelector<HTMLElement>(':scope > .btn') ?? null;

  // Put the fill over `link` (sliding there if `animate`) and give that link the light text
  const moveFillTo = (link: HTMLElement, animate: boolean) => {
    const pill = pillRef.current;
    if (!pill) return;
    if (animate && link !== litLinkRef.current) isSlidingRef.current = true;
    pill.classList.toggle('is-sliding', animate);
    pill.style.transform = `translate(${link.offsetLeft}px, ${link.offsetTop}px)`;
    pill.style.width = `${link.offsetWidth}px`;
    pill.style.height = `${link.offsetHeight}px`;
    litLinkRef.current?.classList.remove('is-lit');
    link.classList.add('is-lit');
    litLinkRef.current = link;
  };

  // Back at rest: hide the moving fill and let the Resume button show its own black again
  const finish = () => {
    rowRef.current?.classList.remove('pill-on');
    litLinkRef.current?.classList.remove('is-lit');
    litLinkRef.current = null;
    isSlidingRef.current = false;
  };

  const lightUp = (target: EventTarget | null) => {
    const row = rowRef.current;
    const home = restingLink();
    const link = (target as HTMLElement | null)?.closest?.<HTMLElement>('a, button');
    if (!row || !home || !link || link.parentElement !== row) return;
    if (!row.classList.contains('pill-on')) {
      // First hover: drop the fill exactly over the Resume button, then slide from there
      moveFillTo(home, false);
      row.classList.add('pill-on');
      void pillRef.current?.offsetWidth; // apply the start position before the slide begins
    }
    moveFillTo(link, true);
  };

  const goHome = () => {
    const home = restingLink();
    if (!home || !rowRef.current?.classList.contains('pill-on')) return;
    if (litLinkRef.current !== home) moveFillTo(home, true);
    else if (!isSlidingRef.current) finish();
  };

  const onPillTransitionEnd = (e: TransitionEvent<HTMLSpanElement>) => {
    if (e.propertyName !== 'transform') return;
    isSlidingRef.current = false;
    if (litLinkRef.current === restingLink()) finish();
  };

  return (
    <div
      ref={rowRef}
      className={`pill-row ${className}`}
      onPointerOver={(e: PointerEvent<HTMLDivElement>) => { if (e.pointerType !== 'touch') lightUp(e.target); }}
      onPointerLeave={goHome}
      onFocus={(e: FocusEvent<HTMLDivElement>) => lightUp(e.target)}
      onBlur={(e: FocusEvent<HTMLDivElement>) => { if (!rowRef.current?.contains(e.relatedTarget as Node | null)) goHome(); }}
      {...rest}
    >
      {children}
      <span ref={pillRef} className="pill-row-fill" aria-hidden="true" onTransitionEnd={onPillTransitionEnd} />
    </div>
  );
};

export default HoverPillRow;
