import css from '@eslint/css';
import js from '@eslint/js';
import json from '@eslint/json';
import eslintConfigPrettier from 'eslint-config-prettier';
import eslintPluginPrettier from 'eslint-plugin-prettier';
import pluginVue from 'eslint-plugin-vue';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
    {
        ignores: [
            'dist/**',
            'node_modules/**',
            'public/**',
            '.vscode/**',
            'docs/**',
            '.husky/**',
            '.local/**',
            'bin/**',
            'Dockerfile'
        ]
    },
    {
        files: ['eslint.config.mjs', 'vite.config.ts'],
        languageOptions: {
            globals: globals.node,
            sourceType: 'module'
        },
        rules: {
            'prettier/prettier': 'off'
        }
    },
    {
        files: ['.prettierrc.cjs', '.stylelintrc.js', '.*rc.js', '.*rc.cjs'],
        languageOptions: {
            globals: globals.node,
            sourceType: 'commonjs'
        },
        rules: {
            'prettier/prettier': 'off'
        }
    },
    {
        files: ['**/*.{js,mjs,cjs,ts,mts,cts,vue}'],
        plugins: { js },
        extends: ['js/recommended'],
        languageOptions: {
            globals: globals.browser
        }
    },
    ...tseslint.configs.recommended,
    ...pluginVue.configs['flat/recommended'],
    {
        files: ['**/*.vue'],
        languageOptions: {
            parserOptions: {
                parser: tseslint.parser
            }
        }
    },
    {
        files: ['**/*.json'],
        plugins: { json },
        language: 'json/json',
        extends: ['json/recommended']
    },
    {
        files: ['**/*.jsonc'],
        plugins: { json },
        language: 'json/jsonc',
        extends: ['json/recommended']
    },
    {
        files: ['**/*.css'],
        plugins: { css },
        language: 'css/css',
        extends: ['css/recommended']
    },
    {
        plugins: {
            prettier: eslintPluginPrettier
        },
        rules: {
            'prettier/prettier': 'warn',
            'no-console': 'off',
            'no-debugger': 'warn',
            'vue/multi-word-component-names': 'off'
        }
    },
    {
        files: ['.prettierrc.cjs', '.stylelintrc.js', '.commitlintrc.js', '.*rc.js', '.*rc.cjs'],
        rules: {
            'prettier/prettier': 'off'
        }
    },
    eslintConfigPrettier
]);
