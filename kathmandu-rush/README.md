# Kathmandu Rush

Open the GitHub Pages site in a WebGL-enabled browser. On mobile, turn your phone sideways. Choose an event and tap **Race**.

For a quick first drive, pick **Hill sprint** and press **Race**. To drive the whole Ring Road, select **Full circuit**. Tap **Rivals** to switch any event to a solo time trial. **Route** highlights the selected section in yellow.

| Event | Course | Distance | Rivals |
|---|---|---:|---:|
| 01 · Hill sprint | Kalanki to Swayambhu | 2.42 km | 3 |
| 02 · Airport run | Chabahil to Koteshwor via Gaushala and the airport | 5.25 km | 4 |
| 03 · Patan rush | Koteshwor to Kalanki via Gwarko and Satdobato | 9.99 km | 5 |
| 04 · Full circuit | One clockwise lap from Kalanki | 27.36 km | 5 |
| 05 · Endurance | Two clockwise laps with separate lap times | 54.72 km | 6 |

## Traffic and landmarks

**Traffic On** adds green Sajha-style city buses, white-and-blue minibuses, taxis and motorcycles with helmeted riders. Select **Traffic** to cycle through On, Heavy and Off. Traffic travels in the racing direction and slows or changes lanes around obstacles. Choose **Time trial** and **Traffic Off** for a clear road without rivals. Fixed course obstacles remain active. A clean, close pass at speed earns up to seven units of nitro.

| Area | What to look for |
|---|---|
| Swayambhu | The three gilded figures at [Amideva Buddha Park](https://mapcarta.com/W1158356596) and the white dome of [Swayambhunath](https://whc.unesco.org/en/list/121) on the right |
| Gongabu | [New Bus Park](https://trade.ntb.gov.np/travel-essentials/transportation), with its terminal and parked coaches on the left |
| Gaushala | Gilded roofs inspired by the [Pashupatinath temple precinct](https://whc.unesco.org/en/list/121) on the left |
| Sinamangal | The gateway and tower of [Tribhuvan International Airport](https://caanepal.gov.np/storage/app/media/publication/airport%20profile%202020%20updated/airport%20profile%202023/TRIBHUVAN%20INTERNATIONAL%20AIRPORT.pdf) on the left |
| Lalitpur | The elevated [Gwarko crossing](https://www.en.meroauto.com/gwarko-overpass-officially-opened-for-vehicular-traffic/), with a longer ramp from Koteshwor and a shorter descent toward Satdobato |
| Kalanki | The illuminated [underpass](https://kathmandupost.com/valley/2018/08/18/kalanki-underpass-opens-for-public) just before the finish |

The 3D models are original interpretations. Some landmarks are brought closer to the roadway for visibility. The road profile, scenery, lane markings and traffic patterns are adjusted for racing. Traffic is simulated locally.

## Controls

| Action | Keyboard |
|---|---|
| Accelerate | W or ↑ |
| Brake | S or ↓ |
| Steer | A and D or ← and → |
| Drift | Hold Space while steering at speed |
| Nitro | Hold Shift or N |
| Switch between chase, wide and bumper cameras | C |
| Pause or resume | Esc or P |
| Toggle sound | M |

On mobile, hold your phone sideways. The menu and race stay in landscape even when portrait lock is enabled. Tapping **Race** requests fullscreen and landscape orientation where supported. The game rotates its own display on phones that keep the browser in portrait. The car accelerates automatically. Use your left thumb to steer and your right thumb for brake, drift and nitro.

## Taking the lead

The game assists with following the winding road. You control the racing line, speed, slides and overtakes. Watch the turn arrows, brake before tight bends and steer into the corner to counter the outward pull.

Cyan lightning bolts recharge nitro. Drifting through bends, passing obstacles closely, following a rival in its slipstream and jumping off the cyan ramps also build charge. Save your boost for an open stretch. Orange barricades cost more speed than cones.

Your best times are stored separately for each event, mode and traffic setting when your browser allows local storage. Moving the HTML file, switching browsers or using private browsing may change which records are available.

## The real road and the game

The circuit uses the clockwise carriageway of [Kathmandu Ring Road, NH39](https://www.openstreetmap.org/relation/15099646) from OpenStreetMap, with two-way segments where applicable. The course takes in Balaju, Gongabu, Maharajgunj, Chabahil, Gaushala, Koteshwor, Gwarko, Satdobato, Ekantakuna and Balkhu before returning to Kalanki.

The mapped route measured 27.40 km before smoothing. The game closes a roughly 19 m gap at Balaju and rounds the sharpest junctions. After resampling, the racing line measures 27.36 km. The [Kathmandu Post's report on the road widening](https://kathmandupost.com/national/2026/06/03/ring-road-widening-stuck-in-slow-lane-as-16km-remains-unfinished) describes the road as 27 km and identifies the widened southern section. The racing surface widens on the southern arc. [Nepal's Department of Roads](https://dor.gov.np/home/page/force/59#page=28) and [JICA's Koteshwor survey](https://openjicareport.jica.go.jp/pdf/12382388_01.pdf#page=136) provide junction context.

The elevation profile uses smoothed [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) with artistic grade adjustments at Kalanki and Gwarko. Buildings, the stupa, signs, street furniture and skyline are interpretations. Intersections use a continuous closed racing course. This map is for play only.

[Gameloft's control guide](https://gameloft.helpshift.com/hc/en/15-asphalt-legends/faq/4025-how-do-i-play-with-the-manual-drive-control-scheme/) and its [description of drift competition](https://www.en.gameloft.com/newsroom/asphalt-legends-touge-masters-summer-season-update-52) informed the arcade pacing and handling. Kathmandu Rush has original cars, artwork, events, audio and interface.

## Credits

- Route data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), adapted under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The adapted road sample data are included in game.js.
- Terrain Tiles accessed December 16, 2026 from the [AWS Open Data Registry](https://registry.opendata.aws/terrain-tiles/). Global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey. [Terrain data credits](https://github.com/tilezen/joerd/blob/master/docs/attribution.md).
- [Three.js](https://threejs.org/) r160 under the MIT License. [Barlow and Barlow Condensed](https://github.com/jpt/barlow) under the SIL Open Font License. The full notices are in game.js.
- The menu, distant landscape, storefront textures and asphalt texture were made using the built-in image generator. The race scene, cars and obstacles are generated in 3D during play.

