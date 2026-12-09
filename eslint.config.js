import js from '@eslint/js'
import astro from 'eslint-plugin-astro'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

// Los .astro también: el código entre --- y los <script> (eslint-plugin-astro los separa y
// los revisa con las mismas reglas). `astro check` no sirve con TypeScript 7 y Astro lo va a
// retirar, así que el lint es lo que revisa los componentes (pnpm lint, y en el CI).
const CODE = ['**/*.{js,mjs,cjs,ts}', '**/*.astro']

export default defineConfig([
  // Código generado: el build (dist/) y los tipos de Astro (.astro/)
  globalIgnores(['dist', '.dist-next', '.dist-old', '.astro']),
  { files: CODE, plugins: { js }, extends: ['js/recommended'] },
  { files: CODE, languageOptions: { globals: globals.browser } },
  tseslint.configs.recommended,
  astro.configs.recommended
])
