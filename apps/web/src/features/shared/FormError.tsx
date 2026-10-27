import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import type { FormState } from './formState';

export function FormError({ state }: { readonly state: FormState }) {
  if (state.status !== 'error') {
    return null;
  }
  return (
    <Alert variant="destructive">
      <AlertCircle aria-hidden />
      <AlertDescription>{state.message}</AlertDescription>
    </Alert>
  );
}
