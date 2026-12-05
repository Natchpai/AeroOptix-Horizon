---
name: hw-plan
description: >-
  Writes and checks the planning records of a hardware or PCB project: the
  specification and the execution checklist. Use when the user asks to
  collect stakeholder needs, draft or update a hardware specification, turn
  beginner requirements into an engineering spec, analyze requirements and PCB
  constraints, or create, update or audit a hardware checklist, work plan,
  gate list or bring-up plan, or check that every requirement has a task.
  Routine record updates after a decision or schematic change belong to
  progress-update.
argument-hint: "spec beginner|general|translate|update | checklist create|update|audit"
---

# Hardware Plan

The specification says what the board must do. The checklist tracks the work
and evidence that close each gate. This skill creates them, changes them on
request, and audits the checklist against the spec. After that,
`progress-update` keeps both current.

## Modes

Pick the mode from the arguments or the request, then read only that mode's
reference file. If unclear, ask.

| Mode | Use for | Read |
|---|---|---|
| `spec beginner` / `spec general` / `spec translate` / `spec update` | Write or change the specification | `references/spec.md` |
| `checklist create` / `checklist update` / `checklist audit` | Write, change or audit the checklist | `references/checklist.md` |

A new project usually runs `spec`, then `checklist create` from that spec.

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

## Shared rules

- Use only confirmed information. Open values are `TBD`; claims without
  evidence are `NOT_VERIFIED`.
- The spec owns requirement IDs, decisions and open items; the checklist
  refers to them by ID and does not copy values. IDs are never reused.
- Follow "Keep records lean" in the project's `workflow.md` when it exists.
- The human declares the phase and closes gates. Never infer or change them.
- Write only the file asked for. No Git actions.
