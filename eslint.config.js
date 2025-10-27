import js from '@eslint/js'
import globals from 'globals'
import prettier from 'eslint-plugin-prettier/recommended'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig(globalIgnores(['dist', 'node_modules', '.yarn', '.pnp.*']), {
	files: ['**/*.{js,jsx}'],
	extends: [js.configs.recommended, reactHooks.configs.flat.recommended, reactRefresh.configs.vite, prettier],
	languageOptions: {
		ecmaVersion: 2020,
		globals: globals.browser,
		sourceType: 'module',
		parserOptions: {
			ecmaVersion: 'latest',
			ecmaFeatures: { jsx: true },
			sourceType: 'module'
		}
	},
	rules: {
		'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
		'import/no-unresolved': 'off',
		'prettier/prettier': [
			'error',
			{
				trailingComma: 'none',
				useTabs: true,
				tabWidth: 4,
				semi: false,
				singleQuote: true,
				printWidth: 120,
				bracketSameLine: true,
				arrowParens: 'avoid',
				endOfLine: 'auto'
			}
		]
	}
})
