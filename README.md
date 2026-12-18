<p align="center">
  <img src="assets/AO-Horizon-v2.png" alt="AO-Horizon title" width="100%" >
</p>

**Flight controller for the AeroOptix Club aircraft, STM32H743 with an STM32F100 IO MCU**

> **Status:** `RELEASE` · **Board revision:** `A` · **Baseline:** `rev-a` · **KiCad:** `10.0.8`

> **Rev A released for fabrication (specification rev 1.08, 2026-12-05).** Download the outputs from the [Rev A release](https://github.com/Natchpai/AeroOptix-Horizon/releases/tag/rev-a). **Project complete: Rev A built and brought up** (human owner, 2026-12-18; specification rev 1.10). Bring-up passed, with no measurements recorded; the remaining firmware and flight checks are handed over to the software and flight team. Everything below is a design target from the specification, not a measured result.

<p align="center">
  <img src="web/public/images/Photo_AO-Horizon_RevA_top.jpg" alt="Assembled AO-Horizon Rev A board, top side" width="60%">
</p>
<p align="center"><em>Assembled Rev A board, top side.</em></p>

## Overview

AeroOptix-Horizon is a custom PX4 flight controller with two MCUs. The STM32H743VIT6 runs the flight stack and drives the 4 tilt servo outputs. The STM32F100C8T6B runs px4io and drives the 4 ESC outputs, the 4 control-surface servo outputs, the safety switch and the output failsafe (DEC-050, DEC-051).

Pixhawk 6C and 6X are functional references only; their schematics and PCBs are not copied. H743 pins mostly follow `px4/fmu-v6c`, F100 pins follow `px4/io-v2` (DEC-014).

The team website, [natchpai.github.io/AeroOptix-Horizon](https://natchpai.github.io/AeroOptix-Horizon/), shows the block diagram, the MCU pinouts and the status, built from the design records.

## Key Features

- STM32H743VIT6 flight MCU and STM32F100C8T6B px4io MCU, linked over USART at 1.5 Mb/s
- 4 ESC outputs (MAIN 1 to 4) and 4 control-surface outputs (MAIN 5 to 8) on the F100, 4 tilt servo outputs (AUX 1 to 4) on the H743; 8 servo headers on an on-board 6 V rail
- 2× ICM-45686 IMU on SPI; ICP-20100 and BMP581 barometers and IST8310 magnetometer on I2C
- 5 V input through a TPS2121 power mux (power module or USB), 3.3 V buck, separate LDO for the sensor VDD pins
- USB FS, microSD, debug access to both MCUs, BOOT0 push button on the H743

## Specifications

| Parameter | Specification |
|---|---|
| Main MCU | STM32H743VIT6 (tray part, LCSC C114409; DEC-001, DEC-127) |
| IO MCU | STM32F100C8T6B (px4io, DEC-002) |
| Clocks | H743 16 MHz, F100 24 MHz, both from CMOS oscillators (DEC-017, DEC-044) |
| Outputs | F100: 4 ESCs (MAIN 1 to 4) and 4 control surfaces (MAIN 5 to 8); H743: 4 tilt servos (AUX 1 to 4); no spare outputs (DEC-050, DEC-051, DEC-116) |
| Sensors | 2× ICM-45686, ICP-20100 + BMP581 (BMP384 fallback), IST8310 (DEC-008, DEC-010, DEC-011) |
| Board input | 5 V (4.5 to 5.5 V); power mux limit 1.5 A; overvoltage cut-off 5.5 to 6.2 V (PWR-010, DEC-029, DEC-036, DEC-055) |
| 3.3 V rails | `+3V3` buck, about 0.6 A design current; `+3V3A` LDO for the sensor VDD pins (DEC-012, DEC-027, DEC-043) |
| Servo supply | Two rails, `+VSERVO1` (4 tilt servos) and `+VSERVO2` (4 surface servos), 6 to 8.4 V each, one UBEC per rail on CN804 and CN805 (PWR-011, DEC-110, DEC-113, DEC-114) |
| Board | 67 × 67 mm with rounded corners (MEC-001 limit: under 80 mm); M3 holes, 3.2 mm, soft mount (MEC-002) |
| Layers | 6 copper layers, JLCPCB JLC06161H-3313 build, 1 oz outer and 0.5 oz inner copper; 0.12 mm minimum track and clearance (PCB-001 to PCB-004, DEC-117, DEC-119, DEC-120, DEC-123) |
| Temperature | Parts rated −40 to +85 °C (ENV-001, DEC-020) |

*Specifications describe design targets unless explicitly identified as measured or verified results.*

## Project Status

**Current Phase:** `RELEASE`

```mermaid
flowchart LR
    A["DRAFT<br/>Schematic Design"]
    B["PRELIMINARY<br/>Schematic Finalization<br/>PCB Design"]
    C["CHECK<br/>Design Docs<br/>ERC / DRC<br/>Human Review"]
    D["RELEASE<br/>Approved Design<br/>Baseline Publication"]

    A --> B
    B --> C
    C --> D

    classDef inactive fill:#334155,color:#ffffff,stroke:#64748b
    classDef review fill:#b45309,color:#ffffff,stroke:#92400e
    classDef done fill:#15803d,color:#ffffff,stroke:#166534

    class A done
    class B done
    class C done
    class D done
```

> Slate: not started, Amber: current phase, Green: completed. The project owner declares the phase; the diagram does not approve a design or a release.

| Area | State at Rev A (baseline commit `90dc7e1`) |
|---|---|
| Schematic | 12 sheets, drawn and reviewed (gate P2 closed 2026-11-21). Parts and references: [schematic state](hardware/AO-Horizon/documents/design/schematic-state.md); decisions per sheet: specification 4.2 |
| PCB | Placed and routed: 263 footprints, 1943 tracks, 492 vias, 74 zones (gate P3 closed 2026-12-05) |
| BOM | Rev-A released and its components ordered (DEC-129) |
| Boards | Rev A assembled; bring-up passed, gate P4 closed (human owner, 2026-12-18) |
| Library | Project symbols, footprints and 3D models for every part in use; each placed part carries the human `STATUS` check |
| Next | None for hardware. Handed over to the software and flight team: P0-022, P2-005, P4-011, P4-016, P4-017 |

## Rev A Outputs

| File | Description |
|---|---|
| [`AO-Horizon-RevA_Gerber.zip`](hardware/AO-Horizon/documents/manufacturing/Fabrication/AO-Horizon-RevA_Gerber.zip) | Gerber and drill files (single files in `Fabrication/Gerber/`) |
| [`AO-Horizon_Assembly_RevA_04-12-2026.pdf`](hardware/AO-Horizon/documents/manufacturing/Assembly/AO-Horizon_Assembly_RevA_04-12-2026.pdf) | Assembly drawing |
| [`BOM_AO-Horizon_rev-A_2026-12-02.csv`](hardware/AO-Horizon/documents/manufacturing/Assembly/BOM/BOM_AO-Horizon_rev-A_2026-12-02.csv) | Bill of materials |
| [`ibom.html`](hardware/AO-Horizon/documents/manufacturing/Assembly/BOM/ibom.html) | Interactive BOM |

The schematic PDF is attached to the [GitHub release](https://github.com/Natchpai/AeroOptix-Horizon/releases/tag/rev-a) only.

## Hardware Design

### Architecture

| Block | Role |
|---|---|
| H743 main controller | Flight stack and interface host; 4 tilt servo outputs (AUX 1 to 4) |
| F100 IO controller | px4io: 4 ESC and 4 control-surface outputs (MAIN 1 to 8), safety switch and LED, servo rail sense, output failsafe (DEC-051) |
| Sensors | 2 IMU on SPI1 and SPI4; 2 barometers and the magnetometer on I2C2 |
| External I/O | SiK telemetry radio, RC receiver (PPM, F100), GPS and compass, air-data sensor, rangefinder, power module, motors (one 4in1 ESC), microSD, GPS module buzzer (no board buzzer), LEDs (DEC-053, DEC-054, DEC-056, DEC-057, DEC-068) |
| USB / debug | USB FS; H743 debug connector CN602, console + SWD in the Pixhawk Debug Mini order, no NRST (IF-045, DEC-065); F100 console + SWD on test pads TP601 to TP606 (IF-051, DEC-075) |
| Power | 5 V input, 3.3 V buck, sensor LDO, two servo rails (6 to 8.4 V) |

### External interfaces

Interface allocations agreed with the software team (DEC-014, DEC-018) are in specification sections 3.4 and 3.5 ([spec](hardware/AO-Horizon/documents/design/AO-HORIZON_SPEC_EN.md)) and the [pin allocation record](hardware/AO-Horizon/documents/design/AO-HORIZON_PIN_ALLOCATION_EN.md). The Telemetry, I2C and GPS1 pin order matches the Pixhawk connector standard DS-009 (OPEN-023 closed 2026-12-04).

### Design Considerations

- IO MCU and clocks: STM32F100C8T6B for px4io at 24 MHz; CMOS oscillators with HSE bypass set in firmware (DEC-002, DEC-017, DEC-044, DEC-045).
- USB power: bench supply only, needs a USB-C port above 1 A; the power module has priority (DEC-031 to DEC-034, DEC-038).
- Actuator outputs and H743 failure: the ESCs run timer PWM from the F100 (no DShot). When the H743 stops, the F100 turns the motors off and sets the surfaces to a fixed position, with no landing; the tilt servos on the H743 hold their last angle (DEC-050, DEC-051). Whether the ESCs stop on the failsafe pulse is not checked; it is handed over to the team (OPEN-017, P4-011).
- Net names: a signal that leaves its sheet starts with its port, plus the MCU peripheral on peripheral pins (for example `GPS1_UART2_TX`); `H7_`/`F1_` on nets local to an MCU sheet; `_B` for active-low (DEC-052).
- Sensor sourcing: ICP-20100 is EOL, BMP581 stock is short (OPEN-004 closed by the human owner, 2026-12-04).
- Sensor use and vibration: sample rates, calibration and how PX4 uses the redundant sensors are software work, deferred (DEC-061). No numeric vibration limit for revision 1: the soft mount is the control, checked with PX4 vibration metrics in the flight logs (DEC-062).
- Firmware: owned by the software team, PX4 v1.16.2 based on `px4/fmu-v6c` (DEC-014).

## Verification

ERC and DRC were run by the human owner on the Rev A baseline (commit `90dc7e1`, export jobset reports 2026-12-05 10:32). A pass is evidence, not proof of correctness.

| Check | Result | Evidence |
|---|---|---|
| Schematic ERC | 0 errors, 0 warnings, 12 sheets | [`AO-Horizon-erc.rpt`](hardware/AO-Horizon/documents/verification/AO-Horizon-erc.rpt) |
| PCB DRC | 0 violations, 0 unconnected pads, 0 footprint errors; 17 accepted exclusions (DEC-121, DEC-130) | [`AO-Horizon-drc.rpt`](hardware/AO-Horizon/documents/verification/AO-Horizon-drc.rpt) |
| Schematic review | Every sheet reviewed (2026-11-03 to 2026-11-21), signed off by the human owner 2026-11-21 | [Review record](hardware/AO-Horizon/documents/verification/AO-HORIZON_SCH_REVIEW_RECORD_EN.md) |
| Pin allocation | Signed off by the human owner 2026-11-21: `ALLOCATED`, not `VERIFIED` | [Pin allocation](hardware/AO-Horizon/documents/design/AO-HORIZON_PIN_ALLOCATION_EN.md) section 6 |
| BOM / footprints | BOM rev-A matches the schematic (245 references, 0 field differences); every part carries the human `STATUS` check | [Schematic state](hardware/AO-Horizon/documents/design/schematic-state.md), P3-007 |
| Prototype test | Bring-up passed (human owner, 2026-12-18); no measurements recorded, so values stay `NOT_VERIFIED` | Gate P4 in the [checklist](hardware/AO-Horizon/documents/design/AO-HORIZON_EXECUTION_CHECKLIST_EN.md) rev 0.97 |

## Open Items

None. The last five closed on 2026-12-18 (specification rev 1.10, section 8.2): two by bring-up, three handed over to the software and flight team (ESC failsafe stop, HSE bypass firmware, FS-iA6B and RC loss). The deferred tasks are listed in the [checklist](hardware/AO-Horizon/documents/design/AO-HORIZON_EXECUTION_CHECKLIST_EN.md).

## How we work

1. A human engineer makes every design decision and declares the phase; decisions go into the specification first.
2. The saved KiCad files are the design authority; the Markdown records describe them.
3. Values carry evidence labels (`VERIFIED`, `ASSUMED`, `ESTIMATED`, `NOT_VERIFIED`). ERC and DRC are evidence, not proof.
4. Changes go through `dev` and a pull request to `main`, with Conventional Commits.

Claude Code support (rules, skills, file protection) is in `.claude/` and `CLAUDE.md`.

## Repository Structure

```text
AeroOptix-Horizon/
├── hardware/AO-Horizon/
│   ├── AO-Horizon.kicad_pro           # KiCad project
│   ├── *.kicad_sch, AO-Horizon.kicad_pcb
│   ├── library/                       # Project symbols, footprints, 3D models
│   ├── documents/design/              # Specification, checklist, design records
│   ├── documents/                     # Reference, manufacturing, schematic, verification, images
│   └── templates/                     # Worksheets, theme, fab/assembly notes
├── web/                               # Team website, built from the records
├── assets/                            # README title image
├── .claude/, .github/                 # Claude Code config; PR template and Pages workflow
├── CLAUDE.md, CHANGELOG.md, LICENSE
└── README.md
```

## Documentation

| Resource | Description |
|---|---|
| [Specification](hardware/AO-Horizon/documents/design/AO-HORIZON_SPEC_EN.md) | Requirements, decisions, schematic and library state, open items |
| [Execution checklist](hardware/AO-Horizon/documents/design/AO-HORIZON_EXECUTION_CHECKLIST_EN.md) | Work plan and evidence tracker |
| [Power budget](hardware/AO-Horizon/documents/design/AO-HORIZON_POWER_BUDGET_EN.md) | Rail loads, tolerances, thermal margin and protection |
| [Power mux notes](hardware/AO-Horizon/documents/design/archive/AO-HORIZON_POWER_MUX_NOTES_EN.md) | TPS2121 modes and resistor calculations |
| [Pin allocation](hardware/AO-Horizon/documents/design/AO-HORIZON_PIN_ALLOCATION_EN.md) | H743 and F100 pin allocation |
| [Software clock note](hardware/AO-Horizon/documents/design/archive/AO-HORIZON_SW_CLOCK_NOTE_EN.md) | HSE bypass request to the software team (DEC-045, P1-017) |
| [Design records index](hardware/AO-Horizon/documents/design/README.md) | All other records: sensor selection, pinmap review and decisions, integration questions, sourcing |
| [Team website](https://natchpai.github.io/AeroOptix-Horizon/) | Block diagram, MCU pinouts and status ([source](web/README.md)) |

## License

Copyright (c) 2026 AeroOptix Club. The hardware design files are licensed under the [CERN Open Hardware Licence Version 2 - Strongly Reciprocal](LICENSE) (CERN-OHL-S-2.0).

## Changelog

See [`CHANGELOG.md`](CHANGELOG.md).
