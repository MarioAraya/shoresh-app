/**
 * Correspondencias número → sefirá y número → letra hebrea (spec 00/04/05),
 * compartidas entre lectura.ts (texto) y carta.ts (carta compartible).
 */
export const SEFIRA_POR_NUMERO: Record<number, string> = {
  1: 'keter',
  2: 'jojma',
  3: 'bina',
  4: 'jesed',
  5: 'gevura',
  6: 'tiferet',
  7: 'netzaj',
  8: 'hod',
  9: 'yesod',
};

export const LETRA_POR_NUMERO: Record<number, string> = {
  1: 'alef',
  2: 'bet',
  3: 'guimel',
  4: 'dalet',
  5: 'hei',
  6: 'vav',
  7: 'zain',
  8: 'jet',
  9: 'tet',
};
