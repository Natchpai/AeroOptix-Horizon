# AeroOptix-Horizon: Execution Checklist

**Revision:** 0.97
**Updated:** 2026-12-18
**Status:** Active execution tracker; not an approval or verification record
**Requirements authority:** [AO-HORIZON_SPEC_EN.md](AO-HORIZON_SPEC_EN.md) rev 1.10

Use the specification for confirmed requirements and decisions. This checklist records the sequence of work and the evidence needed to close each gate. Diagram content is reference material. User-confirmed requirements take precedence. All sensor parts are chosen (DEC-008, DEC-010, DEC-011); their lifecycle and sourcing risks are open.

**Conventions**

- Task status: `OPEN`, `IN_PROGRESS`, `BLOCKED BY <ID>`, `DEFERRED`, `DONE`, `N/A`.
- `DONE` needs a stated completion and a named or linked evidence record in the last column.
- A candidate, a count, a file, or an ERC/DRC pass is not evidence by itself. A `DONE` task does not mean the implementation was measured or verified.
- Gates are work stages. They are not the project phase. The human declares the project phase and closes each gate.
- `Req` holds spec IDs. Values stay in the specification. `TBD` means to be decided. Owner `Human` means the human engineer decides or approves.

## Gate summary

| Gate | Name | Exit criterion | Status |
| ---- |---|---|---|
| P0   | Requirements | No unresolved requirement prevents MCU-resource, bus, connector, or power-architecture allocation. Sensor-specific choices stay TBD and block only the allocations they affect. | DONE (closed by the human owner, 2026-11-19; leftovers moved to P2 and P4, P0-022 deferred) |
| P1   | Allocation | The mapping has actual pins and alternate functions, passes documented resource checks, and has review evidence. It may then be called `ALLOCATED`. It is not automatically `VERIFIED`. | DONE (closed by the human owner, 2026-11-21; mapping `ALLOCATED`, not `VERIFIED`; bench items moved to P4, P1-017 deferred to P2-005) |
| P2   | Schematic | Hardware schematic review is closed, electrical interfaces and reserved resources are documented, and no unresolved hardware blocker affects bring-up. Firmware ownership, PX4 target, bootloader, and software protocol details may stay deferred. | DONE (closed by the human owner, 2026-11-21: "Close P2"; review record signed; layout and bench leftovers moved to P3 and P4, P2-005 deferred) |
| P3   | PCB and release package | PCB, BOM, fabrication data, and release manifest are reviewed and approved by the Human engineering owner. | DONE (closed by the human owner, 2026-12-05, with the Rev A release; spec rev 1.07) |
| P4   | Bring-up | Repeatable bench evidence exists, and every remaining issue has an owner and a defined disposition. | DONE (closed by the human owner, 2026-12-18, with the project: bring-up passed, no measurements recorded; P4-011, P4-016 and P4-017 deferred to the team) |

## P0 to P3: closed gates

The DONE and N/A task rows of the closed gates P0 to P3 are frozen in [archive/AO-HORIZON_CHECKLIST_P0-P3_EN.md](archive/AO-HORIZON_CHECKLIST_P0-P3_EN.md). Their IDs stay valid and are never reused. The deferred rows stay here:

| ID     | Task | Req | Owner | Status | Evidence required / link |
| ------ |---|---|---|---|---|
| P0-022 | Get the remaining team inputs: D13 (partly answered by DEC-050: the ESCs run PWM from the F100; still open: whether they stop on the F100 failsafe pulse), FS-iA6B current, PPM level and link-loss output, Tekko32 8-pin pinout, MS4525DO version, chip and plug on the PM02D, UBEC model (OPEN-021; its output plug is a header, DEC-111), servo current under load and stall current (bench test; datasheet stall at 6 V: DS3235 2.1 A, C507 1.2 A, OPEN-021). Deferred 2026-11-19 (human owner): does not block the P0 exit (no pin or power-architecture change); blocks P2-016, P2-023 and P4-011. | OPEN-021, OPEN-017, OPEN-034, IF-014, IF-038, IF-040, IF-048, PWR-011 | Team | DEFERRED | Team reply to [archive/AO-HORIZON_INTEGRATION_QUESTIONS_EN.md](archive/AO-HORIZON_INTEGRATION_QUESTIONS_EN.md) rev 0.6 (parts table, tests; D13 answered by DEC-050) |
| P1-015 | Check the BMP384 fallback against the BMP581 footprint, pinout and I2C address. Deferred 2026-11-19: needed only if the BMP581 cannot be bought (OPEN-004). | OPEN-004, CMP-004 | Hardware | DEFERRED | Datasheet comparison record |
| P1-017 | Set HSE bypass in firmware for the CMOS oscillators (DEC-044, DEC-045): `STM32_HSEBYP_ENABLE` in the H743 board config, with the H743 bootloader built from it, and px4io for the F100 built with HSEBYP in place of the stock image (DEC-022); note to the team in `archive/AO-HORIZON_SW_CLOCK_NOTE_EN.md` rev 0.1. Start the IST8310 at 0x0C in the PX4 board start script and check that the `ist8310` driver accepts it (DEC-047). Deferred 2026-11-21 by the human owner to P2-005 (Software, not a hardware blocker). | DEC-017, DEC-022, DEC-044, DEC-045, OPEN-028, DEC-047, SEN-003 | Software | DEFERRED | Board config and px4io build in the firmware repo; bench check that both MCUs run from HSE (P4); board start script; magnetometer found on the bench |
| P2-005 | Firmware work, deferred under DEC-004 and not a hardware release blocker: PX4 board configuration and bootloader plan; DMA and interrupt priorities; the H743 USB FS/QGC flashing workflow for both MCU images; H743↔F100 firmware ownership, protocol version, startup, timeout and fault behavior; HSE bypass and the IST8310 start at 0x0C (from P1-017); reading the second servo rail `+VSERVO2` on F100 PA5 (DEC-110, DEC-113). Then the tests: QGC flashing, bootloader, PX4 startup, sensor detection and calibration (DEC-061). Hardware keeps the physical paths and access. | DEC-004, DEC-061, IF-001, SAF-010, SAF-011, OPEN-008 | Software | DEFERRED | Later versioned firmware configuration, interface contract and test records |

## P4: Bring-up and validation

| ID     | Task | Req | Owner | Status | Evidence required / link |
| ------ |---|---|---|---|---|
| P4-001 | Inspect the assembled board for shorts, assembly defects, polarity, and component identity. |  | TBD | DONE | Bring-up passed (human owner, 2026-12-18: "bringup is passed"; answer "Bench passed, flight deferred"); no measurement record in the repo. Photo: `web/public/images/Photo_AO-Horizon_RevA_top.jpg` |
| P4-002 | Verify power rails, sequencing, reset behavior, and current consumption before firmware loading. Also (moved from P1-007 and P1-014, 2026-11-21): B901 resets both MCUs and an F100 internal reset leaves the H743 running (OPEN-026, DEC-074); BOOT0 boot states with B902 held and released (DEC-095). Also (DEC-097, DEC-109): scope `+VSERVO1` at CN801 and `+VSERVO2` at CN803 (DEC-110) with all servos stalled; record the dip against the 112 µF nominal bulk per rail (68 µF + 2 × 22 µF). Also (from P2-010, P2-016): servo current under load (P0-022); H743 current with PX4 and board temperature; `+3V3` and `+3V3A` load steps (power budget sections 5 and 11). | PWR-001, PWR-002, TST-004, TST-005 | TBD | DONE | Bring-up passed (human owner, 2026-12-18: "bringup is passed"; answer "Bench passed, flight deferred"); no measurement record in the repo |
| P4-003 | Verify SWD access on the H743 and the F100. Merged P4-004 on 2026-11-19. | FUN-005, TST-001, TST-002 | TBD | DONE | Bring-up passed (human owner, 2026-12-18: "bringup is passed"; answer "Bench passed, flight deferred"); no measurement record in the repo |
| P4-004 | Verify SWD access for F100. Merged into P4-003 on 2026-11-19. | FUN-005, TST-002 | TBD | N/A | See P4-003 |
| P4-005 | Verify the H743 USB FS hardware path, connector, protection, continuity, and relevant electrical behavior. Also (moved from P1-006 and P1-007, 2026-11-21): PA9 level and USB detection with the R603/R604 divider (DEC-080); with B902 held at reset, check which port the ST bootloader offers (USB DFU on PA11/PA12 expected, AN2606 `NOT_VERIFIED`). | IF-022 | TBD | DONE | Bring-up passed (human owner, 2026-12-18: "bringup is passed"; answer "Bench passed, flight deferred"); no measurement record in the repo |
| P4-006 | Verify firmware flashing through QGC. Merged into P2-005 on 2026-11-19. | DEC-004 | Software | N/A | See P2-005 |
| P4-007 | Verify bootloader, PX4 startup, sensor detection, and calibration flow. Merged into P2-005 on 2026-11-19. | DEC-004 | Software | N/A | See P2-005 |
| P4-008 | Verify the H743↔F100 physical link, electrical levels, continuity, and test access. Protocol behavior is deferred to Software. | IF-001, IF-024, TST-006 | Hardware, Software | DONE | Bring-up passed (human owner, 2026-12-18: "bringup is passed"; answer "Bench passed, flight deferred"); no measurement record in the repo |
| P4-009 | Verify actuator outputs, arming behavior, failsafe behavior, and fault handling. Merged into P4-011 on 2026-11-19. | SAF-001, SAF-010 to SAF-013, TST-007 | TBD | N/A | See P4-011 |
| P4-011 | Halt the H743 over SWD while armed: measure the servo failsafe time at the F100 and the motor stop time at the ESC. Check that the ESCs stop on the F100 failsafe pulse, the surfaces go to their failsafe position and the tilt servos hold (DEC-051). Also verify the actuator outputs, arming behavior, and the safe output state on 5 V input loss and on a 6 V servo rail fault (SAF-010 to SAF-013, TST-007). Check that the 15 PWM lines stay low through H743 and F100 reset and boot with the 100 kΩ pull-downs (DEC-073; pin state `NOT_VERIFIED`). Merged P4-009 on 2026-11-19. | SAF-015, OPEN-017, OPEN-031, DEC-073, SAF-001, SAF-010 to SAF-013, TST-007 | Team + Hardware | DEFERRED | Deferred 2026-12-18 (human owner) to the software and flight team, with the project closed. Still needs: Bench test record with ESC model and firmware; safety/actuator test record |
| P4-012 | On USB power (IN2), measure the U101 ST voltage and check that D103 is fully off, at room temperature and warm. On the PM02D, check that D103 is lit. Also check the LED currents and fast spikes above the OV trip before the mux turns off (OPEN-025, closed to this task). | OPEN-025, DEC-035, DEC-036 | Hardware | DONE | Bring-up passed (human owner, 2026-12-18: "bringup is passed"; answer "Bench passed, flight deferred"); no measurement record in the repo |
| P4-013 | Plug in the PM02D with its real cable, with the board on USB and with it unpowered; scope `PM02_5V` and `+5V`. Check that the peak stays well below the tantalum rating (DEC-037), that `+5V` has no OV dropout, and that the tantalum shows no damage after repeated plugs. | DEC-037, DEC-036, PWR-010 | Hardware | DONE | Bring-up passed (human owner, 2026-12-18: "bringup is passed"; answer "Bench passed, flight deferred"); no measurement record in the repo |
| P4-014 | With no PM02D, power the board from a USB-C port that meets DEC-038, with GPS, the SiK radio, the FS-iA6B, TF-Luna and the airspeed sensor connected; check that `+5V` stays inside PWR-010 and the power mux does not reach its current limit. | DEC-038, IF-022, OPEN-006 | Hardware | DONE | Bring-up passed (human owner, 2026-12-18: "bringup is passed"; answer "Bench passed, flight deferred"); no measurement record in the repo |
| P4-015 | Scope `+3V3` and `+3V3A` at power-up from the PM02D and from USB: `+3V3A` starts after `+3V3`, its 10 % to 90 % ramp is 0.01 to 1 ms, and both IMUs, both barometers and the IST8310 answer their ID register after every cold start (ICP-20100 power-up order accepted, DEC-085). | DEC-039, DEC-085, OPEN-011 | Hardware | DONE | Bring-up passed (human owner, 2026-12-18: "bringup is passed"; answer "Bench passed, flight deferred"); no measurement record in the repo |
| P4-016 | With the FS-iA6B on RC IN: scope the CN706 PPM pin (PPM level against the U303 V<sub>IH</sub>) and PA8 (3.3 V push-pull from the buffer, DEC-056, DEC-057), check the PPM channels in QGC, then turn the transmitter off and check that PX4 reports RC loss with the receiver failsafe set (OPEN-034; replaces team test S5). | IF-038, DEC-053, DEC-056, DEC-057, OPEN-034 | Team + Hardware | DEFERRED | Deferred 2026-12-18 (human owner) to the software and flight team, with the project closed. Still needs: Bench test record with scope capture and receiver failsafe setting |
| P4-017 | Check IMU vibration on the soft mount (DEC-062): read the PX4 vibration metrics (accelerometer vibration level and clipping) from the first flight logs and compare them with the PX4 log-analysis guidance. If they are too high, change the dampers or the mount. Also read U503 (IST8310, secondary compass, DEC-124) with the servos idle and moving, on the bench and in the logs, to see how much servo return current disturbs it (OPEN-021). | ENV-003, MEC-002, DEC-062, DEC-124, OPEN-021 | Team, Hardware | DEFERRED | Deferred 2026-12-18 (human owner) to the software and flight team, with the project closed. Still needs: Flight log review record |
| P4-010 | Record hardware revision, firmware revision, test conditions, measurements, and deviations. |  | TBD | DONE | Bring-up passed (human owner, 2026-12-18: "bringup is passed"; answer "Bench passed, flight deferred"); no measurement record in the repo |

## Evidence and closure checklist

- [ ] `E-001` Every confirmed requirement has a source or decision record.
- [ ] `E-002` Every proposed design choice has a human owner and confirmation status.
- [ ] `E-003` Every TBD item has an owner, due point, or explicit deferred obligation.
- [ ] `E-004` Every verification claim links to a test, inspection, analysis, or review record.
- [ ] `E-005` No candidate mapping, count, report, or file-existence claim is treated as verification by itself.
- [ ] `E-006` Native schematic/PCB files and firmware configuration are the source of truth for implementation.
- [ ] `E-007` Release package revisions are mutually traceable.
- [ ] `E-008` Remaining issues are classified as closed, accepted limitation, or deferred obligation.
- [ ] `E-009` Human engineering owner provides the final approval for the applicable release gate.
- [ ] `E-010` Every spec requirement ID has at least one task, or is marked `N/A` with a reason.

## Open items

Open items live in the specification, section 8.2. Each row names its owner and checklist task. The OI-xxx table was removed on 2026-11-19; its history is in Git.

## Current next action

- P0 cleared 2026-11-19 (DEC-061, DEC-062; P0-022 deferred). P1 closed 2026-11-21 by the human owner: pin allocation `ALLOCATED`, not `VERIFIED` (pin allocation section 6). No spec open item needs schematic work (spec rev 0.78).
- DEC-116 (2026-12-01, commit `9192fe9`): spare outputs removed from the schematic and the PCB; ERC on that save 0 errors, 0 warnings (`kicad-cli`). The `+6V` capacitor and dual servo rail PCB updates are done (checklist rev 0.83). Layout on 6 copper layers (DEC-117) with the board rules decided on 2026-12-02 (DEC-119, DEC-120). H743 VCAP split into two nets (DEC-118); ERC on the 2026-12-02 14:01 save 0 errors, 0 warnings (`kicad-cli`). The PCB matches the schematic after Update PCB from Schematic (DRC schematic parity, 15:33 save).
- P2 closed 2026-11-21 by the human owner ("Close P2"); the schematic review record is signed. Any schematic change from here needs an ERC re-run; latest `kicad-cli` ERC on the 2026-12-03 14:32 save (TP101 to TP104, U201 Value): 0 errors, 0 warnings.
- Rev A released for fabrication (human owner, 2026-12-05, "release Rev A from current files"; spec rev 1.07). Release baseline commit `90dc7e1` (spec rev 1.08; revision history rows only): ERC 0 errors, 0 warnings; DRC 0 violations, 0 unconnected pads (reports 2026-12-05 10:32). P3-009 and gate P3 `DONE`. BOM rev-A released and its components ordered (DEC-129).
- Team inputs (ESC data and PWM rate, receiver lead, parts table and team tests) go with the handover (P0-022).
- Software team: HSE bypass, the IST8310 start at 0x0C and the tilt servo PWM rate (P2-005); notes in `AO-HORIZON_SW_NOTES_EN.md` rev 0.3 and `archive/AO-HORIZON_SW_CLOCK_NOTE_EN.md`.
- Project closed (human owner, 2026-12-18): Rev A boards assembled and bring-up passed; gate P4 `DONE` (spec rev 1.10). Handed over to the software and flight team: P0-022, P1-017, P2-005, P4-011, P4-016 and P4-017.
- Next: none for hardware.
