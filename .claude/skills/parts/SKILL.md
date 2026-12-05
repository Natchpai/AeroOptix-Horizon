---
name: parts
description: >-
  Chooses, checks and sources electronic parts for a KiCad design, read-only
  and with evidence. Use when the user asks to choose an IC or component, find
  alternatives or a replacement for an obsolete part, decide which candidate
  fits best, build a spec or price and stock comparison table, verify a part
  number (MPN), datasheet, ratings, pinout, symbol, footprint, package,
  pad-to-pin mapping or BOM entry, or find in-stock parts, price breaks, MOQ,
  lead time or JLCPCB assembly-ready parts at DigiKey, Mouser, LCSC or the
  JLCPCB Parts Library. Not for project-wide library link checks. Does not
  order anything.
argument-hint: "select [requirements | MPN] | check <ref | MPN> | check compare <MPN1> <MPN2> | stock [MPN | function] [supplier] [qty] | table spec|stock [add] <MPN> ..."
---

# Parts

One skill for the three part tasks: pick a part by engineering fit, check a
chosen part, and find where to buy it. Fit comes first. Stock never overrides
an engineering constraint, and being in stock does not make a part fit.

## Modes

Pick the mode from the arguments or the request, then read only that mode's
reference file. If the request is unclear, ask.

| Mode | Use for | Read |
|---|---|---|
| `select` (default) | Shortlist parts by fit; find alternatives or a replacement | `references/select.md` |
| `check` | Verify one part or compare two: MPN, ratings, symbol pins, footprint, BOM entry, substitution | `references/check.md` |
| `stock` | In-stock parts, price, MOQ, lead time, JLCPCB assembly | `references/stock.md` |
| `table spec` | Spec comparison table for given part numbers | "Table mode" in `references/select.md` |
| `table stock` | Price and stock table for given part numbers | "Table mode" in `references/stock.md` |

A request that spans modes ("find two ADCs, then check stock") runs them in
order: `select`, then `stock` for the survivors, then `check` for the chosen
part. A spec table and a stock table for the same parts use the same column
order.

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

- Use the exact orderable manufacturer MPN with suffix. Keep it apart from the
  supplier SKU (DigiKey or Mouser number, LCSC code, JLCPCB part number).
- Design to recommended operating conditions. Absolute maximum ratings are
  limits, not targets.
- Dispositions: `RECOMMENDED`, `ALTERNATIVE`, `REJECTED` or `NOT_VERIFIED`.
  Check results: `PASS`, `FAIL`, `WARNING` or `NOT_VERIFIED`; `PASS` needs
  evidence for that check. An unverified part is never "approved".
- Write a file only when the user asks. Ordering, reserving, uploading a BOM
  or changing a KiCad project needs explicit authorization.
