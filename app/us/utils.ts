/** Nomi delle cartelle della galleria che non vanno mostrati così come sono */
const SECTION_LABELS: Record<string, string> = {
  other: 'Altri ricordi',
}

export function formatSectionName(name: string): string {
  if (SECTION_LABELS[name.toLowerCase()]) return SECTION_LABELS[name.toLowerCase()]
  return name
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
