// Every look, as data. Each is made for dark mode only.

export type Palette = {
  label: string
  note: string
  // surface-0 (page, darkest) to surface-3 (menus)
  surfaces: [string, string, string, string]
  // text-primary, text-secondary, text-muted
  text: [string, string, string]
  roles: { accent: string; danger: string; success: string; warning: string; pro: string }
  git: { added: string; removed: string; modified: string }
  codeTheme: string
  // Scanline and glow color for a CRT scene; null draws a plain ground.
  glow: string | null
}

// Claude Code's own dark theme in the terminal: the colors it draws its
// accent, errors, successes, warnings and dim text with.
const CLAUDE_ROLES = {
  accent: '#d77757',
  danger: '#ff6b80',
  success: '#4eba65',
  warning: '#ffc107',
  pro: '#af87ff',
}
const CLAUDE_GIT = { added: '#4eba65', removed: '#ff6b80', modified: '#ffc107' }

export const PALETTES = {
  // Terminal.app's Homebrew profile as this machine has it, with Claude Code's colors on top.
  homebrew: {
    label: 'Homebrew',
    note: 'your Terminal.app: black, green text, Claude colors',
    surfaces: ['#000000', '#0a0a0a', '#111111', '#171717'],
    text: ['#28fe14', '#a8a8a8', '#8c8c8c'],
    roles: CLAUDE_ROLES,
    git: CLAUDE_GIT,
    codeTheme: 'github-dark',
    glow: null,
  },
  claude: {
    label: 'Claude Code',
    note: 'the CLI dark theme: black, white text, orange accent',
    surfaces: ['#000000', '#0b0b0b', '#121212', '#181818'],
    text: ['#ffffff', '#b3b3b3', '#999999'],
    roles: CLAUDE_ROLES,
    git: CLAUDE_GIT,
    codeTheme: 'github-dark',
    glow: null,
  },
  pro: {
    label: 'Pro',
    note: 'Terminal.app Pro: black, light gray text',
    surfaces: ['#000000', '#0c0c0c', '#141414', '#1a1a1a'],
    text: ['#f2f2f2', '#c7c7c7', '#9c9c9c'],
    roles: { accent: '#5c9dff', danger: '#ff5f57', success: '#28c840', warning: '#febc2e', pro: '#c678dd' },
    git: { added: '#28c840', removed: '#ff5f57', modified: '#febc2e' },
    codeTheme: 'github-dark',
    glow: null,
  },
  dracula: {
    label: 'Dracula',
    note: 'purple-gray, pink and purple accents',
    surfaces: ['#21222c', '#282a36', '#2d303e', '#313445'],
    text: ['#f8f8f2', '#d6d6cf', '#a4abcf'],
    roles: { accent: '#bd93f9', danger: '#ff5555', success: '#50fa7b', warning: '#ffb86c', pro: '#ff79c6' },
    git: { added: '#50fa7b', removed: '#ff5555', modified: '#ffb86c' },
    codeTheme: 'dracula',
    glow: null,
  },
  solarized: {
    label: 'Solarized Dark',
    note: 'deep teal, cream text, muted accents',
    surfaces: ['#002b36', '#073642', '#0a3c49', '#0d414f'],
    text: ['#eee8d5', '#b5bfbf', '#a3b0b0'],
    roles: { accent: '#268bd2', danger: '#ef4a46', success: '#9cb000', warning: '#c99a00', pro: '#7c81d8' },
    git: { added: '#a6bc00', removed: '#ff6a66', modified: '#d6a800' },
    codeTheme: 'solarized-dark',
    glow: null,
  },
  nord: {
    label: 'Nord',
    note: 'arctic blue-gray, frost accents',
    surfaces: ['#242933', '#2e3440', '#323946', '#363e4c'],
    text: ['#eceff4', '#d8dee9', '#aab2c2'],
    roles: { accent: '#8fc8d8', danger: '#d97a83', success: '#b5d39b', warning: '#ebcb8b', pro: '#c49ebd' },
    git: { added: '#b5d39b', removed: '#e8838c', modified: '#ebcb8b' },
    codeTheme: 'nord',
    glow: null,
  },
  amber: {
    label: 'Amber CRT',
    note: 'retro amber screen with scanlines',
    surfaces: ['#0a0600', '#110b02', '#160f04', '#1b1306'],
    text: ['#ffb84d', '#e09a2a', '#b98232'],
    roles: { accent: '#ffb000', danger: '#ff5a3c', success: '#c8d64a', warning: '#ffd36b', pro: '#e08cff' },
    git: { added: '#c8d64a', removed: '#ff5a3c', modified: '#ffd36b' },
    codeTheme: 'monokai',
    glow: '#ffb000',
  },
} satisfies Record<string, Palette>

export type PaletteName = keyof typeof PALETTES

export const NAMES = Object.keys(PALETTES) as PaletteName[]

// Names an earlier version stored, and what they are now.
export const RENAMED: Record<string, PaletteName> = { green: 'homebrew' }
