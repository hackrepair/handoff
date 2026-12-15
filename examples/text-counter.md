# A completed handoff across three coding agents

The demo started with a small Python script that counts lines and words. The agents worked on one feature branch and one draft PR. Each agent got its next task from the project doc.

| Agent | What it picked up | What it left for the next agent |
| --- | --- | --- |
| Codex | A new project doc and a three-stage plan | A working file-based counter, smoke-test results, and the draft PR |
| Antigravity | The same checkout and the Stage 1 checkpoint | JSON output, six passing tests, and the names of the uncommitted files |
| Claude Code | The local Stage 2 changes | UTF-8 stdin support, nine passing tests, and a checkpoint ready for review |

## The checkpoint Claude received

This is the information the next agent needed, with local paths and commit IDs omitted for reuse.

```markdown
## Resume here

- Status — Stage 2 is complete. The counter accepts a UTF-8 file and supports plain-text and JSON output.
- Working copy — Use the same local checkout on `demo/text-counter` and the existing draft PR. `word_count.py`, `test_word_count.py`, and `PROJECT.md` contain uncommitted changes.
- Verified — `python3 -m unittest -v test_word_count.py` passed 6 tests. The sample returned two lines and six words in both formats.
- Next — Accept `-` as the input path for UTF-8 stdin. Check plain-text and JSON output, run the suite, update this checkpoint, and leave the PR for review.
```

## After the merge

Stages 2 and 3 were pushed from a cloud checkout. The local folder still held uncommitted copies. Before syncing, the reviewer compared the local files with the pushed commit and reran all nine tests from a clean copy. The local branch then reused the existing commit, and local `main` was advanced to the verified GitHub merge commit.

That last check matters when a project changes machines or agents. The checkpoint tells you where to look, and Git and the test output tell you what actually made it through.
