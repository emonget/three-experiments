# Canyon Demo
## Usage

Versions:

- `Legacy`:  `/ThreeExperiments/CanyonDemo/#LegacyVersion`
- `Original`: `/ThreeExperiments/CanyonDemo/#OriginalVersion?noeffects=1&lightmod=1&mincfg=1`
- `Ported`: `/ThreeExperiments/CanyonDemo/#PortedVersion`

Options:

- `noeffects`: disable effects
- `lightmod`:  use spotlight as dayLight
- `mincfg`: minimal daylight config

## Porting status

- [x] `Legacy version` launched from react

`Refactoring`

- [x] TS port + use ES6 standards
- [x] reorg split in files

`Porting`

xg lib decommissionning:
- [x] split XG lib 
- [x] switch to THREE lib
- [x] port missing lib UTF8Loader, CTMLoader
- [ ] improve daylight spotlight shadows 
- [ ] port all lights: probes, ambient, sky
- [ ] port cars + physics

`Bugfix`
- [x] light toggling
- [x] cam switch
- [] strange geom in terrain level
- [] UI glitches