// eslint-disable-next-line @typescript-eslint/no-var-requires
const lightConfig = require('./pixiv-light.config.js')

const mode = process.env.TEXT_DENSITY_MODE
if (!['default', 'compact', 'cozy'].includes(mode)) {
  throw new Error('TEXT_DENSITY_MODE must be default, compact, or cozy')
}

const densityClass = `.ch-text-dn-${mode}`

/** @type {import('style-dictionary').Config} */
module.exports = {
  ...lightConfig,
  include: ['tokens/base.json'],
  source: [`tokens/text-density/${mode}.json`],
  platforms: {
    css: {
      ...lightConfig.platforms.css,
      buildPath: 'build/text-density/',
      files: [
        {
          destination: `${mode}.css`,
          format: 'css/variables',
          filter: (token) => token.isSource,
          options: {
            selector: [
              `:root.ch-token-v2${densityClass}`,
              `:root.ch-token-v2 ${densityClass}`,
              `:root .ch-token-v2${densityClass}`,
              `:root .ch-token-v2 ${densityClass}`,
            ].join(',\n'),
            outputReferences: true,
            showFileHeader: false,
          },
        },
      ],
    },
  },
}
