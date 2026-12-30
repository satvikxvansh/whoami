// Lets any component make the mascot in the dock speak.
export const say = (text) => window.dispatchEvent(new CustomEvent('node:say', { detail: text }))

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function goTo(id) {
  const behavior = reducedMotion() ? 'auto' : 'smooth'
  if (id === 'home') window.scrollTo({ top: 0, behavior })
  else document.getElementById(id)?.scrollIntoView({ behavior })
}
