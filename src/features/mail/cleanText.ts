export function очиститьТекст(text: string) {
  return text.replace(/[\u202f\u00a0]/g, " ");
}
