/**
 * Reusable editorial section header combining a JetBrains Mono section index
 * (e.g., "02 // Stack Técnica"), a Space Grotesk display headline, and an optional
 * supporting description or action slot on the right.
 *
 * @param {object} props - Component properties.
 * @param {string} props.eyebrow - Monospace technical index or eyebrow label.
 * @param {string} props.title - Section heading text.
 * @param {string} [props.description] - Optional supporting right-aligned description.
 * @param {React.ReactNode} [props.rightSlot] - Optional custom right-aligned controls.
 * @returns {JSX.Element} Editorial section header block.
 */
export function SectionHeader({ eyebrow, title, description, rightSlot }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-label-md text-primary uppercase">{eyebrow}</span>
        <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="font-sans text-body-md text-on-surface-variant max-w-md">{description}</p>
      ) : null}
      {rightSlot ? <div className="flex items-center gap-3">{rightSlot}</div> : null}
    </div>
  );
}
