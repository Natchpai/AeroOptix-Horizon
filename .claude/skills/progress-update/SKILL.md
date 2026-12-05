---
name: progress-update
description: Update the spec, checklist and the design records that own a changed value, from saved CAD data, git history and decisions stated in this session. One mode; README and CHANGELOG are left to hw-docs before a pull request.
argument-hint: "[since <git-ref|YYYY-MM-DD>] [ignore <ref|lib>...]"
disable-model-invocation: true
---

# Progress Update

Bring a KiCad project's spec and checklist in line with the saved design, with
the fewest records that keep it traceable. Inputs are the saved KiCad files,
git history, and decisions the human stated in this session. Outputs are
Markdown edits only. The human keeps every design decision, the phase, and
every git action.

`<skills dir>` below is the folder that holds this skill. Sibling skills
(`sch-inspect`, `pcb-inspect`, `hw-plan checklist`) are used when installed
there; when one is missing, do that part by hand and say so in the report.

**One history.** The spec change-note table is the design history. The
checklist, README and CHANGELOG point to spec IDs and revisions; they do not
repeat the decision or open-item text.

## Evidence baseline

- Label each significant claim `VERIFIED` (named evidence: CAD data, a
  calculation or an official source), `ASSUMED` (assumption stated),
  `ESTIMATED` (method and margin stated) or `NOT_VERIFIED` (evidence missing
  or check not run).
- Schematic and PCB PDFs are not read, by any tool. Project report PDFs may
  be read.
- Datasheet values come from the user, official manufacturer web pages, or
  NotebookLM answers with cited text. Query an existing notebook without
  asking. Adding a source or creating a notebook uploads a file and needs the
  user's approval. A datasheet PDF is read directly only after the user
  approves that file, citing file, revision, page and table. With no source,
  the value is `NOT_VERIFIED`.
- KiCad design and library files are read-only. Propose changes; do not apply
  them.
- If the project has `.claude/rules/engineering.md` and `pdf.md`, follow them;
  they are the full policy.

## Rules
- Report that you read the **saved** KiCad files; the editor may hold unsaved
  changes.
- Write one line per finding: `SEVERITY | ref / net | label | statement | source`.
- **What gets a record** (the project's `workflow.md`, "Keep records lean",
  is the full rule):
  - A DEC row only for a choice the human stated in this session (quote
    them) that a later change could break: part, value or rating, topology,
    interface, layout rule. "Fine as drawn" is one clause in the task it
    closes, not a DEC.
  - An OPEN row only when the item blocks a gate. It names the checklist task
    that closes it. Drawn but undecided details that block nothing get no
    record.
  - No new record for a check that changed nothing; give it in the report.
- Copy the phase and status as they are. Report a mismatch between documents
  instead of resolving it.
- Leave out every `ignore` item (a reference, value or library) from findings
  and docs.
- Write plain English: short sentences, exact names (refs, nets, part
  numbers), no em dash.
- Never close an open item, change a task or gate status, or drop a summary
  line without the human's answer.
- **Open revision:** a spec change-note row that is not on the default branch
  yet (`git diff $(git merge-base HEAD origin/<default>) -- <spec>` shows it
  as added; with no remote, use the local default branch). The spec and
  checklist each get at most one open revision. A run that finds one adds to
  it and keeps its number; a run that finds none starts one. This gives one
  revision per pull request.

## Steps

### 0. Preflight and tier
Run the deterministic checks first, from the repo root:
```bash
python -I -X utf8 <skills dir>/progress-update/scripts/progress_preflight.py [--since <ref>]
```
It prints one JSON: paths, since point, commits, changed files, the change
`tier`, sheet counts, library checks, doc checks and `findings`. Read the
JSON, not the KiCad files, for anything it covers. The tier caps the work:

| Tier | Netlist change | Work |
|---|---|---|
| 0 | none (wire, label, text, PCB only) | Nothing. Stop unless a decision was stated. |
| 1 | fields or net names only | Edit only rows that state a changed value. |
| 2 | parts or pin groups | Trace only the parts and nets the tier lists. |
| 3 | the human states a decision (`tier3_hints` only suggest one) | All steps. |

`tier: NOT_VERIFIED` (no `kicad-cli` or `sch-inspect`): work as tier 3 and
say why. `--tier-only` prints just the tier. Options:
- `--project <file.kicad_pro or folder>` when the repo has several projects.
- `--spec <md>` and `--checklist <md>` when the names do not contain `SPEC`
  and `CHECKLIST`.
- `--id-prefixes DEC,OPEN,...`, `--open-prefix`, `--dec-prefix` and
  `--tracker-prefix` when the spec's ID prefixes are not found right.
- `--pin-text SYMBOL=<fulltext.txt>` to match a new symbol's pins against a
  datasheet text dump.

If it prints `"verification": "NOT_VERIFIED"` with an `error`, fix the option
it names or report the error and do steps 1 to 3 by hand. `--since` takes a
git ref only; for a date, use `git log -1 --before=<date> --format=%h`.

### 1. Find the project
- **KiCad project:** `git ls-files '*.kicad_pro'`; the root schematic has the
  same name. Several projects: ask which one.
- **Docs:** the spec (name contains `SPEC`, or the first heading says
  "Specification"), the checklist (name contains `CHECKLIST`) and the live
  records next to them. Skip `archive/`. A missing doc stays `MISSING`.
- **Since point:** the argument; else the last commit that touched the spec;
  else `HEAD`.

### 2. Collect
- **Sheets (tier 1 and up):** regenerate the state record with
  `python -I <skills dir>/progress-update/scripts/sch_state.py --project <root.kicad_sch> --out <spec dir>/schematic-state.md`.
  At tier 2, trace only the listed parts and nets with `sch-inspect`
  (`query_sch.py local-net <ref> --project <root.kicad_sch> --limit 0`).
- **PCB:** if `.kicad_pcb` changed, run `pcb-inspect` `summary`.
- **Library:** new symbol, footprint and 3D model names (preflight
  `library`). Items marked `human_checked` are not checked again. For the
  rest, suggest `/kicad-link-audit`.
- **Session:** each design decision the human stated, with a quote.

### 3. Findings
Copy the preflight `findings` rows; each is `[severity, check, item, detail]`
with the saved file as evidence, so label it `VERIFIED` with "preflight" as
the source. Read its `limitations` list. Drop `INFO` rows from the report
unless they touch a changed part.

Check by hand only for the changed parts and nets: power nets with no source,
LCSC or MPN fields that conflict with the Value, and labels that reach nothing
on any sheet.

**`review:*` rows** say an open item, task status or summary line may be
stale (tasks all closed, a newer DEC cites it, the field it waits for is
filled, a named reference is gone, a revision drifted, a status does not match
its evidence). Read the row behind each one and drop false hits. Then:
- Ask about at most 3, the ones that block a gate, in one AskUserQuestion
  call. Quote the stale text and the evidence; offer close, new status,
  re-point, or keep.
- List the rest in the report, one line each. Do not ask about them.

### 4. Update docs
Read each file first. Reuse its ID prefixes, tables and headings; new rows
take the next unused ID.

1. **Spec:** the open revision and date; DEC rows (What gets a record);
   component-constraint rows for decided parts; open-item rows with the task
   that closes them; the change-note row (IDs and at most two sentences); the
   verdict line if a top item changed. Link `schematic-state.md`; do not copy
   part lists.
2. **Checklist:** follow `hw-plan checklist`. The open revision; task status
   (`DONE` needs evidence and the human's confirmation); rewrite the task's
   current state and `Left:` instead of appending; a task for each new open
   item no task covers; the next-action line.
3. **Live records:** edit only a record that owns a changed value (power
   budget for rails, pin allocation for MCU pins). Never edit an existing
   file in `archive/`.
4. **Archive (only when asked):** when preflight lists `archive_candidates`
   and the human approves, move the closed open-item rows and the task
   tables of closed gates, unchanged, to one new file in `archive/` (for
   example `<SPEC>_CLOSED_<date>.md`), and leave a one-line link where they
   were. Note the move in the change-note row. Treat `long_dec`, `long_open`,
   `large_spec` and `long_changelog` (the CHANGELOG, which `hw-docs` owns) the
   same way: propose the trim, do not apply it unasked.

Apply review answers in the same order: a closed open item starts with
`Closed <date>: <the human's words>` and its owner cell becomes `Closed`; a
re-pointed item gets the new task; a status change gets its evidence in the
last cell.

README and CHANGELOG are not edited here. Before a pull request, `hw-docs`
adds one CHANGELOG line for the open revision and syncs the README.

### 5. Check
Run preflight again with `--findings-only --no-tier` and the same `--since`.
No `em_dash`, `undefined_id`, `no_tracker_row`, `open_without_task`,
`broken_link`, `bad_status`, `rev_order` or `duplicate_id` row may be new.
Then `git diff --stat`. If preflight failed, check by hand that no em dash
was added (`git diff -U0 | grep -cP '^\+.*\x{2014}'` is 0) and every new open
item names an active task.

### 6. Report
At most 15 lines:
- Target, since point, tier, saved-file note.
- MAJOR and CRITICAL findings in full; a count of MINOR.
- IDs added or changed, and the open revision number.
- `review:*` rows not asked about, one line each.
- Doc changes, one line per file; docs `MISSING`.
- A proposed commit message, for example
  `docs(design): record <topic> (spec <rev>)`.

Stop there. Staging, committing and pushing wait for the human.
