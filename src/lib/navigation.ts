// Random navigation helper - returns a random route from available routes
export const navigationRoutes = [
  '/',
  '/blog',
  '/blog/1',
  '/blog/2',
  '/blog/3',
  '/blog/4',
  '/blog/5',
  '/about',
  '/contact',
  '/service/1',
  '/service/2',
  '/service/3',
  '/portfolio/1',
  '/portfolio/2',
  '/portfolio/3',
];

export function getRandomRoute(): string {
  return navigationRoutes[Math.floor(Math.random() * navigationRoutes.length)];
}

export function getRandomId(max: number = 5): number {
  return Math.floor(Math.random() * max) + 1;
}