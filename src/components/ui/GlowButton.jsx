/**
 * GlowButton — Reusable neon CTA button.
 * Props: variant ('outline' | 'filled'), onClick, href, children, style
 */
export default function GlowButton({ children, variant = 'outline', href, onClick, style, ...props }) {
  const cls = `btn-neon ${variant === 'filled' ? 'btn-neon-filled' : ''}`;

  if (href) {
    return (
      <a className={cls} href={href} style={style} {...props}>
        <span>{children}</span>
      </a>
    );
  }
  return (
    <button className={cls} onClick={onClick} style={style} {...props}>
      <span>{children}</span>
    </button>
  );
}
