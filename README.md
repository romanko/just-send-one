# JUST SEND ONE

**Could the Starship receiving propellant in a lunar refueling test scout Mars before the fleet leaves?**

[Launch the interactive mission](https://romanko.github.io/just-send-one/) · [Full film (3:15)](https://github.com/romanko/just-send-one/releases/download/v2.2/Just-Send-One-v2.2.mp4) · [Short film (2:19)](https://github.com/romanko/just-send-one/releases/download/v2.2/Just-Send-One-v2.2-X-139s.mp4) · [Offline HTML](https://github.com/romanko/just-send-one/releases/download/v2.2/Just-Send-One-v2.2.html)

[![Mission storyboard](review.jpg)](https://romanko.github.io/just-send-one/)

## Mission scenario

One ship carries a robot and three proposed relay spacecraft. The goal is to return data on cryogenic storage, communications, entry, relay deployment, landing and surface operations before the next departure.

| Scenario milestone | Date |
| --- | --- |
| Depart Earth orbit | May 31, 2027 |
| Reach Mars after 518 days | October 30, 2028 |
| Land near Korolev | November 1, 2028 |
| Proposed fleet departure | December 1, 2028 |

These are modeled dates and capabilities. SpaceX and NASA have not endorsed this independent proposal. The Artemis markers are illustrative. The 30-day interval would constrain what could be changed before fleet departure.

The 1,600 t target assumes 50 t already onboard and up to 150 t per transfer before 5% losses. Eleven tanker flights are required. Nine additional flights would suffice only if two full demonstration transfers were available without reducing lunar reserves.

[Engineering assumptions (Ukrainian)](engineering.md) · [Flight data (CSV)](docs/flight.csv) · [Chapters](docs/chapters.txt) · [Related project: Starship Tower Jets](https://romanko.github.io/starship-tower-jets/)

## Explore

Click the scene or press Space to pause and resume. Select a date on the bottom timeline. M opens the 22 chapters, Esc closes them, the arrow keys move one second and Shift plus an arrow moves a tenth of a second. F opens fullscreen.

To run locally, serve the docs directory with a static web server, for example `python3 -m http.server 8000 --directory docs`. The animation uses precomputed trajectories. The CSV contains simulation outputs, not flight telemetry.

Mars map by [Solar System Scope](https://www.solarsystemscope.com/textures/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), adapted for a shaded rotating globe.
