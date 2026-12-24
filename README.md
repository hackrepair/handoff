# Handoff

[![Handoff on skills.sh](https://www.skills.sh/b/hackrepair/handoff)](https://www.skills.sh/hackrepair/handoff/handoff)

![Handoff. Pick up where the last model left off.](assets/hero.jpg)

Switch coding agents without retelling the project. Handoff keeps a short set of current requirements and a **Resume here** checkpoint in your project doc. The next agent checks the working tree, sees what was verified, and picks up the next task.

Why? You pay $20-ish per month for three coding models that get the job done: Codex, Antigravity, and Claude. Credits run out in one; just hand off the job to the next. No mess, no fuss...

## Skill

| Skill | What it does |
| --- | --- |
| [handoff](skills/handoff/SKILL.md) | Records confirmed decisions, carries local edits across sessions, and keeps each stage on the same pull request. |

## Install

Run this from the project where you want to use the skill.

```bash
npx skills add hackrepair/handoff --skill handoff
```

Choose your coding agent when prompted. Open a new session in the project and invoke the skill.

| Agent | Invoke |
| --- | --- |
| Claude Code | `/handoff` |
| Codex | `$handoff` |
| Google Antigravity | `/handoff` |

You can also copy the [`skills/handoff`](skills/handoff/) folder into your agent’s local skills directory. Keep the folder name and `SKILL.md` together.

## Try it on a small change

1. Start a session in a scratch project and say **“Use Handoff for this task.”** Have the agent write a checkpoint in `PROJECT.md` before it edits.
2. Once it has made a small change, stop the session with some work still uncommitted. Open the same worktree in another agent and say **“Use Handoff and pick up where I left off.”**
3. Check whether the new agent identifies the branch, finds the uncommitted files, and tells you the next step without asking for a recap. If the project already has a draft PR, both agents can keep using that branch.

The [completed text-counter demo](examples/text-counter.md) shows what went into the checkpoint as Codex, Antigravity, and Claude Code took turns.

## Requirements

Use a coding agent that supports Agent Skills and give it access to the project files. Handoff is a Markdown skill with no scripts, services, or API keys of its own. The installer above requires Node.js 22.20 or later.

## Feedback

Tried it across two agents? [Open an issue](https://github.com/hackrepair/handoff/issues/new) with the agents you used, the step where the handoff worked or got stuck, and a redacted checkpoint if it helps explain the result.

## License

Handoff is dedicated to the public domain under [CC0 1.0 Universal](LICENSE). You can copy, modify, and share it, including for commercial use, without attribution.

## Sponsors

**Handoff** is free because two companies keep the lights on.

<table>
  <tr>
    <td width="200" align="center" valign="middle">
      <a href="https://tvcnet.com/"><img alt="TVCNet" src=".github/sponsors/tvcnet.png" width="180"></a>
    </td>
    <td valign="middle">
      <a href="https://tvcnet.com/"><b>TVCNet</b></a>: <b>Move in. We'll carry the boxes.</b> Free website migration from one of the highest-rated WordPress and cPanel hosts in North America, since 1997.<br>
      “Human Support for Human Professionals”<br><br>
      <b>Why TVCNet?</b><br>
      cPanel hosting with LiteSpeed<br>
      WordPress experts<br>
      Free website migration and backup restoration<br>
      24/7 support<br><br>
      🤝 Handing off your hosting can be easy, too.<br><br>
      <a href="https://tvcnet.com/"><b>Visit TVCNet →</b></a>
    </td>
  </tr>
  <tr>
    <td width="200" align="center" valign="middle">
      <a href="https://hackrepair.com/"><img alt="HackRepair.com" src=".github/sponsors/hackrepair.png" width="180"></a>
    </td>
    <td valign="middle">
      <a href="https://hackrepair.com/"><b>HackRepair.com</b></a>: <b>Who you call when it gets hacked.</b> WordPress hack repair and malware removal by Jim Walker, The Hack Repair Guy.<br><br>
      <b>Why HackRepair.com?</b><br>
      Most sites fixed in 2 hours<br>
      Flat-fee pricing<br>
      WordPress and plugin upgrades included<br>
      A real person in San Diego<br><br>
      🚨 Did somebody pick up your website without asking? Call for a <b>free website security review</b>: <b>(619) 479-6637</b><br><br>
      <a href="https://hackrepair.com/"><b>Visit HackRepair.com →</b></a>
    </td>
  </tr>
</table>
