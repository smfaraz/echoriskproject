import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'About_us/About_us.html'),
        analysis: resolve(__dirname, 'analysis_page/analysis_page.html'),
        contact: resolve(__dirname, 'Contact_us/contact.html'),
        guide: resolve(__dirname, 'guide/analyzer_guide.html'),
        login: resolve(__dirname, 'login/login_page.html')
      }
    }
  }
});
