---
name: hw-assist
description: >-
  Helps design, calculate and debug electronic hardware, with evidence. Use
  when the user asks how to design a circuit or subsystem, compare design
  approaches, choose a topology or interface, or check design assumptions
  before parts are chosen; to calculate or check component values, power,
  current, voltage, timing, filters, control parameters, losses, thermal
  behavior, tolerances, margins or worst cases; or why a circuit fails,
  oscillates, overheats or behaves unexpectedly, or for a measurement plan.
  Not for picking a specific part (use parts).
argument-hint: "design [objective | subsystem | requirements] | calc [calculation | equation to check] | debug [symptom | measurement | suspected fault]"
---

# Hardware Assist

Engineering help that is not tied to one CAD file: choose an approach, do the
numbers, or find a fault.

## Modes

Pick the mode from the arguments or the request, then read only that mode's
reference file. If the request is unclear, ask.

| Mode | Use for | Read |
|---|---|---|
| `design` | Architecture, topology, interface choice, trade-offs | `references/design.md` |
| `calc` | Component values, power, timing, thermal, tolerance, worst case; checking an equation | `references/calc.md` |
| `debug` | Fault diagnosis from symptoms and measurements; a measurement plan | `references/debug.md` |

A design question often needs a calculation: run `design` and use the `calc`
method for its numbers. A debug step that needs a number does the same.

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

- Keep given, derived, assumed and datasheet values apart, with units.
- Reasoning and calculation are estimates, not hardware verification. Name
  the check that would confirm a result (simulation, measurement, review).
- Read only the evidence the question needs: the target sheet, part or
  datasheet section.
- Stay in the scope asked. Design help does not start a review, a purchase or
  a documentation task. Write files only when the user asks.
