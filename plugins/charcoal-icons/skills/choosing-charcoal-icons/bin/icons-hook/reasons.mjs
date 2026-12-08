/** What the hook tells the agent: the deny for each gate and how it opens. */
import { fileURLToPath } from 'node:url'
import { targetFiles } from './tool-input.mjs'

// The script beside the hook that ranks the installed icons against a design image.
export const MATCH = `node "${fileURLToPath(new URL('../match-icon.mjs', import.meta.url))}" design.png <x,y,w,h>...`
export const MATCH_HINT = `To compare glyphs, run \`${MATCH}\` from the project root, one box per icon from design-spec.md (its instance, or the icon button around it): it ranks every installed Icons 2.0 and 1.0 glyph against the design. Choose from the top of that ranking, not from the button's purpose or the frame's name.`

export const GATE_REASON =
  'Project tooling (charcoal plugin): this write renders icons (a Charcoal icon, or one drawn by hand as an inline SVG or a symbol character), and the choosing-charcoal-icons skill has not been loaded in this session. Charcoal ships its icons as two sets whose glyphs differ: Icons 1.0 names such as `24/Add` are mostly filled, Icons 2.0 names such as `24/regular/add` are outlined, and a remembered name often draws a different picture from the design. In this project the icon names for a design are chosen with that skill, so writes that render icons stay blocked until it has been loaded, with the Skill tool where there is one or by reading its SKILL.md. This write was not applied: the file is unchanged. Once the skill is loaded, choose each icon name again with its steps (compare each glyph in the design with the candidate icons), then write the whole file again with the names that result. ' +
  MATCH_HINT

/**
 * The reason for the second gate. Icons 1.0 keys with an Icons 2.0 namesake are listed
 * beside it with the h13 wording that moved agents to the outlined key where the design
 * is outlined; every other key not yet checked is sent back to be compared with the
 * design, with no key suggested.
 *
 * @param {{ pairs: string[], others: string[] }} keys
 * @param {boolean} handDrawn
 */
export const recheckReason = (
  {
    pairs,
    others,
    standIns = [],
    ranked = [],
    disagree = [],
    rankedStandIns = [],
    symbols = [],
    unnamed = [],
    cssDrawn = [],
  },
  handDrawn = false,
) =>
  [
    'Project tooling (charcoal plugin): this write checks its icons once against the design.',
    ...(pairs.length > 0
      ? [
          'These Icons 1.0 names have an Icons 2.0 namesake with a different glyph:',
          ...pairs.map((pair) => `- ${pair}`),
          'Icons 1.0 draws these mostly filled or with thick strokes; the Icons 2.0 `regular` namesake draws the outline. Look at each of these icons in the design (design.png or the screenshot): where it is drawn as an outline, use the 2.0 key, registered with the `register-icons.ts` shown in the choosing-charcoal-icons skill; where it is filled or thick like the 1.0 glyph, keep the 1.0 key.',
        ]
      : []),
    ...(others.length > 0
      ? [
          'These keys have not been compared with the design yet:',
          ...others.map((key) => `- ${key}`),
          'Look at each of these icons in the design and compare its glyph with the SVG of its key: Icons 2.0 in `node_modules/@charcoal-ui/icon-files/v2/svg/<size>/regular/`, Icons 1.0 in `node_modules/@charcoal-ui/icon-files/svg/<size>/`. Frame and layer names in design-spec.md describe where an icon sits and what it is for, not what it looks like. Where the glyph differs, list both directories and use the key whose glyph matches the design.',
        ]
      : []),
    ...(disagree.length > 0 || rankedStandIns.length > 0
      ? [
          'match-icon ranked these keys first, for the boxes it was run on:',
          ...ranked.map(([box, key]) => `- ${box}: \`${key}\``),
          ...(rankedStandIns.length > 0
            ? [
                'This write draws by hand icons the script ranked first as Charcoal icons:',
                ...rankedStandIns.map(
                  ([token, key]) => `- \`${token}\` → ranked \`${key}\``,
                ),
                'The ranking is the comparison with the design: render these with the ranked key, not by hand. A note in design-spec.md that an icon is not in Charcoal does not hold for them.',
              ]
            : []),
          ...(disagree.some(([, top]) => top)
            ? [
                'This write uses these icons in another generation:',
                ...disagree
                  .filter(([, top]) => top)
                  .map(([key, top]) => `- \`${key}\` → ranked \`${top}\``),
              ]
            : []),
          ...(disagree.some(([, top]) => !top)
            ? [
                'These Icons 2.0 keys were not ranked first for any box:',
                ...disagree
                  .filter(([, top]) => !top)
                  .map(([key]) => `- \`${key}\``),
              ]
            : []),
          ...(disagree.length > 0
            ? [
                'Where one of these is the icon in a box above, use the key ranked first there; for an icon whose box was not run yet, run match-icon on it and use its first key.',
              ]
            : []),
        ]
      : []),
    ...(standIns.length > 0
      ? [
          'These icons are drawn by hand (an inline <svg>, CSS, or a symbol character) under the name of an Icons 2.0 icon:',
          ...standIns.map((line) => `- ${line}`),
          'Compare each with the design (the match-icon script below ranks the glyph there) and use the Charcoal key wherever it matches; keep a hand-drawn stand-in only where no Charcoal icon does.',
        ]
      : []),
    ...(unnamed.length > 0
      ? [
          'These controls show only an icon and have no accessible name (title alone is not enough):',
          ...unnamed.map((tag) => `- ${tag}`),
          'Make each one an `IconButton` or `button` with aria-label naming what it does (閉じる, 通知, いいね…), in the language of the screen.',
        ]
      : []),
    ...(symbols.length > 0
      ? [
          `This write stands symbol characters in for icons: ${symbols.map((c) => `\`${c}\``).join(' ')}. Run match-icon on the box of each such icon from design-spec.md and use the Charcoal key it ranks first, unless the design really draws that character as text.`,
        ]
      : []),
    ...(cssDrawn.length > 0
      ? [
          'This write draws icons with CSS on empty elements (bars, dots or a grid):',
          ...cssDrawn.map((tag) => `- ${tag}`),
          'Run match-icon on the box of each such icon from design-spec.md and render the Charcoal key it ranks first in place of the empty elements.',
        ]
      : []),
    ...(handDrawn
      ? [
          'This write draws icons by hand with `<svg>`. Icons 2.0 `regular` may already have the glyph: list `node_modules/@charcoal-ui/icon-files/v2/svg/24/regular` (or `16/`) and use the Charcoal key (for example `24/regular/heart`) wherever one matches the design; keep a hand-drawn icon only where none does.',
        ]
      : []),
    MATCH_HINT,
    'This write was not applied. Write the whole file again with the keys that result; nothing listed here is sent back again.',
  ].join('\n')

/**
 * A deny opens by naming what was not written: an agent denied mid-task otherwise goes
 * on to patch the file it believes it wrote, and the scaffold ships.
 *
 * @param {string} reason
 * @param {{ tool_name?: string, tool_input?: Record<string, unknown> }} input
 */
export const deny = (reason, input) => {
  const files = targetFiles(input)
  const head = `NOT WRITTEN: ${files.length > 0 ? files.map((f) => `\`${f}\``).join(', ') : 'the file'} is unchanged; this tool call did not run${input.tool_name === 'Bash' ? ' (nor anything else in the same command)' : ''}. Do not edit it as if this content were there: write it again in full once the steps below are done.`
  return JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'deny',
      permissionDecisionReason: `${head}\n${reason}`,
    },
  })
}
