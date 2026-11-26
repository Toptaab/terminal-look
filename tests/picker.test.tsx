import { expect, test } from 'claude-code/testing'

const PANE = {
  plugin: 'terminal-look',
  component: 'Pane',
  requestId: 'terminal-look',
  props: {
    title: 'Theme',
    isFocused: false,
    bodyColumns: 60,
    placement: 'dock',
    scroll: { offset: 0, bodyRows: 20 },
    view: {},
  },
} as const

test('a stored "green" from 0.1 paints as homebrew, and the picker marks it', async ($, on) => {
  const looks: unknown[] = []
  on('command.register', () => ({ value: { command: 'terminal-look' } }))
  on('store.get', () => ({ value: 'green' }))
  on('theme.set', (_, e) => {
    looks.push(e)
    return { value: { isDrawn: true } }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(looks.length).toBe(1)

  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await ui.find({ type: 'Button', key: 'pick-homebrew' })).toBeTruthy()
  expect((await ui.find({ type: 'Button', key: 'pick-homebrew' }))?.props.label).toBe('● Homebrew')
  expect((await ui.find({ type: 'Button', key: 'pick-dracula' }))?.props.label).toBe('○ Dracula')
  await ui.unmount()
})

test('pressing a look paints it and moves the mark', async ($, on) => {
  const stored: unknown[] = []
  on('command.register', () => ({ value: { command: 'terminal-look' } }))
  on('store.get', () => ({ value: undefined }))
  on('store.set', (_, e) => {
    stored.push(e.value)
    return { value: undefined }
  })
  on('theme.set', () => ({ value: { isDrawn: true } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await ui.press({ key: 'pick-nord' })
  expect(stored).toContain('nord')
  expect((await ui.find({ type: 'Button', key: 'pick-nord' }))?.props.label).toBe('● Nord')
  await ui.unmount()
})
