---
name: handoff
license: CC0-1.0
description: Record confirmed project requirements and decisions as they arise, keep a short checkpoint before work and after meaningful progress, and resume an interrupted coding task or draft PR from the project files and working tree.
---

# Handoff

Use the current project's existing project document, usually `PROJECT.md`. Respect its established location, even when the document lives beside the Git checkout. Find the checkout from the current workspace or the documented working-copy path. If several checkouts fit, resolve which one the user intends before editing. Use an equivalent existing section when available. On the first needed write, add missing sections near the top of the document. Create a short `PROJECT.md` in the project directory only when no project document exists.

## Current requirements

- Record confirmed project requirements and decisions before carrying on with work that depends on them. Replace superseded requirements in place and preserve any unaffected conditions. Keep the wording testable when possible. For example, “Support PHP 8.1 through 8.3.”
- A proposal, model inference, or open question is pending. Record it as pending only if the next agent needs it. Keep standing repo instructions in the existing `AGENTS.md` when the user intends them to guide future tasks, and link to those instructions from the project document if needed. Keep one current statement of each requirement.
- Before asking the user to repeat a decision, check current requirements and applicable project instructions. Read the relevant part of the existing plan or PR if the decision is recorded there and it is available. Ask when the answer is missing or conflicting and the distinction affects the work.

## Model check before starting or transitioning parts

- When starting work on a task—and whenever finishing one distinct part of a project before beginning the next—evaluate whether the upcoming work would materially benefit from a higher-tier model currently available in your active harness (for example Codex, Antigravity, or Claude).
- Recommend only a model that actually exists in your current harness, and only when the upgrade matters materially (such as complex architecture, security fixes, crypto or migrations, or multi-module refactoring rather than routine text or CSS edits).
- If a higher-tier model would fit better, state before starting the next part: `Recommended model: <available model> — <brief task-specific reason>.` Then pause and ask the user whether they have changed models before proceeding. Keep the current model if they choose not to switch.

## Resume here

Keep a short, current checkpoint in the project document. Update it in place. Use the following fields as needed:

- **Task and status** — the current objective and whether it is in progress, blocked, or ready for review. Link to the applicable requirement, plan step, or PR.
- **Working copy** — the exact checkout or worktree path, branch, and PR when known. Record the local HEAD, which staged, unstaged, or new files matter to the next step, and which work has reached GitHub when those states differ.
- **Verified** — the most recent relevant check and observed result, including the command or evidence location. Identify pending and interrupted checks.
- **Next** — the next authorized action or unresolved decision.

Write the initial checkpoint before the first substantial implementation step. Refresh it when a decision changes the work, a meaningful chunk lands, or a relevant check completes. Keep enough detail to survive a cutoff and keep routine command output in its original location.

### Checkpoint details for the current task

Use the details that affect the next step. A WordPress plugin under ordinary development can use the basic checkpoint. Include both sets of details when the task spans a running lab and a plugin release.

- **Running app or local lab** — Record which checkout the app is actually running from, the lab or Docker Compose project and local URL, and the running app and companion versions when relevant. Tie the last result to the tested revision, environment and relevant fixture (such as a fleet size or browser viewport). Say whether the result came from a disposable fixture, a running lab or a live system. If the mounted code or running version differs from the branch, record both and check which one the next step should use.
- **WordPress plugin release** — Record the distribution channel (such as GitHub or WordPress.org/SVN), the last published version and revision for that channel, and the candidate version and revision. Record the exact candidate ZIP and SHA-256 once built. Tie package and upgrade results to that artifact, the installed baseline, and the WordPress and PHP versions tested. Note whether existing settings or data were retained when that matters. Record packaging, install or upgrade verification, publication, and post-publication checks as separate milestones. Link to the project’s release checklist when available.

When an older note gives a different checkout, version, or release state, use the current checkout, running environment, or distribution evidence appropriate to the claim. Mark stale statements as historical when updating the checkpoint. If live or published state has yet to be checked, record it as unverified.

## Pick up an interrupted task

1. Read the current requirements and checkpoint first. Open older documents only for the specific decisions or evidence needed. If the checkpoint is missing or stale, reconstruct what the available evidence supports and save a short checkpoint when project edits are in scope.
2. Open the exact checkout or worktree from the checkpoint. Use Git status, staged and unstaged diffs, relevant untracked files, and recent commits to find the saved work. Preserve those edits when continuing on the same machine. A PR or fresh cloud checkout starts from pushed files. If the next agent cannot access the local worktree, arrange an authorized transfer of the actual changes and list anything still local. In a non-Git project, inspect the recorded working copy and relevant files.
3. Treat interrupted checks and changed code without matching evidence as unverified. Rerun the checks needed for the requested next step. Continue within the current request, or report the recovered state when the user asks only for review.

## Continue the same draft PR

- Use the existing PR's head branch for successive stages of the same task. Record the local stage and verified result in the checkpoint even when the PR is behind. When authorized to publish the changes, stage the intended files by name, review the staged diff, and push to the existing branch. Keep generated caches and unrelated changes out.
- If a local Git permission is blocked, report the specific blocked action and where the work is saved. Use a narrowly approved Git operation if available. Before treating a cloud commit as a substitute for local work, fetch it and compare the changed files, including new, staged, and deleted files. Preserve differences for review.
- Keep the PR in draft until the user asks to mark it ready. Merge only after explicit approval and required checks. Confirm the resulting commit on the target branch and record it in the checkpoint when project edits are authorized.

## Sync the local base branch after an approved merge

1. When asked to sync, confirm the PR is merged and fetch its target branch (usually `main`) from the intended remote. Inspect the current worktree and the local target branch before switching. Confirm the fetched target contains the merge commit.
2. If local edits differ from the pushed work, preserve them and report the difference before switching. If the local work exactly matches a pushed descendant on the same feature branch, reuse that commit when needed. Account for all staged, unstaged, deleted, and new files. Stage only the matching project files, verify the entire index matches the fetched commit and that no unstaged tracked changes remain, then use a soft reset to that descendant to align the branch without rewriting the working files. Leave unrelated untracked files in place unless they block the switch.
3. Switch to the target branch and update it with a fast-forward-only merge from its fetched tracking branch, for example `git switch main` followed by `git merge --ff-only origin/main`. If Git refuses the switch or the branch has diverged, keep the working files and report the blocker. Verify local HEAD matches the fetched target and check the tracked diff and status. Report any remaining untracked files.

Follow the project's existing permissions. Keep project files read-only during an explicitly read-only review, and keep secrets out of checkpoints. A checkpoint does not grant authority to commit, push, merge, deploy, or expand the task.
