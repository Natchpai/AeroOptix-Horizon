# Workflow

How a KiCad hardware project moves through its phases and keeps its design
records. It fits a sub-complex board: one spec, one checklist, a few design
records, a README and a CHANGELOG. A project may turn a part off in its own
`CLAUDE.md` (for example "no team-messages file").

This rule does not authorize design changes, engineering release-document
generation, verification or release actions. Human engineers decide and
declare every phase transition. Design authority and evidence labels are in
`engineering.md`; Git actions in `git-workflow.md`.

## Phases

### DRAFT
Schematic capture is in progress. PCB work is not yet part of the active
project scope.

### PRELIMINARY
The schematic is nearly complete and PCB work has started. The human may
generate schematic and PCB documents for review, but ERC and DRC are not
required phase gates.

### CHECK
The schematic and PCB are mostly finalized. The human generates the required
documents and performs ERC and DRC for the selected saved baseline. Results,
open violations, and accepted exceptions remain subject to human review.

### RELEASE
An approved CHECK baseline is published as a release. It must use the same
checked source baseline unless the human explicitly reopens CHECK. Creating a
tag or GitHub release remains a separate, explicitly approved Git action.

## Evidence and authority
- A phase is never inferred from file counts, document presence, ERC/DRC
  output, or Git status. The human engineer declares the phase.
- ERC and DRC are verification evidence, not proof that a design is correct,
  safe, manufacturable, or approved. Evidence labels and design authority
  rules are in `engineering.md`.
- A change to the checked source, design rules, libraries, or required release
  inputs reopens CHECK until the human establishes a new checked baseline.
- Phases do not prescribe branch names, release assets or manufacturing
  deliverables. The usual branch and PR steps are in Doc cycle.

## Documentation boundary
- Engineering release-document generation and visual/content review are
  human-only actions.
- Claude may create or update project-level Markdown documentation only when
  explicitly requested. Markdown documentation does not declare or advance a
  project phase unless a human explicitly states that phase.
- PDFs (reading, report generation, datasheets) follow `pdf.md`.
- When explicitly asked, Claude may check only the expected document file
  names and paths, and must report that result as `EXISTS`, `MISSING`, or
  `NOT_VERIFIED`; file presence does not verify document content.
- Detailed verification procedures belong in dedicated Skills, not this rule.

## Records and IDs
- The **specification** owns requirement IDs (`PWR-`, `IF-`, `SEN-`, ...),
  decisions (`DEC-xxx`) and open items (`OPEN-xxx`). Read it before proposing
  a design change. New rows take the next unused ID; an ID is never reused.
- Its change-note table is the design history: one row per revision, at most
  one open revision per pull request (see `progress-update`).
- The **checklist** holds gates (P0 to Pn) and tasks (`Pn-xxx`). Each open
  item in the spec names the active task that closes it. A task cell holds
  the statement, the current state and `Left:`; history goes to the spec
  change-note.
- Other live records (power budget, pin allocation) own their
  values and cite spec IDs, nets and pins. Reference designators live in the
  spec and the generated `schematic-state.md`, so a part swap or
  re-annotation does not make other records stale. The README and CHANGELOG point to spec IDs and
  revisions; they do not copy decision or open-item text.

## Keep records lean
Every record costs a review later. Write the smallest record that keeps the
design traceable.
- **Decision (`DEC`).** Only for a choice a later change could break: a
  part, a value or rating, a topology, an interface or a layout rule. Quote
  the human. "Fine as drawn" or "accepted" on a detail is not a DEC: write it
  as one clause in the task it closes, or leave it to the commit message.
  The row holds the choice, the quote, the date and the IDs it touches.
  Evidence and calculations go to the record that owns the value (power
  budget, pin allocation, spec calculation section). A later change is a new
  DEC that amends it, not text added to the old row.
- **Open item (`OPEN`).** Only when it blocks a gate (fab order, release,
  bring-up). A drawn but undecided detail that blocks nothing gets no record;
  the schematic is its record. A question for the team goes to the
  team-messages file, not the spec. The row says what blocks the gate and
  names the task that closes it; rewrite it as it narrows, do not append.
- **Spec revision.** One per pull request, not per decision or commit (the
  open-revision rule in `progress-update`). A change-note row lists the IDs
  and what changed in at most two sentences; the quote stays in the DEC row.
- **Notes and studies** (selection, sourcing, review answers, team notes) go
  to `archive/` next to the spec when they are done: frozen, not updated, and
  not a source for current values.
- **Closed rows.** When a gate closes or a phase is declared, closed open
  items and the task tables of closed gates may move to a new file in
  `archive/`, with the human's approval. Keep the IDs there so they stay
  traceable; never reuse them. A tool that reads the records must then read
  the archive too.
- **Questions.** Ask only what blocks the next step: at most 3 per task, at
  the end, in one AskUserQuestion call. List the rest in the report.

## Doc cycle
1. The human decides; Claude records what the human stated (quoted), following
   Keep records lean.
2. `/progress-update` after decisions or drawing changes: spec, checklist and
   only the records that own a changed value.
3. Before a PR, `hw-docs` adds one CHANGELOG line for the spec revision and
   syncs the README when a top item changed.
4. Commit on the working branch and open a PR to the default branch, each Git
   step with the human's approval.

## Change size
When the human says they edited the schematic, and before any doc update,
get the change tier first (`progress_preflight.py --tier-only`, or
`sch-inspect diff`) and do only that tier's work: 0 nothing, 1 the rows that
state a changed value, 2 the changed parts and nets with ERC, 3 (a stated
decision) the doc cycle. Do more
only when the human asks. The tier table is in `progress-update`.

## Team messages (optional)
If the project `CLAUDE.md` names a team-messages file, read it at the start of
a session and tell the user about any note that affects the task or conflicts
with the spec. A note is team context, not approval; the spec still owns
`DEC-xxx` and `OPEN-xxx`. Edit the file only when asked, except to remove an
item that is done, answered, or recorded elsewhere; tell the user what was
removed.

## Open checks
When an item is `NOT_VERIFIED` or "not checked" and an allowed source can
settle it (saved design files, an existing NotebookLM notebook, an official
manufacturer or distributor product page), run the check instead of only
reporting it as open. Record the result only when it changes a value in a
record or closes an open item; otherwise give it in the reply. Still ask first where
a rule needs approval (adding a NotebookLM source, a design change), and leave
design choices, such as accepting a margin, to the human.
