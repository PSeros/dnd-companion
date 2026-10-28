import { CheckCircle2 } from 'lucide-react';
import type { FormState } from './formState';

export function FormSuccess({ state }: { readonly state: FormState }) {
  if (state.status !== 'success') {
    return null;
  }
  return (
    <p role="status" className="flex items-center gap-2 text-sm text-hp-high">
      <CheckCircle2 aria-hidden className="size-4" />
      {state.message}
    </p>
  );
}
