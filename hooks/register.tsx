import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import type { Choice } from '../types'

import { makeColors } from './make-colors.js'

// Three terminal looks, each made for dark mode only.
type PaletteName = 'green' | 'amber' | 'pro'

type Palette = {
  label: string
  surfaces: [string, string, string, string]
  text: [string, string, string]
  roles: { accent: string; danger: string; success: string; warning: string; pro: string }
  // Scanline and glow color for the scene; null draws a plain ground.
  glow: string | null
}

const PALETTES: Record<PaletteName, Palette> = {
  green: {
    label: 'Terminal: green CRT',
    surfaces: ['#030805', '#06100a', '#09150d', '#0c1a10'],
    text: ['#8affa6', '#5fd97f', '#46b263'],
    roles: { accent: '#33ff66', danger: '#ff5f56', success: '#8affa6', warning: '#ffcc33', pro: '#5fd7ff' },
    glow: '#33ff66',
  },
  amber: {
    label: 'Terminal: amber VT',
    surfaces: ['#0a0600', '#110b02', '#160f04', '#1b1306'],
    text: ['#ffb84d', '#e09a2a', '#b98232'],
    roles: { accent: '#ffb000', danger: '#ff5a3c', success: '#c8d64a', warning: '#ffd36b', pro: '#e08cff' },
    glow: '#ffb000',
  },
  pro: {
    label: 'Terminal: Pro',
    surfaces: ['#0a0a0a', '#111111', '#171717', '#1d1d1d'],
    text: ['#f2f2f2', '#c7c7c7', '#9c9c9c'],
    roles: { accent: '#4aa8ff', danger: '#ff5f57', success: '#28c840', warning: '#febc2e', pro: '#c678dd' },
    glow: null,
  },
}

const NAMES = Object.keys(PALETTES) as PaletteName[]

function isPaletteName(value: unknown): value is PaletteName {
  return typeof value === 'string' && (NAMES as string[]).includes(value)
}

function buildLook(name: PaletteName): { look: ThemeSetArgs; problems: string[] } {
  const p = PALETTES[name]
  const { theme, problems } = makeColors({
    label: p.label,
    only: 'dark',
    roles: p.roles,
    codeTheme: { dark: 'monokai' },
    dark: {
      gray: {
        anchors: {
          'surface-0': p.surfaces[0],
          'surface-1': p.surfaces[1],
          'surface-2': p.surfaces[2],
          'surface-3': p.surfaces[3],
          'text-primary': p.text[0],
          'text-secondary': p.text[1],
          'text-muted': p.text[2],
        },
      },
    },
  })

  const look: ThemeSetArgs =
    p.glow === null
      ? { colors: theme, overrideColorScheme: 'dark', backdrop: { color: 'surface-0' } }
      : {
          colors: theme,
          overrideColorScheme: 'dark',
          backdrop: { scene: `crt-${name}`, glass: { blur: 0, tint: p.surfaces[0], opacity: 0.55 } },
        }

  return { look, problems }
}

// A CRT screen: dark ground, fine scanlines, a soft glow at the center,
// a dark vignette at the edges and one slow bright band rolling down.
function crtScene(p: Palette): string {
  const bg = p.surfaces[0]
  const glow = p.glow ?? '#ffffff'

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.band { transform: translateY(-300px); animation: roll 14s linear infinite; }
@keyframes roll { from { transform: translateY(-300px); } to { transform: translateY(1300px); } }
.flicker { animation: flick 6s ease-in-out infinite; }
@keyframes flick { 0%, 100% { opacity: 0.10; } 50% { opacity: 0.14; } }
</style>
<defs>
<radialGradient id="glow" cx="50%" cy="50%" r="70%">
<stop offset="0%" stop-color="${glow}" stop-opacity="0.10"/>
<stop offset="100%" stop-color="${glow}" stop-opacity="0"/>
</radialGradient>
<radialGradient id="vignette" cx="50%" cy="50%" r="75%">
<stop offset="60%" stop-color="#000000" stop-opacity="0"/>
<stop offset="100%" stop-color="#000000" stop-opacity="0.75"/>
</radialGradient>
<linearGradient id="band" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" stop-color="${glow}" stop-opacity="0"/>
<stop offset="50%" stop-color="${glow}" stop-opacity="0.06"/>
<stop offset="100%" stop-color="${glow}" stop-opacity="0"/>
</linearGradient>
<pattern id="lines" width="4" height="4" patternUnits="userSpaceOnUse">
<rect width="4" height="2" fill="#000000" fill-opacity="0.35"/>
</pattern>
</defs>
<rect width="1600" height="1000" fill="${bg}"/>
<rect class="flicker" width="1600" height="1000" fill="url(#glow)" opacity="0.12"/>
<rect class="band" y="0" width="1600" height="260" fill="url(#band)"/>
<rect width="1600" height="1000" fill="url(#lines)"/>
<rect width="1600" height="1000" fill="url(#vignette)"/>
</svg>`
}

const SCENES: Record<string, string> = Object.fromEntries(
  NAMES.filter(n => PALETTES[n].glow !== null).map(n => [`crt-${n}`, crtScene(PALETTES[n])]),
)

const STORE_KEY = 'palette'
const PANE = 'terminal-look'
const TITLE = 'Theme'

// What is painted now, so the picker redraws when it changes.
const current = atom({ plugin: 'terminal-look', key: 'current' } as const, 'green' as Choice)

const CHOICES: { name: Choice; label: string; note: string }[] = [
  { name: 'green', label: 'Green CRT', note: 'black, green phosphor, scanlines' },
  { name: 'amber', label: 'Amber VT', note: 'black, amber phosphor, scanlines' },
  { name: 'pro', label: 'Pro', note: 'plain black and white' },
  { name: 'off', label: 'Off', note: "the app's own look" },
]

function isChoice(value: unknown): value is Choice {
  return value === 'off' || isPaletteName(value)
}

async function paint($: EngineInterface, name: PaletteName) {
  const { look, problems } = buildLook(name)
  const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

  if (unpainted !== undefined) {
    $.ui.toast(`terminal-look: ${unpainted}`)
  }
  const set = await $.theme.set(look)

  if (!set.isDrawn) {
    $.ui.status(set.reason)
  }
}

// Paints a choice, remembers it across sessions and redraws the picker.
async function choose($: EngineInterface, name: Choice) {
  if (name === 'off') {
    await $.theme.clear()
  } else {
    await paint($, name)
  }
  await $.store.set(STORE_KEY, name)
  await update($, current, () => name)
}

async function togglePicker($: EngineInterface) {
  const isOpen = (await $.ui.panes()).some(pane => pane.id === PANE)

  if (isOpen) {
    await $.ui.close({ id: PANE })

    return 'Theme picker closed.'
  }
  await $.ui.open({ id: PANE, title: TITLE })

  return 'Theme picker opened.'
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'terminal-look',
      description: 'Pick a terminal look for the desktop app (args: green, amber, pro, off; none opens the picker)',
    })
    const stored = await $.store.get(STORE_KEY)
    const name: Choice = isChoice(stored) ? stored : 'green'

    if (name !== 'off') {
      await paint($, name)
    }
    await update($, current, () => name)

    return next(e)
  })

  on('command.run', { command: 'terminal-look' }, async ($, e) => {
    const arg = e.args.trim().toLowerCase()

    if (arg === '') {
      return { text: await togglePicker($) }
    }
    if (!isChoice(arg)) {
      return { text: `Usage: /terminal-look [green | amber | pro | off] (now: ${await read($, current)})` }
    }
    await choose($, arg)

    return { text: arg === 'off' ? 'Terminal look off.' : `Terminal look: ${PALETTES[arg].label}` }
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text, Button } = $.ui.resolve(e)
    const now = await read($, current)

    return (
      <Box flexDirection="column" gap={1}>
        {CHOICES.map(choice => (
          <Box key={`row-${choice.name}`} flexDirection="row" gap={2}>
            {choice.name === now ? (
              <Button key={`pick-${choice.name}`} label={`● ${choice.label}`} onPress={() => choose($, choice.name)} />
            ) : (
              <Button key={`pick-${choice.name}`} plain label={`○ ${choice.label}`} onPress={() => choose($, choice.name)} />
            )}
            <Text dimColor>{choice.note}</Text>
          </Box>
        ))}
        <Text dimColor>Desktop and mobile apps only. /terminal-look closes this.</Text>
      </Box>
    )
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const scene = SCENES[e.props.scene]

    if (scene === undefined) {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={scene} alt="A dark CRT screen with fine scanlines and a slow rolling band" />
  })
}
