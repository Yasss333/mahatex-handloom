// Event images come from MAHATEX's public archive. Only the labelled portrait
// identifies Deepak Khandekar; event captions do not identify individual attendees.
export const heroSlides = [
  { image: '/assets/albums/showroom-ribbon.webp', title: 'MAHATEX showroom inauguration', caption: 'A ribbon-cutting ceremony from the MAHATEX archive', portrait: false },
  { image: '/assets/leadership/deepak-khandekar.jpeg', title: 'Shri. Deepak Khandekar', caption: 'Administrator/ Managing Director', portrait: true },
  { image: '/assets/albums/showroom-textiles.webp', title: 'An official visit to MAHATEX', caption: 'Dignitaries explore the handloom collection', portrait: false },
  { image: '/assets/albums/showroom-team.webp', title: 'A shared milestone for handloom', caption: 'The team and guests at a showroom opening', portrait: false },
];

export const SLIDE_INTERVAL_MS = 1800;
export type SlideshowState = { index: number; paused: boolean };
export type SlideshowAction = 'tick' | 'toggle' | 'next' | 'previous';

export function slideshowReducer(state: SlideshowState, action: SlideshowAction): SlideshowState {
  if (action === 'toggle') return { ...state, paused: !state.paused };
  if (action === 'tick' && state.paused) return state;
  const direction = action === 'previous' ? -1 : 1;
  return { ...state, index: (state.index + direction + heroSlides.length) % heroSlides.length };
}
