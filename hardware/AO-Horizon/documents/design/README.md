# Design Documents

The specification is the requirements source of truth. The other records point to its IDs instead of repeating them.

## Live records

These are kept up to date.

| File | Content |
| ---- | ------- |
| `AO-HORIZON_SPEC_EN.md` | Hardware requirements, decisions (DEC-xxx) and open items (OPEN-xxx). |
| `AO-HORIZON_EXECUTION_CHECKLIST_EN.md` | P0 to P4 work plan and evidence tracker. |
| `AO-HORIZON_PIN_ALLOCATION_EN.md` | STM32H743 and STM32F100 pin allocation. |
| `AO-HORIZON_POWER_BUDGET_EN.md` | Rail loads, tolerances, brownout and protection needs. |
| `AO-HORIZON_SW_NOTES_EN.md` | Board notes for the software team (IF-047, DEC-080, DEC-083, DEC-088, DEC-092). |
| `schematic-state.md` | Generated from the KiCad netlist (`sch_state.py`). Do not edit; run the script again. |

## Archive

`archive/` holds finished notes. They are frozen: not updated, and their values may be out of date. The spec and Git history hold the current state.

| File | Content |
| ---- | ------- |
| `AO-HORIZON_SPEC_HISTORY_EN.md` | Spec change notes 0.1 to 0.99 and the full text of closed open items, moved out of the spec on 2026-12-05. |
| `AO-HORIZON_CHECKLIST_P0-P3_EN.md` | DONE and N/A task rows of the closed gates P0 to P3, moved out of the checklist on 2026-12-05. |
| `AO-HORIZON_SPEC_DECISIONS_FULL_2026-12-05.md` | Full text of 35 DEC rows and 4 open-item rows before they were shortened in spec 1.09. |
| `AO-HORIZON_IMU_SELECTION_EN.md` | ICM-45686 selection (DEC-008, DEC-009, DEC-043). |
| `AO-HORIZON_BARO_MAG_SELECTION_EN.md` | ICP-20100, BMP581 and IST8310 selection (DEC-010, DEC-011, DEC-043). |
| `AO-HORIZON_H7_MCU_SOURCING_EN.md` | STM32H743VI price and stock snapshot, 2026-10-16. |
| `AO-HORIZON_PINMAP_REVIEW_EN.md` | Pinmap review 0.3, answered by the software team on 2026-10-24. |
| `AO-HORIZON_PINMAP_DECISIONS_EN.md` | Decisions after pinmap review 0.2. Later DECs replace parts of it. |
| `AO-HORIZON_INTEGRATION_QUESTIONS_EN.md` | Integration questions for the team, rev 0.6. |
| `AO-HORIZON_SW_CLOCK_NOTE_EN.md` | HSE bypass note to the software team (DEC-044, DEC-045). |
| `AO-HORIZON_POWER_MUX_NOTES_EN.md` | TPS2121 power mux modes and part calculations (DEC-029 to DEC-034). |
