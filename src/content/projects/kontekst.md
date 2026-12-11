---
description: The agent harness I use every day.
detail: Go · Agent
icon: terminal
order: 1
---

Kontekst is my own agent harness. I use it every day, with my Codex subscription or local models.

I built it because the other harnesses never felt right to me. They put files all over the place, have a lot of stuff I don’t need, and the prompts, compaction and skills are spread out so much that changing anything is a pain. I wanted something smaller. Config goes in `~/.config` like a normal program, agents are defined in `agent.yaml`, and I can just hand it work and let it run in the background.

It’s built as a library, so the daemon, the TUI and the GUI all use the same base.

It’s private for now, but I might open it up when it’s where I want it.
