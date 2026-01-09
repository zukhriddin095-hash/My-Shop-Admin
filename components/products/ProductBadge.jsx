export default function ProductBadge({ label }) {
  if (!label) return null;

  return (
    <span
      className="absolute top-3 left-3 rounded-full bg-primary px-3 py-1
      text-xs font-medium text-primary-foreground"
    >
      {label}
    </span>
  );
}
