'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

// Directories with their own config, which other configs don't apply to.
// These were directories with `"root": true` in .eslintrc.json.
const rootDirs = {
	modules: [ 'modules/**' ],
	qunit: [ 'tests/qunit/**' ],
	selenium: [ 'tests/selenium/**' ]
};

// Shared by modules and QUnit tests (was modules/.eslintrc.json)
const modulesConfig = [
	wikimedia( 'client', 'jquery', 'mediawiki' ),
	{
		rules: {
			'max-len': 'off',
			'no-jquery/no-global-selector': 'off',
			'no-jquery/no-class-state': 'off',
			'implicit-arrow-linebreak': 'warn',
			'mediawiki/no-unlabeled-buttonwidget': 'warn',
			'no-jquery/no-jquery-ui': 'warn'
		},
		settings: {
			jsdoc: {
				preferredTypes: {
					DiffPage: 'DiffPage',
					Pointer: 'Pointer',
					PointerLine: 'PointerLine',
					PointerView: 'PointerView',
					Revision: 'Revision',
					RevisionList: 'RevisionList',
					RevisionListView: 'RevisionListView',
					Slider: 'Slider',
					SliderView: 'SliderView'
				}
			}
		}
	}
];

module.exports = defineConfig( [
	globalIgnores( [
		'vendor/',

		// Language files written automatically by TranslateWiki
		'**/i18n/**/*.json',
		'!**/i18n/**/en.json',
		'!**/i18n/**/qqq.json'
	] ),

	// Gruntfile.js, etc.
	{
		ignores: Object.values( rootDirs ).flat(),
		extends: [ wikimedia( 'server' ) ]
	},

	// Code which runs in MediaWiki
	{
		files: rootDirs.modules,
		extends: [ modulesConfig ]
	},

	// Tests
	{
		files: rootDirs.qunit,
		extends: [ modulesConfig, wikimedia( 'qunit' ) ],
		languageOptions: {
			sourceType: 'commonjs',
			globals: {
				sinon: 'readonly'
			}
		},
		rules: {
			'no-jquery/no-extend': 'warn'
		}
	},
	{
		files: rootDirs.selenium,
		extends: [ wikimedia( 'selenium' ) ],
		languageOptions: {
			sourceType: 'module'
		}
	}
] );
