<p align="center">
  <img src="assets/AO-Horizon-v2.png" alt="AO-Horizon title" width="100%" >
</p>

**Flight controller for the AeroOptix Club aircraft, STM32H743 with an STM32F100 IO MCU**

> **Status:** `PRELIMINARY`
> **Board revision:** `A`
> **Baseline:** `NOT_ESTABLISHED`
> **KiCad:** `10.0.8`

> **Draft specification (rev 1.04, 2026-12-03): NOT FOR FABRICATION.** Everything below is a design target from the specification, not a verified result. Values not yet decided are shown as `TBD`.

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
| Outputs | F100 MAIN 1 to 4: 4 ESCs (PWM, 1000 to 2000 µs); F100 MAIN 5 to 8: 4 control surfaces (50 Hz PWM); H743 AUX 1 to 4: 4 tilt servos; no spare outputs (DEC-050, DEC-051, DEC-116, FUN-002, FUN-003) |
| Sensors | 2× ICM-45686, ICP-20100 + BMP581 (BMP384 fallback), IST8310 (DEC-008, DEC-010, DEC-011) |
| Board input | 5 V, 4.5 to 5.5 V, 2 A source; power mux limit 1.5 A; overvoltage cut-off 5.5 to 6.2 V (PWR-010, DEC-029, DEC-030, DEC-036, DEC-055) |
| 3.3 V rails | `+3V3` buck, design current about 0.6 A (DEC-012, DEC-040); `+3V3A` LDO for the sensor VDD pins; sensor VDDIO on `+3V3` (DEC-043, DEC-027) |
| Servo supply | Two rails, `+VSERVO1` (4 tilt servos) and `+VSERVO2` (4 surface servos), 6 to 8.4 V each; the DS3235 above its 7.4 V rating is accepted (PWR-011, DEC-110, DEC-113). One UBEC per rail (DEC-114), each through a 1x3 header, CN804 and CN805; XT30 removed (DEC-111). Stall at 6 V about 8.4 A and 4.8 A per rail, `ESTIMATED`; one header pin per rail, rating not checked, accepted (DEC-113). Bulk 112 µF nominal per rail (DEC-097, DEC-109); SMF8.5A TVS per rail (DEC-112); rail copper on F.Cu, In2.Cu and B.Cu, servo GND through the `GND` planes (DEC-126); return current near the compass open (OPEN-021) |
| Board outline | Under 80 mm each side (MEC-001); drawn 67 × 67 mm with rounded corners, not decided (OPEN-009) |
| Mounting | M3, 3.2 mm holes, soft mount; pattern `TBD` (MEC-002, OPEN-009) |
| Layers / stackup | 6 copper layers (PCB-001, DEC-117); JLCPCB JLC06161H-3313 build, 1 oz outer and 0.5 oz inner copper (PCB-002, DEC-123); 0.12 mm minimum track and clearance, 0.20 mm hole clearance (PCB-003, PCB-004, DEC-119, DEC-120). Via size, annular ring, soldermask and finish open; the fabricator has not confirmed the stackup or rules (OPEN-040) |
| Temperature | Parts rated −40 to +85 °C (ENV-001, DEC-020) |

*Specifications describe design targets unless explicitly identified as measured or verified results.*

## Project Status

**Current Phase:** `PRELIMINARY`

| Phase | Description |
|---|---|
| DRAFT | Schematic design in progress |
| PRELIMINARY | Schematic nearly complete; PCB design started |
| CHECK | Design mostly finalized; human-led verification |
| RELEASE | Human-approved design baseline released |

*The project owner declares the current phase. It does not independently establish design correctness or approval.*

### Project Workflow Diagram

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
    class B review
    class C inactive
    class D inactive
```

> Slate: not started, Amber: current phase, Green: completed

The diagram is for reference only. It does not enforce gates or approve releases.

### Design progress

State of the saved KiCad files (2026-12-03 saves, commit `06e3205`). Sheets not listed have no parts. Part lists and references are in the generated [schematic state](hardware/AO-Horizon/documents/design/schematic-state.md); decisions are in specification 4.2, 4.3 and 4.6. The schematic review is closed (P2, 2026-11-21). Pin allocation `ALLOCATED`, not `VERIFIED` (P1 closed by the human owner, 2026-11-21).

| Area | State |
|---|---|
| Power sheet | Drawn; human ERC and a `sch-review` of the 2026-11-03 save are under Verification; LCSC codes on all resistors; PR1, CP2 and OV bottom resistors 5.1 kΩ, OV trip 5.51 to 6.21 V (DEC-055); MFR, MFR.P/N and LCSC filled on R101 to R115 (P2-021 done 2026-11-21; 1 % tolerance `ASSUMED`); DNP Plan B diodes D105 and D106 replace U101 when it is not fitted (DEC-108, OPEN-041); rail test pads TP101 to TP104 on `+3V3`, `+5V`, `+3V3A` and `GND` (DEC-128). |
| MCU sheets | Drawn; one shared reset with one button decided; B901 PTS815SJM250SMTRLFS checked against LCSC C2689510, reset bench check open (DEC-046, OPEN-026); BOOT0 push button B902 to `+3V3` with R202 10 kΩ to `GND`, and F100 PB2 (BOOT1) without a resistor (DEC-095); separate NRST nets for each MCU behind D201 and D301, joined at B901 (DEC-074); board LEDs driven straight from the pins, active low, 220 Ω (DEC-067); F100 px4io LEDs (blue, red, green) and 10 kΩ pull-ups on PA10 and PB11 (DEC-079); the six LEDs are now two RGB LEDs, D901 (H743) and D902 (F100) (DEC-115); microSD 10 kΩ pull-ups on CMD and DAT0 to DAT3, no card detect (DEC-078), 100 nF and 2.2 µF at the card supply (DEC-081); oscillator parts decided and their data meets both MCU HSE bypass limits (DEC-048, CMP-010); LCSC codes match the part numbers (CMP-010); U302 clock margins accepted (DEC-089); VREF+ tied to VDDA with 2.2 µF (DEC-049, DEC-063); F100 VDDA 22 Ω with 2.2 µF and 100 nF (DEC-101); no ESD on microSD (DEC-104); stub labels on unused pins kept (DEC-105); all allocated pins labelled with DEC-052 net names and every sheet pin matching its label; the INFO names accepted as drawn (OPEN-032 closed); resistors renumbered without gaps (spec rev 0.75); servo-rail divider on `conn-actuator` decided (DEC-066); H743 battery ADC inputs removed, battery data comes from the PM02D only (DEC-107). |
| Sensor sheets | Drawn with all five sensors; IST8310 at 0x0C as strapped (DEC-047, closes OPEN-027). ICM-45686 RESV pin 7 not connected (DEC-082); BMP581 INT through 10 kΩ to `GND`, ICP-20100 INT not connected (DEC-083); ICP-20100 power-up order accepted, bench check (DEC-085). I2C2 pull-ups R501 and R502 2 kΩ, bus at 400 kHz (DEC-094, DEC-100); U503 placed as far as possible from the power parts (DEC-096). Address straps are direct ties, no strap resistors: AD0 and SDO through net ties NT501 and NT502 to `GND`, CAD0 and CAD1 to `GND`, BMP581 CSB to `+3V3`; addresses 0x63, 0x46, 0x0C (DEC-099). One 100 nF per sensor supply pin, ICM-45686 pins 7 and 9 not connected (DEC-103); IST8310 VPP floating (DEC-102). |
| USB and debug sheet | Drawn; MFR, MFR.P/N and LCSC on every BOM part (OPEN-010 closed); CN602 (H743) JST-SH 6-pin in the Pixhawk Debug Mini order, no NRST, reset by B901 (DEC-065); F100 debug on test pads TP601 to TP606, with TP605 on `RESET_B` (DEC-075); USB-C CC resistors 5.1 kΩ; USB nets checked and no `VBUS` back-feed through U101 (P1-006); VBUS sense on PA9 through a 5.1 kΩ / 10 kΩ divider, so PA9 stays under 4 V when the MCU is unpowered (DEC-080); USB ESD is the ST USBLC6-2SC6, LCSC C7519 (DEC-084); the `VBUS` `PWR_FLAG` stays on the power sheet (DEC-105). |
| External connectors | Drawn, not decided (spec 4.2): `conn-peripherals` (TELEM 1 and 2, I2C4, rangefinder, GPS1) linked to the MCU sheets by sheet pins; `conn-actuator` with MAIN 1 to 4 ESC headers (no + pin), AUX 1 to 4 on `+VSERVO1` and MAIN 5 to 8 on `+VSERVO2`, a 1x3 UBEC header per rail (CN804, CN805), bulk capacitors, a TVS and a sense divider per rail (DEC-110 to DEC-113). Decided 2026-11-19: C803 (C801 since the 2026-11-22 10:23 save) 68 µF 16 V tantalum (DEC-058) and D807 SMF7.5A unidirectional TVS (DEC-059; SMF8.5A with D808 since DEC-112). RC IN drawn (2026-11-19 15:25 save): SP3031-01ETG ESD (D708 since the 23:17 save; DEC-071), R715 22 Ω (R714 before the 16:03 save) and the U303 SN74LVC1G34DCKR buffer to F100 PA8 (DEC-056, DEC-057); CN706 is a 1x3 2.54 mm header since the 2026-11-20 save, with pin 1 PPM, 2 `+5V`, 3 `GND`, kept as drawn (DEC-098, amends DEC-072). 100 kΩ pull-downs on all 12 PWM lines (DEC-073). Spare outputs removed (DEC-116). Second 68 µF T495 on `+6V` (DEC-097; C802 since the 10:23 save). 4 × 22 µF 25 V X7R 1210 (C803 to C806) add low-ESR bulk, 224 µF nominal (DEC-109). Connector pinouts match DS-009; CN704 silkscreen left (OPEN-023). |
| PCB | Placed and routed, layout still open (human owner, 2026-12-03 saves): 263 footprints, 1944 tracks, 492 vias, 74 zones; `Edge.Cuts` 67 × 67 mm with rounded corners (outline still OPEN-009). Layer build and board rules decided (DEC-117, DEC-119, DEC-120, DEC-123); USB pair and CN601 gap accepted (DEC-121, DEC-125); 21 DRC exclusions accepted (DEC-121, DEC-130). Silkscreen labels left in P3-015. |
| BOM | Rev-A (`BOM_AO-Horizon_rev-A_2026-12-02.csv`) released and its components ordered; the PCB is not ordered (DEC-129, P3-007 done). |
| Library | Project parts for the parts in use. Sensor footprints: IST8310 and BMP581 confirmed by the human owner, with a 30 µm solder mask margin on purpose; ICP-20100 and ICM-45686 match the datasheet body, pitch and pad numbers and are kept without the TDK land-pattern app notes (DEC-086). MFR and MFR.P/N on the fully specified library symbols; LCSC on the schematic instances. New `0_Graphics` footprint library for the board logos. The link audit is left in P3-015. |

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

Interface allocations agreed with the software team (DEC-014, DEC-018) are in specification sections 3.4 and 3.5 ([spec](hardware/AO-Horizon/documents/design/AO-HORIZON_SPEC_EN.md)) and the [pin allocation record](hardware/AO-Horizon/documents/design/AO-HORIZON_PIN_ALLOCATION_EN.md). The Telemetry, I2C and GPS1 pin order matches the Pixhawk connector standard DS-009; team inputs and the CN704 label are open (OPEN-023).

### Design Considerations

- IO MCU and clocks: STM32F100C8T6B for px4io at 24 MHz; CMOS oscillators with HSE bypass set in firmware (DEC-002, DEC-017, DEC-044, DEC-045).
- USB power: bench supply only, needs a USB-C port above 1 A; the power module has priority (DEC-031 to DEC-034, DEC-038).
- Actuator outputs and H743 failure: the ESCs run timer PWM from the F100 (no DShot). When the H743 stops, the F100 turns the motors off and sets the surfaces to a fixed position, with no landing; the tilt servos on the H743 hold their last angle (DEC-050, DEC-051). Whether the ESCs stop on the failsafe pulse is open (OPEN-017).
- Net names: a signal that leaves its sheet starts with its port, plus the MCU peripheral on peripheral pins (for example `GPS1_UART2_TX`); `H7_`/`F1_` on nets local to an MCU sheet; `_B` for active-low. Bus names and port numbering are the designer's choice (DEC-052, partly drawn).
- Sensor sourcing: ICP-20100 is EOL, BMP581 stock is short (OPEN-004).
- Sensor use and vibration: sample rates, calibration and how PX4 uses the redundant sensors are software work, deferred (DEC-061). No numeric vibration limit for revision 1: the soft mount is the control, checked with PX4 vibration metrics in the flight logs (DEC-062).
- Firmware: owned by the software team, PX4 v1.16.2 based on `px4/fmu-v6c` (DEC-014).

## Verification

| Check | Result | Evidence |
|---|---|---|
| Schematic ERC | 2026-12-03: 0 errors, 0 warnings, 13 sheets (human owner's report, 14:30); `kicad-cli` on the 14:32 save, 0 errors, 0 warnings | [`AO-Horizon-erc.rpt`](hardware/AO-Horizon/documents/verification/AO-Horizon-erc.rpt), run by the human owner. An ERC pass is not a proof of correctness |
| Schematic review | Power sheet (2026-11-03 save); connector and actuator sheets (2026-11-19 12:49 save); MCU sheets (2026-11-20, commit `6b01a14`); sensor and USB sheets (2026-11-20 14:29 save); user interface sheet (2026-11-21, commit `7768105`). One row per sheet in the [review record](hardware/AO-Horizon/documents/verification/AO-HORIZON_SCH_REVIEW_RECORD_EN.md), signed by the human owner 2026-11-21 | `sch-review`, spec 4.3 and 4.2; findings open (OPEN-021, OPEN-023); OPEN-038 closed. MCU sheets: the PA9 VBUS MAJOR is fixed (DEC-080); MINOR and INFO findings in `todo.md`. Sensor and USB sheets: no connectivity defect; findings closed by DEC-081 to DEC-085. All 12 bus links traced with the KiCad netlist (16:03 save): every member reaches its allocated pin; the spare outputs reach no pad yet |
| Pin allocation review | Signed off by the human owner, 2026-11-21: `ALLOCATED`, not `VERIFIED` | [Pin allocation](hardware/AO-Horizon/documents/design/AO-HORIZON_PIN_ALLOCATION_EN.md) section 6 |
| PCB DRC | 2026-12-03 14:30 save: 0 violations, 0 unconnected pads, 0 footprint errors, with the accepted exclusions (DEC-121, DEC-130). The later D103 label change (16:38 save) is not re-checked | [`AO-Horizon-drc.rpt`](hardware/AO-Horizon/documents/verification/AO-Horizon-drc.rpt), run by the human owner. A DRC pass is not a proof of correctness |
| BOM / footprint review | BOM rev-A matches the schematic per reference (245 references, 0 field differences, `kicad-cli` export); released and components ordered (DEC-129). Every part carries the human `STATUS` check (symbol pins, footprint, 3D model) | P3-007 done; [schematic state](hardware/AO-Horizon/documents/design/schematic-state.md) |
| Prototype functional test | `NOT_VERIFIED` | Bench tasks P4-012 to P4-015 open |

## Open Items

The specification tracks every open item in section 8.2 of the [specification](hardware/AO-Horizon/documents/design/AO-HORIZON_SPEC_EN.md). Top items now:

- ESC (Tekko32 with AM32): stop on the F100 failsafe pulse, PWM rate, 8-pin pinout, BEC and PWM level (OPEN-017)
- RC IN: U303 inputs take 5.5 V (ti.com); FS-iA6B PPM level, RC-loss behavior and receiver lead are bench and team items (OPEN-034, P4-016)
- PCB: 6 copper layers (DEC-117), JLC06161H-3313 layer build (DEC-123) and board rules (DEC-119, DEC-120) decided; USB pair accepted (DEC-125); CN601 gap accepted (DEC-121); via size and copper finish left (OPEN-040, P3-010)
- Board outline, mounting and cable entry (OPEN-009, P3-001)
- Servo power: two rails, 6 to 8.4 V (DEC-110 to DEC-113); rail copper drawn; servo return current through CN101 (UBEC output not isolated) may disturb the secondary compass U503 (GPS compass is main, DEC-124); bench check P4-017 (OPEN-021, P3-003)
- Actuator headers: keep the ESC and RC IN headers apart from the servo headers, at placement and on the silkscreen (OPEN-031, P3-002, P3-015)
- Sensors: ICP-20100 EOL, BMP581 stock and IST8310 lifecycle (OPEN-004, P3-015)
- Bench checks: reset paths (OPEN-026, P4-002) and sensor power-up order (OPEN-011, P4-015)
- Firmware: HSE bypass on both MCUs (OPEN-028, P2-005)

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
| [Power mux notes](hardware/AO-Horizon/documents/design/AO-HORIZON_POWER_MUX_NOTES_EN.md) | TPS2121 modes and resistor calculations |
| [Pin allocation](hardware/AO-Horizon/documents/design/AO-HORIZON_PIN_ALLOCATION_EN.md) | H743 and F100 pin allocation |
| [Software clock note](hardware/AO-Horizon/documents/design/AO-HORIZON_SW_CLOCK_NOTE_EN.md) | HSE bypass request to the software team (DEC-045, P1-017) |
| [Design records index](hardware/AO-Horizon/documents/design/README.md) | All other records: sensor selection, pinmap review and decisions, integration questions, sourcing |
| [Team website](https://natchpai.github.io/AeroOptix-Horizon/) | Block diagram, MCU pinouts and status ([source](web/README.md)) |

## License

Copyright (c) 2026 AeroOptix Club.

The hardware design files are licensed under CERN-OHL-S-2.0.

The complete license text is available in:

[CERN Open Hardware Licence Version 2 - Strongly Reciprocal](LICENSE)

## Changelog

See [`CHANGELOG.md`](CHANGELOG.md).
