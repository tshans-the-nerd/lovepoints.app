export function createPageUrl(pageName) {
  const routes = {
    Dashboard: '/',
    SendPoints: '/send',
    Wishlist: '/wishlist',
    Achievements: '/achievements',
    Profile: '/profile',
  }
  return routes[pageName] || '/'
}

