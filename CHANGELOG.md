# Changelog

All notable changes to **Cyberpunk RED - Combat HUD** are documented here.
This project adheres to [Semantic Versioning](https://semver.org/).

## [1.0.1] - 2026-11-28

### Fixed
- An error in a HUD click, right-click or change (a failed roll or update) no longer goes unseen: the player gets a short notification, the console gets one entry with the details, and the HUD keeps working.

## [1.0.0 Combat Tools edition] - 2026-11-13

Forked from Cyberpunk RED - Combat HUD 1.1.3 by Vec97 as its own module, `cpr-combat-hud-ct`.

### Added
- World setting **Attacks from the HUD**: Nobody / GM only (default) / Everyone. Without it, the Attack and Damage buttons, the fire-mode toggles and the aimed-shot location are hidden and refused, so players attack through Pneuma's Combat Tools.

### Changed
- Module id, title, links and manifest point to the fork. It conflicts with the original HUD and with the CPR Combat HUD - Pneuma Combat Tools Bridge.

## [1.1.3] - 2026-07-08

### Changed
- **Stat tiles** now stack the label above the value (centered), so the number no longer sits cramped against the abbreviation - much easier to read at a glance. The bar was rebalanced (slightly wider stats/weapons, tighter vitals) so everything still fits on one row.

### Added
- Per-user visibility toggles for the vitals chips: **Show armor (SP)**, **Show Humanity**, **Show LUCK**, **Show Death Save** (all on by default). Turn off what you don't want to see to declutter the bar.

## [1.1.2] - 2026-07-04

### Fixed
- **Aimed shot location** is now carried into the attack confirmation dialog. Previously the location you picked in the HUD (e.g. Held Item, Leg) was ignored and the dialog always reset to Head.
- **Layout overflow** in the HUD bar: the vitals chips (armor / Humanity / LUCK / Death Save) no longer spill over the stats column, and a weapon's action buttons (fire modes / reload / ammo / ATK / DMG) stay inside the weapon row. The bar now packs onto a single row at 1280px-wide screens and wraps gracefully on narrower ones.

## [1.1.1] - 2026-07-04

### Added
- **Choose Target before attacking**: clicking Attack can now first enter a targeting mode - the cursor turns into a crosshair with a "Choose Target" label, and your next click on a token targets it before the roll (so the roll card and damage application key off that enemy). Right-click, Esc or clicking empty space cancels without rolling.
- New per-user setting **Choose target before attacking** with three modes: *Always ask* (default), *Only when nothing is targeted*, and *Off*.

## [1.0.0] - 2026-07-04

Initial public release.

### Added
- Persistent bottom combat HUD bar for the Cyberpunk RED - CORE system (Foundry VTT V12).
- **Identity**: portrait (opens the sheet), name, alias, roles and live wound state.
- **Hit points**: animated HP bar with -5/-1/+1/+5 buttons and direct entry; colour tracks the wound state.
- **Armor**: head/body SP and shield HP with one-click ablate/repair, synced to the sheet via the system's tracked-armor logic.
- **Vitals**: Humanity, LUCK (spend/regain), Death Save (click to roll, right-click to reset the penalty).
- **Stats**: all ten stats, one click rolls them through the system dialog (Ctrl-click skips the dialog).
- **Weapons**: equipped weapons incl. cyberware weapons and secondary-weapon upgrades, with Attack/Damage, reload, ammo swap and fire-mode toggles (Aimed / Autofire / Suppressive) plus an aimed-location selector.
- **Skills**: searchable flyout grouped by category with the full `STAT + level + mods` total; favourite skills via a star, shown in an expandable row inside the bar.
- **Role abilities** and **netrunner interface** flyout panels.
- **Combat**: roll initiative, current initiative display, and end turn (highlighted on your turn).
- **Weapon management** panel to cycle owned/carried/equipped without opening the sheet.
- Per-user client settings (enable, character fallback, scale, bottom offset) and a rebindable collapse keybind (`H`).
