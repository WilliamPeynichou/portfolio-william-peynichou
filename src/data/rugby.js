// Blessures pour 1 000 h par poste, saisons 2022 à 2025 (export public de RugbyInjuryPredict).
export const INCIDENCE = { prop: 17.5, hooker: 13.7, lock: 17.2, backRow: 21.2, scrumHalf: 31, flyHalf: 32.2, centre: 28.9, wing: 22.1, fullback: 24 }

// Numéro, position sur un terrain de 320 × 200, poste.
export const PLAYERS = [
  [1, 72, 70, 'prop'], [2, 72, 100, 'hooker'], [3, 72, 130, 'prop'],
  [4, 98, 85, 'lock'], [5, 98, 115, 'lock'],
  [6, 122, 60, 'backRow'], [7, 122, 140, 'backRow'], [8, 128, 100, 'backRow'],
  [9, 156, 120, 'scrumHalf'], [10, 184, 98, 'flyHalf'],
  [12, 210, 78, 'centre'], [13, 234, 58, 'centre'],
  [11, 236, 164, 'wing'], [14, 262, 34, 'wing'], [15, 280, 108, 'fullback'],
]

export const POSITIONS = {
  fr: { prop: 'Pilier', hooker: 'Talonneur', lock: 'Deuxième ligne', backRow: 'Troisième ligne', scrumHalf: 'Demi de mêlée', flyHalf: 'Demi d’ouverture', centre: 'Centre', wing: 'Ailier', fullback: 'Arrière' },
  en: { prop: 'Prop', hooker: 'Hooker', lock: 'Lock', backRow: 'Back row', scrumHalf: 'Scrum-half', flyHalf: 'Fly-half', centre: 'Centre', wing: 'Wing', fullback: 'Full-back' },
}
