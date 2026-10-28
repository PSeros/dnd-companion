import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

export function MemberAvatar({ name, className }: { readonly name: string; readonly className?: string }) {
  return (
    <Avatar className={cn('size-9 rounded-lg', className)}>
      <AvatarFallback className="rounded-lg bg-secondary font-display font-bold text-secondary-foreground">
        {name.slice(0, 1).toUpperCase()}
      </AvatarFallback>
    </Avatar>
  );
}
