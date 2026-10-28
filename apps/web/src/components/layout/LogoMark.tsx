import { cn } from '@/lib/utils';

/** W20 als Markenzeichen – bewusst schlicht, damit es auch klein lesbar bleibt. */
export function LogoMark({ className }: { readonly className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinejoin="round"
      className={cn('size-6 text-primary', className)}
    >
      <path d="M12 2 21 7v10l-9 5-9-5V7z" />
      <path d="M12 6.5 17 15H7z" />
    </svg>
  );
}
