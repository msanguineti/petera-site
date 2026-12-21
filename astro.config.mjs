// @ts-check
import { defineConfig } from 'astro/config'

export default defineConfig({
  output: 'static',
  compressHTML: true, // Preserve Astro 6 whitespace around inline elements.
  site: 'https://petera.app',
})
