// eslint-disable-next-line @typescript-eslint/no-var-requires
const { nameTransformer } = require('./src/transformer')

/** @type { import('style-dictionary').Config } */
module.exports = {
  source: ['tokens/base.json', 'tokens/pixiv-light.json'],
  hooks: {
    transforms: {
      'charcoal/kebab': {
        type: 'name',
        transform: nameTransformer,
      },
    },
  },
  platforms: {
    css: {
      transforms: ['charcoal/kebab'],
      transformGroup: 'css',
      buildPath: 'build/css/',
      files: [
        {
          destination: 'v2/light.css',
          format: 'css/variables',
          options: {
            selector: [
              ":root.ch-token-v2[data-theme='light']",
              ':root.ch-token-v2:not([data-theme])',
              ":root[data-theme='light'] .ch-token-v2",
              ':root:not([data-theme]) .ch-token-v2',
            ].join(',\n'),
            outputReferences: true,
            showFileHeader: false,
          },
        },
      ],
    },
  },
}
