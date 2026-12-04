import { defineConfig } from 'vite'
import { profileMarkup } from './src/profile.ts'

// https://vite.dev/config/
export default defineConfig({
  publicDir: false,
  plugins: [{
    name: 'render-profile',
    transformIndexHtml(html) {
      return html.replace('<div id="app"></div>', () => `<div id="app">${profileMarkup}</div>`)
    },
  }],
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
})
