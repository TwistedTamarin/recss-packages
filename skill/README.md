# Install the recss skill

This folder is a portable Agent Skill. Keep the `recss` directory name and copy the whole directory so `SKILL.md` and `references/` stay together.

## Install from npm

After `@recss/skill` is published, run one of these commands from the project where the skill should be available:

```sh
npx --yes --package @recss/skill recss-skill install --agent codex --scope project
npx --yes --package @recss/skill recss-skill install --agent claude --scope project
```

Use `--agent both` to install for Codex and Claude Code at once. Use `--scope user` to install under your home directory instead of the current project. Existing skill files are preserved by default; pass `--force` to replace them.

## Codex

For one repository, place the folder at `.agents/skills/recss/` in that repository. For your user account, place it at `~/.agents/skills/recss/`.

## Claude Code

For one repository, place it at `.claude/skills/recss/` in that repository. For your user account, place it at `~/.claude/skills/recss/`.

## Other Agent Skill clients

Install the directory wherever the client discovers Agent Skills. Keep `SKILL.md` at the root and retain every file in `references/`. If the client accepts uploaded skill archives, zip the complete `recss` directory and import that archive.

The skill contains its recss guide locally and does not need to fetch project documentation to use its references.

## About recss

recss is Rust-enabled CSS, created by [TwistedTamarin](https://twistedtamarin.com). Visit the [recss project site](https://recss.twistedtamarin.com) for the framework itself.
