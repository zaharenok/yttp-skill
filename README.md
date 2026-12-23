<div align="center">

<img src="docs/banner.svg" alt="YTTP Skill — YouTube captions for coding agents" width="880">

# yttp-skill

**[YouTube Transcript Processor (YTTP)](https://yttp.io/) gives coding agents a short playbook for working with YouTube captions.**

[Ask your agent](#ask-your-agent) · [Install](#install) · [Try it](#try-it) · [What the skill does](#what-the-skill-does) · [Compatibility](#compatibility)

**English** · [Русский](README.ru.md)

[![Skill format](https://img.shields.io/badge/format-SKILL.md-purple.svg)](SKILL.md)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

</div>

## Ask your agent

Paste this into your coding agent:

> Install the YTTP skill from https://github.com/zaharenok/yttp-skill. Use the installer for this agent if available, or copy `SKILL.md` into its personal skills directory. Connect `https://api.yttp.io/mcp` as the MCP server `yttp`.

## Install

Run both commands for your client to install the skill and connect MCP.

**Codex**

```sh
npx --yes --prefer-online github:zaharenok/yttp-skill#main codex
codex mcp add yttp --url https://api.yttp.io/mcp
```

**Claude Code**

```sh
npx --yes --prefer-online github:zaharenok/yttp-skill#main claude
claude mcp add --scope user --transport http yttp https://api.yttp.io/mcp
```

Open a new session. npm installs the skill from the current commit on `main`. If the installer finds a different `yttp/SKILL.md`, move that file aside before rerunning the command.

### Install from a local checkout

```sh
git clone https://github.com/zaharenok/yttp-skill.git
cd yttp-skill
node install.js codex   # Use claude for Claude Code
```

Then run the MCP command for your client shown above.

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

| Agent | Skill setup | MCP setup |
| --- | --- | --- |
| Codex | npm installer or copy to `~/.agents/skills/yttp/SKILL.md` | `codex mcp add` |
| Claude Code | npm installer or copy to `~/.claude/skills/yttp/SKILL.md` (or under `$CLAUDE_CONFIG_DIR`) | `claude mcp add` |
| Other agents with Agent Skills and Streamable HTTP MCP | Copy [SKILL.md](SKILL.md) to `yttp/SKILL.md` inside the agent’s documented skills directory | Register `https://api.yttp.io/mcp` in the agent’s MCP settings |
| Agents with Streamable HTTP MCP | Use MCP tools directly | Register the same endpoint in the agent’s MCP settings |

The npm installer has been tested with Codex and Claude Code. For other agents, follow the client’s documentation for skill discovery and remote MCP.
