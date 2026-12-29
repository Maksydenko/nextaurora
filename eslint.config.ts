import type { Linter } from 'eslint'
import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier/flat'
import boundaries from 'eslint-plugin-boundaries'
import jsdoc from 'eslint-plugin-jsdoc'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import perfectionist from 'eslint-plugin-perfectionist'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import tsdoc from 'eslint-plugin-tsdoc'
import unusedImports from 'eslint-plugin-unused-imports'
import tseslint from 'typescript-eslint'

import eslint from '@eslint/js'
import stylistic from '@stylistic/eslint-plugin'
import pluginQuery from '@tanstack/eslint-plugin-query'

const slicedLayers = ['views', 'widgets', 'features', 'entities']

const viewSliceSegments = ['api', 'config', 'lib', 'model', 'ui']

const documentationRules = (contexts: string[]): Linter.RulesRecord => ({
  'jsdoc/require-description': ['error', { contexts }],
  'jsdoc/require-jsdoc': [
    'error',
    { contexts, enableFixer: false, require: { FunctionDeclaration: false } }
  ]
})

const eslintConfig = defineConfig(
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
  eslint.configs.recommended,
  ...nextVitals,
  ...nextTs,
  ...tseslint.configs.recommendedTypeCheckedOnly,
  { rules: jsxA11y.flatConfigs.recommended.rules },
  ...pluginQuery.configs['flat/recommended'],
  perfectionist.configs['recommended-natural'],
  prettier,
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    plugins: {
      '@stylistic': stylistic,
      'simple-import-sort': simpleImportSort,
      'unused-imports': unusedImports
    },
    rules: {
      '@stylistic/padding-line-between-statements': [
        'warn',
        {
          blankLine: 'always',
          next: ['class', 'const', 'export', 'function', 'let', 'var'],
          prev: 'import'
        },
        { blankLine: 'always', next: '*', prev: 'directive' },
        { blankLine: 'any', next: 'directive', prev: 'directive' },
        { blankLine: 'always', next: 'return', prev: '*' },
        {
          blankLine: 'always',
          next: ['do', 'for', 'if', 'switch', 'try', 'while', 'with'],
          prev: '*'
        },
        {
          blankLine: 'always',
          next: '*',
          prev: ['do', 'for', 'if', 'switch', 'try', 'while', 'with']
        }
      ],
      '@typescript-eslint/consistent-type-imports': [
        'error',
        {
          disallowTypeAnnotations: false,
          fixStyle: 'inline-type-imports',
          prefer: 'type-imports'
        }
      ],
      '@typescript-eslint/explicit-module-boundary-types': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-import-type-side-effects': 'error',
      '@typescript-eslint/no-inferrable-types': [
        'warn',
        { ignoreParameters: false, ignoreProperties: false }
      ],
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/require-await': 'off',
      '@typescript-eslint/unbound-method': 'off',
      'arrow-body-style': ['warn', 'as-needed'],
      curly: ['warn', 'all'],
      eqeqeq: ['error', 'always', { null: 'ignore' }],
      'func-style': ['warn', 'expression'],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-lonely-if': 'warn',
      'no-restricted-imports': [
        'error',
        { paths: [{ message: 'Use `next/navigation`.', name: 'next/router' }] }
      ],
      'no-restricted-syntax': [
        'warn',
        {
          message:
            'React default import is unnecessary. Use destructuring import.',
          selector:
            "ImportDeclaration[source.value='react'] ImportDefaultSpecifier"
        },
        {
          message: 'Avoid redundant primitive generic.',
          selector: [
            'CallExpression[callee.name=/^use/] >' +
              'TSTypeParameterInstantiation >' +
              ':matches(TSBigIntKeyword, TSBooleanKeyword, TSNullKeyword,' +
              'TSNumberKeyword, TSStringKeyword, TSSymbolKeyword, TSUndefinedKeyword)'
          ].join(' ')
        },
        {
          message: 'Avoid `export default` on declarations.',
          selector: 'ExportDefaultDeclaration > FunctionDeclaration'
        },
        {
          message: 'Use an as const map and a matching ValueOf type instead.',
          selector: 'TSEnumDeclaration'
        }
      ],
      'no-self-compare': 'error',
      'no-template-curly-in-string': 'error',
      'no-unused-vars': 'off',
      'no-useless-rename': 'warn',
      'object-shorthand': ['warn', 'always'],
      'perfectionist/sort-imports': 'off',
      'perfectionist/sort-jsx-props': 'off',
      'perfectionist/sort-named-imports': 'off',
      'prefer-template': 'warn',
      'react/button-has-type': 'warn',
      'react/jsx-curly-brace-presence': [
        'warn',
        { children: 'never', propElementValues: 'always', props: 'never' }
      ],
      'react/jsx-no-useless-fragment': ['warn', { allowExpressions: false }],
      'react/jsx-sort-props': [
        'warn',
        {
          callbacksLast: true,
          ignoreCase: true,
          reservedFirst: true,
          shorthandLast: true
        }
      ],
      'react/no-array-index-key': 'warn',
      'react/no-multi-comp': 'error',
      'react/self-closing-comp': 'warn',
      'simple-import-sort/imports': [
        'warn',
        {
          groups: [
            /**
             * `import type` appends `\\u0000` for grouping. Include it so that
             * React and Next.js imports stay in these buckets and above
             * `^[a-z]` packages.
             */
            ['^react(\\u0000)?$', '^react-dom(\\u0000)?$'],
            ['^next(\\u0000)?$', '^next/'],
            ['^[a-z]'],
            ['^@'],
            ['^@/application/'],
            ['^@/views/'],
            ['^@/widgets/'],
            ['^@/features/'],
            ['^@/entities/'],
            ['^@/shared/'],
            ['^@/'],
            ['\\/enums$', '\\.enum$'],
            ['\\/types$', '\\.type$'],
            ['\\/constants$', '\\.const$'],
            ['\\/configs$', '\\.config$'],
            ['\\/schemas$', '\\.schema$'],
            ['\\/mocks$', '\\.mock$'],
            ['\\/data$', '\\.data$'],
            ['\\/utils$', '\\.util$'],
            ['\\/services$', '\\.service$'],
            ['\\/stores$', '\\.store$'],
            ['\\/atoms$', '\\.atom$'],
            ['\\/contexts$', '\\.context$'],
            ['\\/hooks$', '^\\.\\.*/use[A-Z].*$', '^\\.*/use[A-Z].*$'],
            ['^\\.\\.(?!/?$)', '^\\.(?!/?$)'],
            ['^'],
            ['^.+\\.module\\.s?css$'],
            ['^\\u0000']
          ]
        }
      ],
      'unused-imports/no-unused-imports': 'warn',
      'unused-imports/no-unused-vars': [
        'warn',
        {
          args: 'after-used',
          argsIgnorePattern: '^_',
          vars: 'all',
          varsIgnorePattern: '^_'
        }
      ]
    }
  },
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname
      }
    }
  },
  {
    files: ['**/*.{ts,tsx}'],
    plugins: { tsdoc },
    rules: { 'tsdoc/syntax': 'warn' }
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { boundaries },
    rules: {
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: [
            { allow: { to: { element: { types: ['shared', 'i18n'] } } } },
            {
              allow: { to: { element: { type: 'application' } } },
              from: { element: { type: 'app' } }
            },
            ...slicedLayers.map((type, index) => ({
              allow: {
                to: { element: { fileInternalPath: 'index.ts', type } }
              },
              from: {
                element: {
                  types: ['app', 'application', ...slicedLayers.slice(0, index)]
                }
              }
            }))
          ]
        }
      ],
      'boundaries/no-unknown-files': 'error'
    },
    settings: {
      'boundaries/elements': [
        /**
         * Grouped page slices sit one level below `views`; ungrouped slices
         * keep the layer pattern.
         */
        {
          pattern: `src/views/*/!(${viewSliceSegments.join('|')})`,
          type: 'views'
        },
        ...slicedLayers.map(type => ({ pattern: `src/${type}/*`, type })),
        ...['app', 'application', 'shared', 'i18n'].map(type => ({
          pattern: `src/${type}`,
          type
        }))
      ],
      'boundaries/files': [{ category: 'proxy', pattern: 'src/proxy.ts' }],
      'boundaries/root-path': import.meta.dirname
    }
  },
  {
    files: ['**/*.{ts,tsx}'],
    ignores: ['**/*.test.{ts,tsx}'],
    plugins: { jsdoc },
    rules: {
      ...documentationRules([
        /**
         * Components are PascalCase arrow functions, optionally wrapped in
         * `memo`.
         */
        'ExportNamedDeclaration[declaration]:not([declaration.declarations.0.id.name=/^[A-Z]/]:matches([declaration.declarations.0.init.type="ArrowFunctionExpression"], [declaration.declarations.0.init.callee.name="memo"]))',
        'ExportDefaultDeclaration:not([declaration.type="Identifier"])',
        ':matches(ExportNamedDeclaration, ExportDefaultDeclaration) > ClassDeclaration > ClassBody > MethodDefinition[kind="method"]:not([accessibility="private"], [accessibility="protected"], [key.type="PrivateIdentifier"])'
      ]),
      'jsdoc/check-param-names': [
        'error',
        {
          allowExtraTrailingParamDocs: true,
          checkDestructured: false,
          enableFixer: false
        }
      ]
    },
    settings: { jsdoc: { mode: 'typescript' } }
  },
  { files: ['*.{ts,tsx}'], rules: { 'jsdoc/require-jsdoc': 'off' } },
  {
    files: ['src/**/*.enum.{ts,tsx}'],
    rules: documentationRules([
      'ExportNamedDeclaration[declaration]:not([declaration.typeAnnotation.typeName.name="ValueOf"])'
    ])
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
      '@typescript-eslint/naming-convention': [
        'error',
        { format: ['PascalCase'], selector: ['interface', 'typeAlias'] },
        {
          filter: { match: true, regex: '^dynamicParams$' },
          format: null,
          modifiers: ['exported'],
          selector: 'variable'
        },
        {
          format: null,
          modifiers: ['destructured'],
          selector: 'variable',
          types: ['boolean']
        },
        {
          format: ['PascalCase'],
          prefix: ['is', 'has', 'can', 'should', 'will', 'did', 'was', 'needs'],
          selector: 'variable',
          types: ['boolean']
        },
        {
          filter: {
            match: false,
            regex:
              '^(revalidate|dynamic|dynamicParams|fetchCache|runtime|preferredRegion|maxDuration)$'
          },
          format: ['UPPER_CASE'],
          modifiers: ['const', 'global'],
          selector: 'variable',
          types: ['string', 'number', 'boolean']
        }
      ],
      '@typescript-eslint/no-confusing-void-expression': [
        'error',
        { ignoreArrowShorthand: true, ignoreVoidOperator: true }
      ]
    }
  },
  {
    extends: [tseslint.configs.disableTypeChecked],
    files: ['**/*.{js,jsx,mjs,cjs}'],
    rules: { '@typescript-eslint/explicit-module-boundary-types': 'off' }
  }
)

export default eslintConfig
