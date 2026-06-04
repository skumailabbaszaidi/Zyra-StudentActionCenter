export default function Avatar({
  name,
  size = 'md',
}: {
  name: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('');

  const sizeClass = {
    sm: 'h-10 w-10 text-sm',
    md: 'h-14 w-14 text-base',
    lg: 'h-16 w-16 text-lg',
  }[size];

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-accent font-semibold text-muted ${sizeClass}`}
    >
      {initials}
    </div>
  );
}
