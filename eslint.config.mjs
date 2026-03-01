// @ts-nocheck
import eslint from '@eslint/js';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: ['eslint.config.mjs'],
  },
  eslint.configs.recommended,
  ...tseslint.configs.disableTypeChecked, // Mudamos de TypeChecked para apenas recommended
  eslintPluginPrettierRecommended,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
      sourceType: 'commonjs',
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    rules: {
      // Liberdade total com 'any'
      '@typescript-eslint/no-explicit-any': 'off',
      
      // Promessas: 'warn' ainda avisa, mas não quebra o build
      '@typescript-eslint/no-floating-promises': 'off',
      
      // Desativa o erro de variáveis não usadas (bom para rascunhar código)
      '@typescript-eslint/no-unused-vars': 'off',

      // Desativa verificações chatas de "unsafe" que vêm do TypeChecked
      '@typescript-eslint/no-unsafe-argument': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',

      // Prettier: Ajusta para não reclamar tanto de quebra de linha
      "prettier/prettier": ["warn", { endOfLine: "auto" }],
    },
  },
);