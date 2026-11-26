export type Choice = 'homebrew' | 'claude' | 'pro' | 'dracula' | 'solarized' | 'nord' | 'amber' | 'off'

declare module 'claude-code' {
  interface PluginState {
    'terminal-look': { current: Choice }
  }
}
