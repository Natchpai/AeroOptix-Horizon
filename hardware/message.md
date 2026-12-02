# Team Messages

## Open questions from hardware (2026-12-02)

1. **UBEC output ground (OPEN-021).** Is the UBEC output isolated from its input, or is its GND common with the battery GND? If it is common, part of the servo return current can flow through the flight controller GND to the power module connector (CN101) and back through the battery wiring. Please give the UBEC model, or check its datasheet.
