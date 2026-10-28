export type FormState =
  | { readonly status: 'idle' }
  | { readonly status: 'success'; readonly message: string }
  | { readonly status: 'error'; readonly message: string; readonly values?: Readonly<Record<string, string>> };

export const IDLE_FORM_STATE: FormState = { status: 'idle' };
