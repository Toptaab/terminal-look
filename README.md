# terminal-look

A Claude Code mod that makes the Claude desktop and mobile apps look like a terminal. It paints the whole app in a real terminal color scheme, and the amber look draws a CRT screen behind the conversation with fine scanlines and one slow band rolling down.

## Looks

Each look is a whole terminal color scheme: page, text, accent, errors, successes, warnings, git colors and code highlighting.

- `homebrew` (default): Terminal.app's Homebrew profile, black with green text, plus Claude Code's own colors (orange accent, red errors, green successes, gray dim text)
- `claude`: Claude Code's CLI dark theme, black with white text and the orange accent
- `pro`: Terminal.app's Pro profile, black with light gray text
- `dracula`: purple-gray with pink and purple accents
- `solarized`: Solarized Dark, deep teal with cream text
- `nord`: arctic blue-gray with frost accents
- `amber`: a retro amber CRT with scanlines

Type `/terminal-look` alone to open a picker pane with every look, or name one:

```
/terminal-look
/terminal-look homebrew
/terminal-look dracula
/terminal-look off
```

The choice is remembered across sessions. With token-garden installed, the `◐ Theme` button in its band opens the same picker.

## Limits

A look changes colors and the backdrop only. The app's own font, layout and permission prompts stay as they are. The terminal and editor integrations draw no look.

## Install

At the prompt of a terminal session:

```
/plugin install terminal-look --marketplace Toptaab/terminal-look
```

From a shell:

```
claude plugin install terminal-look --marketplace Toptaab/terminal-look
```

Or from the toptaab-mods marketplace with every other mod:

```
claude plugin marketplace add Toptaab/toptaab-mods
claude plugin install terminal-look@toptaab-mods
```

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `Toptaab/terminal-look`, then Add plugin.
