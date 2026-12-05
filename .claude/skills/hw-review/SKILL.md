---
name: hw-review
description: >-
  Reviews a KiCad schematic or PCB layout for engineering risks, read-only and
  evidence-based. Use when the user asks for a schematic review, a circuit
  design check, a power or signal-path review, missing protection, component
  suitability or design assumptions before layout, or asks to assess layout
  risks, placement, routing, power, thermal, signal-integrity or
  manufacturability concerns in a PCB design. Not for looking up schematic or
  layout data only (use sch-inspect or pcb-inspect).
argument-hint: "sch [sheet | subsystem | reference | concern] | pcb [board area | net | reference | concern]"
---

# Hardware Review

Review a schematic block or a board area as an engineering assessment, not an
approval. Inspect skills collect evidence; this skill judges what it means.

## Modes

Pick the mode from the arguments or the target, then read only that mode's
reference file. A sheet, net or circuit concern is `sch`; placement, routing,
copper or a board area is `pcb`. If both apply, run `sch` first, then `pcb`.

| Mode | Use for | Read |
|---|---|---|
| `sch` | Schematic block, sheet, reference or circuit concern | `references/sch.md` |
| `pcb` | Board area, placement, routing, power, thermal, manufacturability | `references/pcb.md` |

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

- Review the saved files. A `~<project>.kicad_pro.lck` file means KiCad has
  the project open and may hold unsaved changes; say so.
- Query only the requested scope, with `sch-inspect` or `pcb-inspect` when
  installed.
- Find the requirements record with a file search (for example `*SPEC*.md`
  under the project's documents folder) and cite its IDs in findings. If
  there is none, say so and treat the operating range as `ASSUMED`.
- **Accepted risks.** When a decision row (`DEC-xxx`) accepts a specific
  risk, such as a dim LED or a margin, do not raise that risk again. List it
  as `INFO` with the DEC ID only when the user asks for every finding. A DEC
  never covers a wrong connection, polarity, pin or label; still report
  those. If the design changed the circuit the DEC accepted, review it again
  and say the DEC may be stale.
- Severity rates one finding, not the design: `CRITICAL`, `MAJOR`, `MINOR`,
  `INFO`. Each finding also has a status (Confirmed defect, Potential risk,
  or undecided / `NOT_VERIFIED`) and an evidence label.
- ERC, DRC, simulation, visual checks and measurement are separate evidence.
  A missing check is not a pass, and a pass does not prove correctness.
- With no supported issue, say "No issue found within the inspected scope",
  never "verified" or "ready for fabrication".
