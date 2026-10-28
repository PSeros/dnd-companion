export const REST_KINDS = ['shortRest', 'longRest'] as const;
export type RestKind = (typeof REST_KINDS)[number];
