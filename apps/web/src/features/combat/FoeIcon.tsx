import { cn } from '@/lib/utils';

/** Das allgemeine Gegner-Icon: Mitspieler erfahren daraus nicht, wer ihnen gegenübersteht. */
export function FoeIcon({ className }: { readonly className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('size-5', className)}
    >
      <path d="M5 2c-.5 3 .5 5.5 2.5 7" />
      <path d="M19 2c.5 3-.5 5.5-2.5 7" />
      <path d="M12 8a7 7 0 0 0-7 7c0 3.5 3 7 7 7s7-3.5 7-7a7 7 0 0 0-7-7" />
      <path d="m9 14 1.5 1" />
      <path d="m15 14-1.5 1" />
      <path d="M10 18.5h4" />
    </svg>
  );
}
