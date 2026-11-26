# terminal-look

A Claude Code mod that makes the Claude desktop and mobile apps look like a terminal. It paints the whole app in a dark terminal palette and draws a CRT screen behind the conversation: fine scanlines, a soft center glow, dark edges and one slow band rolling down.

## Looks

- `green`: green phosphor CRT (default)
- `amber`: amber VT-style screen
- `pro`: plain black and white, like macOS Terminal's Pro profile, with no scanlines

Switch with the slash command:

```
/terminal-look green
/terminal-look amber
/terminal-look pro
/terminal-look off
```

The choice is remembered across sessions.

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
