<div align="center">

<img src="docs/banner.svg" alt="YTTP Skill — YouTube captions for coding agents" width="880">

# yttp-skill

**Give Codex and Claude Code a short playbook for working with YouTube captions via [YTTP](https://yttp.io/).**

[Install](#install) · [Try it](#try-it) · [What the skill does](#what-the-skill-does) · [Compatibility](#compatibility)

**English** · [Русский](README.ru.md)

[![Skill format](https://img.shields.io/badge/format-SKILL.md-purple.svg)](SKILL.md)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

</div>

## Install

Paste the [setup prompt](https://yttp.io/#connect) into your coding agent, or run the two commands for your client.

**Codex**

```sh
npx --yes --prefer-online https://yttp.io/yttp-skill.tgz codex
codex mcp add yttp --url https://api.yttp.io/mcp
```

**Claude Code**

```sh
npx --yes --prefer-online https://yttp.io/yttp-skill.tgz claude
claude mcp add --scope user --transport http yttp https://api.yttp.io/mcp
```

Open a new session. The npm URL serves the package from the latest YTTP site deployment. If the installer finds a different `yttp/SKILL.md`, move that file aside before rerunning the command.

## Try it

> Use YTTP to fetch the timestamped transcript for this YouTube URL: [paste your link].

Five successful transcript requests per month are available without an API key. [Get a free key](https://yttp.io/signup) to use the other tools or continue after the trial.

## What the skill does

| Task | MCP tool |
| --- | --- |
| Timestamped captions, structured cues, SRT or VTT | `transcript` |
| Readable paragraphs | `transcript-clean` |
| Chapters and timestamp ranges | `map`, `slice` |
| Key points or combined outputs | `summary`, `pack` |

The [skill](SKILL.md) helps the agent select a tool, reuse results, and verify quotes against timestamped captions. The [installer](install.js) copies the skill into your personal agent directory.

## Compatibility

| Client | Personal skill path |
| --- | --- |
| Codex | `~/.agents/skills/yttp/SKILL.md` |
| Claude Code | `~/.claude/skills/yttp/SKILL.md` or `$CLAUDE_CONFIG_DIR/skills/yttp/SKILL.md` |

You can also copy [SKILL.md](SKILL.md) manually into the corresponding path and connect the Streamable HTTP MCP endpoint at `https://api.yttp.io/mcp`.
