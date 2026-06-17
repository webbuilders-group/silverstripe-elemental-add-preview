/**
 * @typedef {object} ESLintRules
 * @property {import('eslint/rules').ESLintRules} rules Object of rules to apply
 * @typedef {import('eslint').Linter.Config&ESLintRules} ESLintConfig
 */

/**
 * @type {ESLintConfig}
 */
module.exports = {
    plugins: [
        'jsdoc',
    ],
    env: {
        browser: true,
        es6: true,
        es2020: true,
    },
    parserOptions: {
        ecmaVersion: 2022,
    },
    extends: [
        'airbnb',
        'plugin:jsdoc/recommended',
    ],
    settings: {
        react: {
            version: 'detect',
        },
        'import/core-modules': [
            'lib/Injector',
            'i18n',
        ],
        jsdoc: {
            mode: 'typescript',
        },
    },
    globals: {
        ss: 'readonly',
    },
    rules: {
        quotes: ['error', 'single'],
        'max-len': [
            'off',
        ],
        semi: [2, 'always'],
        indent: [
            'error',
            4,
            {
                SwitchCase: 1,
            },
        ],
        'react/jsx-filename-extension': [
            // most disruptive with the file renames
            'off',
        ],
        'react/require-default-props': [
            // very useful for future development and generating test/storybook mocks
            'off',
        ],
        'react/prop-types': [
            // useful for getting a clear indication of a component's signature
            'off',
            {
                // shouldn't need to define children, also ineffective to use `PropTypes.node` as it still fails for stateless components
                ignore: ['children'],
            },
        ],
        'arrow-parens': [
            'off',
        ],
        'react/no-find-dom-node': [
            // can use refs instead
            'off',
        ],
        'no-underscore-dangle': [
            'off',
            {
                allow: [
                    '_t',
                ],
                allowAfterThis: true,
            },
        ],
        'no-unused-vars': [
            'error',
            {
                vars: 'local',
                ignoreRestSiblings: true,
            },
        ],
        // increased to error because it's strongly discouraged
        'react/no-danger': [
            'error',
        ],
        'react/jsx-indent': [2, 4],
        'react/jsx-indent-props': [2, 4],
        'no-plusplus': 0,
        'react/no-unused-prop-types': [
            // we want to capture prop types that aren't used
            'error',
        ],
        // May revise this when as we get more cleanup done
        'react/forbid-prop-types': [
            'off',
        ],
        'react/prefer-stateless-function': [
            'error',
            { ignorePureComponents: true },
        ],
        'import/prefer-default-export': [
            'off',
        ],
        'import/first': [
            'off',
        ],
        'class-methods-use-this': [
            'off',
        ],
        // this one makes no sense in some regex contexts
        'no-useless-escape': [
            'off',
        ],
        // these accessibility rules will be a detriment to existing code/styles,
        // perhaps in the future
        'jsx-a11y/href-no-hash': [
            'off',
        ],
        'jsx-a11y/iframe-has-title': [
            'off',
        ],
        'jsx-a11y/anchor-has-content': [
            'off',
        ],
        'no-prototype-builtins': [
            'off',
        ],
        'jsdoc/check-tag-names': [
            1,
            {
                definedTags: [
                    'jsx',
                ],
            },
        ],
        'jsdoc/tag-lines': [1, 'never'],
        'prefer-template': 0,
        'no-useless-concat': 1,
        'jsdoc/require-returns-description': 0,
        'arrow-body-style': [2, 'always'],
        'operator-linebreak': [2, 'after'],
        'react/jsx-props-no-spreading': 0,
        'react/jsx-no-bind': [2, {
            ignoreDOMComponents: false,
            ignoreRefs: false,
            allowArrowFunctions: false,
            allowFunctions: false,
            allowBind: false,
        }],
        'prefer-destructuring': 0,
        'import/no-extraneous-dependencies': [
            2,
            {
                devDependencies: [
                    '**/dev/*.js',
                ],
            },
        ],
        eqeqeq: 0,
        'no-multiple-empty-lines': [
            2,
            {
                max: 2,
            },
        ],
        radix: [2, 'as-needed'],
        'global-require': 0,
        'react/no-deprecated': 2,
        'jsx-a11y/label-has-associated-control': 0,
        'react/jsx-one-expression-per-line': 0,
        'no-use-before-define': 0,
        'no-param-reassign': 0,
        'default-case': 0,
        'no-warning-comments': [1, { terms: ['todo', 'fixme'], location: 'anywhere' }],
        'react/sort-comp': 0,
        'react/destructuring-assignment': 0,
        'react/no-unused-class-component-methods': 0,
        'jsdoc/require-jsdoc': [
            1,
            {
                require: {
                    ArrowFunctionExpression: false,
                    ClassDeclaration: false,
                    ClassExpression: false,
                    FunctionDeclaration: true,
                    FunctionExpression: true,
                    MethodDefinition: true,
                },
            },
        ],
    },
};
