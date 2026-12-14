export const kinds = ['rfq', 'contact'] as const;
export type RequestKind = (typeof kinds)[number];
export const fields = ['name', 'company', 'email', 'country', 'phone', 'sector', 'part', 'model', 'quantity', 'message', 'items'] as const;
export type Field = (typeof fields)[number];
