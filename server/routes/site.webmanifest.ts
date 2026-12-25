/** The web app manifest: what the site is called when somebody saves it to a home screen. */
import { SITE } from '../../app/data/site'

export default defineEventHandler((event) => {
  setHeader(event, 'Content-Type', 'application/manifest+json; charset=UTF-8')
  return {
    name: SITE.name,
    short_name: SITE.name,
    description: 'See your IP address and change it to another country.',
    icons: [
      { src: '/favicon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/favicon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    theme_color: '#0D1117',
    background_color: '#0D1117',
    display: 'standalone',
    start_url: '/',
  }
})
