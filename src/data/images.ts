import dimensions from './image-dimensions.json';
export function imageSize(src: string): { width?: number; height?: number } {
  // Copia: Astro añade su clase al objeto en desarrollo y, si se comparte, pisa la de otras imágenes.
  return { ...dimensions[src as keyof typeof dimensions] };
}
