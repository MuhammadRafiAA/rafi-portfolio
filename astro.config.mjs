import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://MuhammadRafiAA.github.io',
  base: '/rafi-portfolio',
  output: 'static',
  build: {
    format: 'directory'
  }
});
