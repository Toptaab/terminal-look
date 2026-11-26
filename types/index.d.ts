export type Choice = 'green' | 'amber' | 'pro' | 'off'

declare module 'claude-code' {
  interface PluginState {
    'terminal-look': { current: Choice }
  }
}
