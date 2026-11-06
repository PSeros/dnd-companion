import 'server-only';
import { ConcurrentModificationError } from '@dnd/application';
import { attemptAction } from './attemptAction';

export type SaveOutcome =
  | { readonly status: 'saved' }
  | { readonly status: 'conflict' }
  | { readonly status: 'error'; readonly message: string };

/** Speichern mit optimistischem Locking: Ein Konflikt ist kein Fehler, sondern eine Entscheidung für den Benutzer. */
export async function attemptSave(work: () => Promise<void>): Promise<SaveOutcome> {
  try {
    await work();
    return { status: 'saved' };
  } catch (error) {
    if (error instanceof ConcurrentModificationError) {
      return { status: 'conflict' };
    }
    const outcome = await attemptAction(() => Promise.reject<never>(error));
    return { status: 'error', message: !outcome.ok && outcome.state.status === 'error' ? outcome.state.message : '' };
  }
}
