# Changelog

All notable changes to this project are documented here. Format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [2.4.0] - 2026-12-16

### Added

- **A Configure form inside Home Assistant.** Settings → Devices & services
  → Live Dashboard → Configure now opens a menu instead of the four sidebar
  fields alone: Appearance (style, language), Rooms, Home (alarm, weather,
  people, house modes, hidden sections), Energy, Cameras, Weather station,
  Advanced (hidden entities) and the sidebar panel. Pickers list only the
  right kind of entity, each item saves on its own, and an empty field means
  "automatic". The form stores only the fields you change, in the
  configuration the dashboard's JSON editor already writes, and shows the
  values your `live_dashboard_config.js` sets once an administrator has
  opened the dashboard. Vehicle, appliances, room icons and quick actions
  stay in the JSON editor or the file for now.
- **Two new dashboard styles, Swiss and Glass**, next to the current one
  (now called Classic). Same layout, sizes and touch targets; different
  colours, corners, shadows and type, each with a day and a night version.
  Swiss is square and flat, with white planes, strong type and a red signal
  colour; Glass has frosted panels over a soft colour field and rounder
  corners. Pick one with `style: 'swiss'` or `style: 'glass'` in the config,
  or try it on one device with `&style=…` in the page URL. Energy colours
  keep their roles in every style: one family for the sun, one for the grid.

### Changed

- The sidebar fields (title, icon, path, admin only) moved under
  Configure → **Sidebar panel**. After updating, restart Home Assistant once
  so the new form loads.
- **A configuration stored in Home Assistant now goes over
  `live_dashboard_config.js` key by key** (one level deep for blocks like
  `energy` or `cameras`) instead of replacing it whole: anything it doesn't
  set still comes from the file. Before, saving a single field would have
  dropped everything else the file set.
- Every corner in the pages now follows the style's variables, and the
  styles other than Classic live in their own `themes.css`. Classic looks
  exactly as before.

### Fixed

- **Room cleaning on Ecovacs robots that reject Home Assistant's
  `clean_area`.** On DEEBOT T50/T80-class models HA sends room cleaning as
  `clean_V2` with `spotArea`, which the Ecovacs cloud refuses with code
  20011 "unknown type" (home-assistant/core#165933), so "Clean N rooms" and
  "Clean this room" did nothing. For Ecovacs robots the dashboard now sends
  the `freeClean` form those models accept (`1,<room>` per room), built from
  HA's own room mapping. Other robots still use `vacuum.clean_area`. To be
  removed once DeebotUniverse/client.py#1982 is released in HA.

## [2.3.1] - 2026-12-10

### Added

- Demo: new scenario `?demo&scenario=tablet`, the demo house with a single
  camera and a couple of things on, the way most installs look: the wide
  home then fits a 10.9" tablet (1180×820) with the Robot card in view.

### Fixed

- **The rooms scroll inside their column again on the wide home.** The
  home grid grew to the height of every room, so with more rooms than fit
  the whole page scrolled, the left and right columns stretched with empty
  space, and cards at the bottom of the right column (the Robot card) went
  below the screen. The grid now takes the screen's height and the room list
  scrolls on its own, as it was meant to. Short screens (under 700 px) keep
  scrolling the whole page as before.
- The robot sheet said "Clean 1 rooms" with one room picked; it now says
  "Clean 1 room" ("Pulisci 1 stanza").

## [2.3.0] - 2026-12-10

### Added

- **Robot vacuums, on any model.** A "Robot" card in the Casa column (the
  Casa tab on mobile) appears when Home Assistant has a vacuum, with its
  status, battery and the Start/Pause and Dock buttons; it can be reordered
  and hidden in Settings → Sections like the other cards. Tapping it opens
  a sheet with the controls the robot declares (start, pause, stop, dock,
  locate) and up to three tabs, each shown only when the robot has
  something for it:
  - **Rooms:** the rooms mapped in Home Assistant's "Map vacuum segments to
    areas" (2026.3+, supported by Matter, Ecovacs, Roborock and others),
    with the dashboard's own room icons; pick some and clean them with
    `vacuum.clean_area`.
  - **Modes:** suction power, plus the robot's own select and number
    settings (work mode, water level, auto-empty frequency…).
  - **Maintenance:** last clean (area and duration), consumables with their
    remaining life (highlighted at 10% or less) and the dock's actions
    (empty, wash mop, dry mop…).
  Battery, consumables, dock state and settings are found on the robot's
  device by device class, translation key and entity type, so nothing needs
  configuring; whatever a model doesn't expose simply isn't shown. Common
  option values are translated (Quiet → Silenziosa, Vacuum and mop → Aspira
  e lava…).
- **"Clean this room"** in the panel of every room mapped to a robot.

### Changed

- **The wide home fits a 10.9" tablet without scrolling.** On an iPad Air
  in landscape (1180×820) the right column ran about 265 px past the
  screen. Nothing was made smaller; things moved:
  - the alarm sits on top of the left column ("Things on now" grows to fit
    what's below it). With the left column hidden, it goes back into the
    ordered sections on the right;
  - on camera installs the Solar card no longer carries the hourly strip:
    it moves to the Energy tab, under "Last 24 hours" (installs without
    cameras keep it in the card, where there is room);
  - the Robot card is a single row (name, status, battery, Start); the full
    controls are one tap away in its sheet.
  Measured on a real install at 1180×820: all three columns end at 798 px.
  The mobile layout is unchanged.
- A robot's own sensors, buttons and settings are no longer listed as
  sensors of the room its dock is in: they live in the robot's sheet. The
  robot's row in that room shows its translated status ("Docked") instead
  of Home Assistant's raw state.

### Added (demo)

- Demo: the robot vacuum now has a battery, dock state and actions,
  consumables, modes and a room mapping, so the Robot card and sheet can be
  tried without a real robot.
- Demo: new scenario `?demo&scenario=child-devices`, a two-channel plug
  registered the way Home Assistant 2026.12 does it (a main device in the
  kitchen, one child device per channel with no area of its own), to see
  the 2.2.1 fix without real hardware.

## [2.2.1] - 2026-12-10

### Fixed

- **Home Assistant 2026.12 child devices: their entities stay in their
  room.** 2026.12 gives each outlet or channel of a multi-part device
  (Matter, ZHA, HomeKit Device, UniFi Network) a device of its own, linked
  to the main one by `parent_device_id`. A child device with no area of its
  own comes back from the device registry with `area_id: null`, and Home
  Assistant uses its parent's area instead. The dashboard didn't, so the
  entities moved onto those child devices left their room and showed up in
  Diagnostica as "No area assigned". Room discovery, cameras and
  `resolveEntityArea` now walk up to the parent the same way, and a child
  device is no longer reported as an orphan in the duplicate-device check.

### Added

- Demo: new scenario `?demo&scenario=garden`, a Garden Irrigation 2.x
  install with two zones ("Prato" needs water, "Orto" doesn't, with rain
  forecast) and no irrigation config, so the zones are found on their own.
  The 5/10/15 min buttons work: recording a watering lowers the zone's
  deficit, recommended minutes and dryness the way the integration would.
  Scenarios can now add entities and devices, not just patch them.

## [2.2.0] - 2026-11-27

### Added

- **Garden Irrigation 2.x, with nothing to configure.** Without
  `irrigation.zones` in the config, the Irrigation tab finds the zones of
  the [Garden Irrigation](https://github.com/mbonny95/ha-garden-irrigation)
  integration (2.0 or later) by its entities' translation keys, not their
  names. Per zone: the advice from `needs_irrigation` and its reasons
  ("No need to water · deficit 8 of 20 mm"), recommended minutes and the
  integration's warnings (rain forecast, soil sensor wet/dry, watered
  recently, weekly cap), soil moisture from the linked sensor with its
  48-hour trend, deficit, mm of the last 7 days and last watering. The
  5/10/15 min buttons record a manual watering with
  `garden_irrigation.record_irrigation`. Yesterday's ET₀ and rain show with
  the weather data. Explicit `irrigation.zones` still take precedence.

- Demo: new scenario `?demo&scenario=tv-on`, a TV that reports plain `on`
  with nothing about what's on screen (the way Samsung's integration does),
  to try the 2.1.1 fix without real hardware.

## [2.1.1] - 2026-11-19

### Fixed

- **A TV that is on now shows up in "Things on now" and lights up its
  room.** Only the `playing` state counted, but Samsung and Philips TVs
  report `on` (and `idle`, `paused`) and never `playing`, so a TV switched
  on stayed invisible. A media player now counts as on in any state but
  `off`, `standby`, `unavailable` and `unknown`. The line under its name
  shows what HA knows it's showing (title — a Philips puts the channel
  there —, app or source), otherwise "on"; the room panel no longer shows
  the raw state (`on`, `idle`) as text.
- **The room card summary puts what's on first.** It has room for two
  bits, and lights and covers always came first, so "TV on" (or a running
  plug) was cut off in a room with both. Lights on, running plugs, a TV and
  the vacuum now come before "lights off" and cover positions.

## [2.1.0] - 2026-11-18

Resolves [issue #3](https://github.com/mbonny95/live_dashboard/issues/3)
(thanks to @giovitv for the report): a hideable left column, the "Auto" tab
renamed "Veicolo", and temperature/humidity history.

### Added

- **The "Things on now" and "Quick actions" cards can be hidden**, from
  Settings → Sections (or `modules.hide: ['onNow', 'quickActions']` in the
  config). They are two independent switches. On desktop, with both hidden,
  the left column goes away: the home screen drops to two columns and the
  rooms are laid out three across instead of two. On mobile the same
  switches hide the same cards on the Home tab (there, the quick actions
  are the covers up/down buttons). The same rules as the other sections
  apply: a per-user choice, and "Save the panel choices for everyone" for
  admins. ([#3](https://github.com/mbonny95/live_dashboard/issues/3))
- **Sensor history.** Tapping a reading in a room panel (temperature,
  humidity, any numeric sensor) or a weather station reading opens a sheet
  with its chart: **24 hours** from Home Assistant's History, **7 days**
  from long-term statistics (hourly averages with a min–max band), which
  are kept even after the Recorder purge. A sensor without statistics falls
  back to History, and the sheet says so. Min, average and max under the
  chart; an empty period and errors are written in the sheet. A small chart
  icon marks the readings that can be opened. On desktop the sheet opens in
  the middle, on mobile from the bottom.
  ([#3](https://github.com/mbonny95/live_dashboard/issues/3))
  - `panel.js`: the bridge to HA now also accepts
    `history/history_during_period` and `recorder/statistics_during_period`,
    read-only and with the user's own permissions.
  - Demo: the weather station now has outdoor temperature and humidity, and
    the history shows a daily curve.

### Changed

- The Italian "Auto" tab is now called **"Veicolo"**: "Auto" read as
  "automatic". ([#3](https://github.com/mbonny95/live_dashboard/issues/3))

### Fixed

- **Mobile bottom bar: labels no longer overlap.** With every tab on,
  "Sorveglianza" and "Irrigazione" overflowed their space and ran into the
  neighbouring tabs. Each tab is now as wide as its label, never less than
  44 px: at 375 px everything fits. On narrower phones long labels are
  shortened with an ellipsis, and at 320 px the bar scrolls sideways instead
  of running off the screen.

## [2.0.0] - 2026-11-11

1.9 was never published: its changes (the later sections below) ship
directly with 2.0, together with the "major" work.

### Added — shared configuration in Home Assistant

- **The configuration can live inside Home Assistant**, the same for every
  user and device, instead of only in the `live_dashboard_config.js` file.
  New Settings → **Configuration** tab (integration only), for admins:
  - **Import the file into Home Assistant**;
  - **Save the panel choices for everyone**: the hidden rooms, entities and
    cameras and the orders chosen in the panel, which until now applied
    only to whoever chose them, become everyone's (same logic as "Export as
    config.js");
  - **Edit the JSON**, validated before saving;
  - **Back to the file**, with confirmation.
- **A configuration in HA takes precedence**; the file stays as a fallback
  and for manual installs. Diagnostica → Config says where it comes from
  and who saved it when. Non-admins see it read-only.
- Integration: stored in `.storage/live_dashboard.config`, WebSocket
  commands `live_dashboard/config/get` (everyone) and
  `live_dashboard/config/set` (admins only, a JSON object up to 256 KB).

### Added — integration icon

- A `brand/` folder in the integration (icon and logo, also in 2x): the
  icon shows in Home Assistant when adding the integration and on the
  integrations page.

### Added — migration bridge from 1.x

- **Updating the old HACS Dashboard entry to 2.0 doesn't leave you with a
  black screen.** The zip has a bridging `panel.js` and two redirect pages
  at its root: the dashboard keeps working with the old `panel_custom`
  block, even on tablets that still have 1.x's `panel.js` cached. Tested by
  extracting the real zip into a test folder on a real install.
- **A notice in the dashboard** for those installs ("Switch to the Live
  Dashboard integration", with "How to" and "Later", dismissed per user), and
  Diagnostica → Environment lists them as "HACS Dashboard 1.x — switch to
  the integration". Manual installs in `www/` see no notice: they stay
  supported.
- **A notice in Repairs** if, with the integration active, the old 1.x
  Dashboard is still installed.
- `scripts/build_release.sh`: a single script builds the zip, used by the
  release workflow and locally.

### Fixed

- The Settings tabs wrap instead of running out of the panel: with the
  fifth tab, "Diagnostica", it went past the edge.
- Desktop room panel: the light status ("80% brightness", "off") was
  written in Italian even with the dashboard in English; it now uses the
  same translations as mobile.

### Breaking — installed as a Home Assistant integration

- **Live Dashboard is now an integration** (`custom_components/live_dashboard`),
  HACS category **Integration** instead of Dashboard. It serves the
  dashboard files from `/live_dashboard/` and registers the panel in the
  sidebar: no more `panel_custom` block in `configuration.yaml`, no `?v=`
  to bump by hand on every version, no more black screen from a `name:`
  that doesn't match the folder name. It's added from Settings → Devices &
  services; title, icon, path and "admins only" are chosen there and can be
  changed from the options without reinstalling.
- **1.x users reinstall once**: HACS can't change a repository's category.
  Remove the Dashboard from HACS, remove the `live_dashboard-panel`
  `panel_custom` block, add the repository as an Integration, restart, add
  the integration (README → "Upgrading from 1.x"). The configuration in
  `config/www/live_dashboard_config.js` doesn't change.
- **If the old block is still there**, the integration doesn't fight it for
  `/casa`: it says so in the setup form and in Settings → Repairs, with
  what to remove. Same notice in Repairs if the dashboard files are
  missing.
- **Manual installation stays** (copy `public/` into `www/` + a
  `panel_custom` block), with the same features as always.
- Diagnostica → Environment → **"Installation"**: integration or manual
  `panel_custom`.
- Minimum requirement: Home Assistant **2024.11**.
- Release and CI: the zip contains the integration with the dashboard in
  `www/`, and the workflow checks that the manifest version matches the
  tag; hassfest and the HACS check run on every push. 38 Node tests.
- Verified on a real install (HA 2026.11.1): integration loaded, panel
  served from `/live_dashboard/`, differential push and local React active,
  options-form errors correct for a path already in use and for an invalid
  one.

### Added — camera live view over WebRTC

- **The live view opens in about a second.** When Home Assistant offers
  WebRTC for a camera (HA's built-in go2rtc, or the camera's own
  integration), the dashboard uses it as the first layer: it's the same
  path as HA's camera card. Measured on a real camera (Imou, HEVC
  2560×1440): first frame in **1.0 s** on the tablet and **0.76 s** on the
  phone, against **~12 s** with HLS, which has to start the stream and
  build segments first. "Preload stream" no longer needs to stay on for a
  fast start.
- **The same handshake as HA's frontend** (2026.11): client configuration,
  receive-only peer connection, offer through the `camera/webrtc/offer`
  subscription, ICE candidates in both directions. The video stays muted,
  as since 1.9.
- **If WebRTC doesn't work, it falls back to HLS on its own**: an error
  from HA, a failed ICE connection or no frame within 12 seconds → hls.js,
  native HLS, stills, as before. Diagnostica → Cameras says which layer is
  active and, after a fallback, from which one and why (tested by forcing
  an error on the real camera: "hls.js · fell back after WebRTC").
- **The bridge to Home Assistant now handles subscriptions**, not just
  request/response: `panel.js` forwards HA's events to the iframe as they
  arrive. Explicitly limited to the camera WebRTC commands; open
  subscriptions are closed when the page reloads or the panel closes.
- A test simulates the whole handshake (candidates held until the session,
  answer, error, fallback, close): 33 tests in all.

### Changed — one code core for desktop and mobile

- **The dashboard's logic now exists only once**, in
  `public/casa-core.js`. Up to 1.x, `dash_neumo.html` (wall tablet) and
  `dash_neumo_mobile.html` (phone) each had a full copy: 85 of 86 methods
  identical, plus ~800 identical lines inside `renderVals()`. Every fix had
  to be made twice (1.9's cameras are the example), and the two copies
  already had diverging comments. The pages now hold only their own layout:
  template, initial `state` and their own `renderVals()`, which assembles
  the shared blocks (`vmSettingsDiag`, `vmAlarm`, `vmCameraDetail`,
  `vmEnergyRing`, `vmHourlyStrip`, `vmEnergyEmpty`, `vmLiveConsumption`).
  The pages go from 4,580/3,677 lines to 2,643/2,124; `casa-core.js` is
  ~2,100 lines.
- **No visible change, verified.** The output of `renderVals()` was
  compared before/after every step across 378 combinations (9 demo
  scenarios × 2 layouts × 21 interface states): identical. The only
  difference, intended and without effect, is one extra field
  (`thumbColor`) in the mobile settings room rows, which the mobile
  template doesn't use.
- **Page updates reach tablets without restarting Home Assistant.**
  `panel.js` reads the version from `version.json` (bypassing the 31-day
  cache HA uses for `/local/`) and uses it as the iframe's `?v=`: after this
  update there's no need to change `module_url` or restart HA on every
  version, except when `panel.js` itself changes.
- **`support.js` is treated as a frozen dependency**: its source
  (`dc-runtime/`) isn't in the repo, so it isn't edited and a test pins its
  hash, as for the files in `vendor/`.
- **Tests**: 32 in all, including unit tests on functions that used to live
  inside the pages and couldn't be reached from Node (W/kW normalisation,
  derived consumption with the battery sign convention, smart plugs, alarm
  PIN rules and keypad), and a test that stops a page from redefining a
  method already in the shared core.

### From 1.9 (never published)

The "works without internet, and asks for the code" release. Everything the
dashboard loads at startup now comes from the installation itself, alarm
panels with a PIN can be operated from the dashboard, and irrigation has a
safety net that runs inside Home Assistant.

### Fixed

- **The dashboard needed internet to start, without saying so.**
  `support.js` downloaded React 18.3.1 from `unpkg.com` on every load: a
  Home Assistant without internet access, a network that blocks CDNs or an
  unpkg outage risked a blank screen, with no message on the tablet. The
  README said "no dependencies". `react` and `react-dom` are now in
  `public/vendor/` (~140 KB, MIT licence included), loaded with two
  `<script>` tags before `support.js`: the runtime finds `window.React`
  already there and skips the download. The files are **byte-for-byte
  identical** to unpkg's: the SHA-384 matches the SRI already pinned in
  `support.js`, and a test re-checks it. If `vendor/` is missing (a
  half-done manual copy), the CDN stays as a fallback.
- **Fonts from Google Fonts.** Caprasimo and Figtree are now in
  `public/vendor/fonts/` (woff2, OFL licence, ~53 KB in all). Figtree is
  variable: one file per subset covers every weight used, including the
  500 the browser used to fake. Verified in the field: zero requests
  outside the installation at startup.
- **Every state update copied all of `hass.states` into the iframe.**
  `panel.js` sent a full copy of every entity every 600 ms (on a real
  install: 666 entities, ~175 KB per message) and the dashboard redrew even
  when the update concerned an entity it doesn't show. After the first
  snapshot only what changed is sent now (`casa:hass-states-delta`): Home
  Assistant replaces an entity's object when it changes, so comparing
  references is enough. An update that changes nothing sends nothing.
  Measured on the same install: 30 seconds, 4 messages, 13 entities,
  ~14 KB. A full snapshot is still re-sent every 5 minutes and on every
  iframe reload, as a safety net.
- **The camera live view was never really live (since 1.5.4).** Tested on
  a real camera (Imou, HEVC 2560×1440):
  - the stream restarted from scratch on every render (the countdown does
    one per second): 14 reloads in 10 seconds, playback never past 0.45 s.
    The cause was a new `ref` callback on every render that reset `src`.
    Each stream now has a stable callback and touches nothing unless
    something changed;
  - the camera's audio played loudly from the tablet: React didn't apply
    the template's `muted` attribute. The video is now really muted;
  - the fast-stills layer showed no frame on slow cameras (one still =
    8.5 s on the one tested): the URL changed every 400 ms and on every
    render, cancelling every load. The next frame is now requested only
    once the previous one has arrived, loaded off-screen and then swapped
    in. Same test: first image after 2 s, then one every 2–3 s.
    `_bindAttr` no longer rewrites an attribute with the same value, which
    restarted the load of any `<img>`;
  - layer order: hls.js first wherever Media Source exists, native HLS
    only where hls.js doesn't run (iOS before 17.1). Chrome answers "maybe"
    to `canPlayType` for HLS but its native player is the least
    predictable; it's the same choice as Home Assistant's frontend;
  - if a layer fails while running (a fatal hls.js error, a `<video>`
    error) it drops to the next one — hls.js, native HLS, stills — instead
    of staying on a black box labelled "Live". Diagnostica → Cameras says
    which layer it fell back from and why;
  - the badge says "Connecting…" until the video actually starts (Home
    Assistant can take 10–15 s to start a stream) and "Live" only after.

### Added

- **PIN pad for the alarm.** A panel declaring `code_format` used to show
  only the note "use the Home Assistant app". Now every arm/disarm opens a
  keypad (64 px keys) for `code_format: number`, or a password field with
  the system keyboard for alphanumeric codes. The keypad stays open until
  Home Assistant answers: with a wrong code it clears the digits and says
  "Code not accepted", besides the toast. The code is never stored, logged
  in Diagnostica → Recent actions, or included in "Copy diagnostics". New
  demo scenario `?demo&scenario=alarm-pin` (code `1234`).
- **"Irrigation safety close" blueprint.** In
  `blueprints/automation/live_dashboard/`, importable with one click from
  the README: it closes valves left open past a maximum time (20 minutes by
  default), whoever opened them, plus those still open when Home Assistant
  restarts. It covers the limit stated in 1.8.1: with zero dashboards open
  the timed close didn't run. It handles both `switch.*` and `valve.*`.
  Validated on a real install (blueprint loaded by HA, triggers and actions
  valid for `validate_config`).
- **`hls.js` 1.7.4 included** (`vendor/hls.light.min.js`, ~390 KB,
  Apache-2.0), loaded only when a camera's live view opens, on every
  browser with Media Source (all except iOS before 17.1). Before, that
  layer of the live view was written but always inactive, and those users
  got at most the fast stills. The file is identical to the npm package's
  (registry sha512 integrity verified). Tested on a real camera, desktop
  and mobile: continuous playback, muted.
- **Diagnostica → Environment → "React runtime"**: "bundled with the
  dashboard" or "from CDN (unpkg) — vendor/ missing, needs internet".
- **Tests and CI.** 20 tests with Node's test runner, no dependencies
  (`node --test 'tests/*.test.mjs'`): section order, visibility, smart
  plugs, Matter duplicates, `discoverRooms` discard reasons, integrity of
  the files in `vendor/`, no external resources in the pages, the same keys
  in `it.js` and `en.js`, `VERSION` aligned with the CHANGELOG. New
  workflow `.github/workflows/test.yml` on push and pull request.

### Notes

- 1.5.4's open question about `hls.js` assumed it would be "the first
  third-party runtime dependency". It wasn't: React already was, from a
  CDN. With `vendor/` and the integrity test the decision became simple:
  it's included, and loads only when needed.
- `public/vendor/README.md` lists every bundled file with version, licence
  and hash.

## [1.8.1] - 2026-09-22

A patch that came from an issue: "the irrigation buttons and the climate row
don't respond, zero errors in the console, Home Assistant is reachable". The
cause wasn't a bug in the tap → HA service path (which was intact), but the
fact that nothing in this project ever looked at the outcome of that path.

### Fixed

- **`call()` is no longer silent fire-and-forget.** Every service call now
  goes through a single point that records its outcome (`ok`/`error`/
  `timeout`) and duration in a session ring buffer (last 20), shown in
  Diagnostica → **Recent actions** — the section to paste into an issue
  from now on. An error or a timeout also shows a toast at the bottom, with
  the entity name and the reason; a success doesn't, since you already see
  it from the state changing. `call()` never rejects the promise it
  returns, so it stays safe to call without `await`, as most of the code
  already did.
- **A timeout is recognised by a code, not a string.** The 15 s timeout in
  `ha-backend-panel.js` marks the error with `.code = 'timeout'`, no longer
  just an Italian message to match by hand.
- **Irrigation duration buttons could be tapped a second time before the
  first tap had an outcome.** They now stay visibly pressed from the tap
  to the outcome and ignore a second tap meanwhile.
- **The climate row in the room panel looked like a button and never was
  one.** Its raised shadow is gone: it stays a flat row, same text, same
  height, no hand cursor.

### Added

- **Irrigation state comes from the valve, not the button.** Valve `on` →
  the three duration buttons become "Running · N min" + **Stop**; closed,
  the buttons come back. This applies only to zones with `valve` — `buttons`
  zones (input_button) stay as always, because this dashboard has no way to
  know when they finish.
- **The timed close no longer depends only on a `setTimeout` in the tab
  that started it.** The deadline is saved to `frontend/user_data` (or
  `localStorage` in demo) and checked every 15 s by whichever client is
  open, plus once on open — so reloading the page, closing the tab or
  switching from phone to tablet doesn't leave the valve open. The original
  `setTimeout` stays as the fast path while the tab is still alive. **It is
  not enough with zero dashboards open**: the README now says so
  explicitly, with `buttons` + an automation (or the valve's own timer) as
  the guaranteed alternative on the HA side.
- **Diagnostica → Irrigation**: for each zone with an active or just-expired
  deadline, "close scheduled at HH:MM" or "expired, closed at HH:MM".
- **Diagnostica → Environment**: new row `embed_iframe (panel_custom)` — how
  panel.js itself sees its own `panel_custom` configuration, not just how
  dash_neumo.html sees its own iframe (already shown).
- Demo: new scenario `?demo&scenario=call-timeout` — every `switch.*` call
  times out with the same `.code` as the real 15 s timeout, to try the
  toast / ring buffer / pressed-button path without waiting a real 15
  seconds or having real hardware.

## [1.8.0] - 2026-09-14

### Added

- **Hourly history in the ring.** Under the energy ring of the Solar card
  (in the wide layout and in the compact one used by installs with
  cameras), inside the usual neumorphic inset, a strip of 24 stacked bars —
  one per hour over the last 24 — with the same grammar as the ring, just
  linear instead of radial: sage at the bottom (self-consumption),
  terracotta above (grid import), light sage on top (export, only in hours
  when the roof produced more than the house used). Data comes from the
  hourly statistics already in Home Assistant
  (`recorder/statistics_during_period`, period `hour`) on the same
  `statistic_id`s as the energy source already configured — no new
  entities, no `recorder` changes. One call when the view opens, reloaded
  when the hour changes, never on every state refresh. When statistics are
  missing or empty the card stays exactly as before — no placeholder, no
  error — and the reason shows up in Diagnostica → Energy ring → Hourly
  strip (1.7.1 could already explain entities missing from rooms; now it
  can explain this too). Partial history (under 24 hours) shows only the
  hours that exist, right-aligned, without padding with zeros. A grid-only
  install (no solar) still shows the strip, all terracotta.
- **Real position on covers.** The cover card in the room panel uses its
  position as the background: a striped band (the same terracotta as the
  energy grammar) comes down from the top for the closed fraction — at 62%
  open the band covers 38% of the card, with a 2 px edge where it stops.
  The position slider is unchanged (same place, same release behaviour,
  same buttons): the band is read-only, no extra interactive surface, same
  touch targets as before (checked: 44×44 px, same count). Fully open
  cover: no band and no leftover edge. Cover without `current_position`:
  no band, card unchanged — never a made-up position in place of none.
  While dragging, the band follows the slider's optimistic value, not the
  confirmed one, so it doesn't jump on release. The room card in the home
  grid stays as always (text only, no band) — a control there would be
  ambiguous with the tap that opens the room.

## [1.7.1] - 2026-09-14

### Compatibility with Home Assistant 2026.9.0

No change needed in the dashboard: the state attributes it reads
(`friendly_name`, `device_class`, `media_title`, `entity_picture`) are
unchanged. The removal of `battery_level` doesn't affect it — battery values
are configured as sensor ids, not as attributes.

**Watch out for Matter devices after the update.** On some installations
2026.9.0 re-registers Matter devices as new ones: the same physical device
shows up twice, and the entities that respond to commands move to the new
copy, which is created **without an area** and with the factory name. The
original entities stay orphaned with the name and area you had chosen.

Because the dashboard groups by area, devices that ended up on the area-less
copy **disappear from the rooms**. Case observed: 12 SwitchBot Relay Switch
2PM covers gone all at once.

How to fix it, for each device:

1. Settings → Devices → Matter, open the copy that **has the controls**
   (open/close, on/off) — not the one with only diagnostic entities.
2. Assign the area and rename it. Accept the proposed entity renaming.
3. Check that the controls act on the physical device.
4. Delete the leftover orphaned entity (the one without a device).

The two copies are matched by **serial number**, not by name: the name is
exactly what differs.

From this version the **Diagnostica** section of the settings panel reports
the case on its own, listing the devices with a duplicated serial and which
area to reassign.

### Added

- **Diagnostica now says why an entity doesn't show up.** Found on a real
  install after updating Home Assistant core to **2026.9.0**: 12 SwitchBot
  Relay Switch 2PM covers, connected via Matter, vanished from the
  dashboard with no message anywhere. The cause — Matter had re-registered
  every relay as a second device with the same serial number, a factory
  name, and no area; the working `cover` entities migrated to that new,
  area-less device, while the old device (with the user's area and name)
  kept only its diagnostic entities. `discoverRooms` already discarded the
  now-invisible covers correctly — for someone on a wall tablet or the
  companion app, with no console, that discard was invisible too. This
  release doesn't change what discovery keeps or drops (v1.7.1 is
  observability, not a new filter): every discard point now logs *why* —
  no area assigned, an unrecognized area, no live state, already claimed by
  another module (energy/irrigation/cameras/...), disabled or hidden in HA,
  a diagnostic/config entity, an empty room, or a YAML-defined entity HA
  refuses to delete ("does not have a unique ID"). Settings → Diagnostica
  gained a closed-by-default "N entities not shown" section,
  grouped by reason and sorted by how actionable the reason is — "No area
  assigned" first, not whichever group happens to be biggest (that's
  almost always "Diagnostic entity", the least interesting one). Two
  devices sharing a serial number where only one has an area — the exact
  2026.9.0/Matter case above — get their own warning at the top, naming
  both devices and which area to reassign. The demo (`?demo`, from
  `file://`) reproduces the bug directly, no real installation required:
  one cover with no area behind a duplicated device, alongside the
  existing `sensor.router_wifi_rssi` diagnostic-category entity.

## [1.7.0] - 2026-08-27

### Added

- **Home section order.** The Casa home screen's Alarm/Energy/Surveillance
  cards can now be reordered — one linear order shared by desktop (which
  card fills column 3 first) and mobile (the Casa tab's stack), so a
  solar-heavy install can put Energy first and a camera-heavy one can put
  Surveillance first, without the two formats ever disagreeing about which
  order is "current". Settings → Rooms gained a "Home section order" list
  right below the room list, with 44px up/down arrows per row (no
  drag-and-drop — this panel already scrolls, and a long-press-to-drag
  gesture would collide with the long-press-to-hide gesture fixed in
  v1.5.2) and a confirm-gated "Reset to default order". A hidden section
  (Energy/Surveillance can be hidden from the existing "Sections" toggles;
  Alarm shows only when an alarm entity exists) stays in the order list,
  greyed, still movable — hiding and later re-showing a section returns it
  to wherever it was left, not to the end. `config.js`'s new
  `sections.order` sets an installation default; each user's own choice
  from the panel overrides it, same hierarchy as `rooms.order`. A section
  a saved order doesn't mention — the common case once a future release
  adds a fourth one — is fused in next to its default neighbours rather
  than appended at the end, so reordering today doesn't strand that section
  out of sight later; an id a saved order mentions that no longer exists is
  dropped silently. Rooms, onNow/quick actions, and desktop's column
  layout itself are unchanged and out of scope for this release.

## [1.6.0] - 2026-08-27

### Added

- **House consumption, derived automatically.** The one remaining manual
  step in the whole setup — hand-writing a `template sensor` in
  `configuration.yaml` just to add production + grid-import − grid-export
  together — is gone. Leave `config.energy.consumption` unset and, whenever
  production/gridImport/gridExport all resolve, the instantaneous "house
  consumption" tile computes itself from them (plus battery charge/discharge
  power, when configured); an explicit sensor still always wins. Any of the
  three missing and it shows an honest "—" rather than a number from an
  incomplete sum — never a partial derivation quietly passed off as the real
  thing. The derived value declares itself everywhere it appears
  ("House consumption now · calculated", "kWh calculated" at the ring's
  center) rather than being indistinguishable from a measured sensor.
  Battery sign handling: two separate always-positive charge/discharge
  sensors need no configuration at all; a single signed sensor defaults to
  positive-means-charging, with an explicit toggle in Settings → Energy
  (live-updating derived value shown right below it) for installs where
  that's backwards. Getting the sign wrong is self-diagnosing rather than
  silently wrong: a rolling few-minutes window watches for the derived value
  coming out negative more often than not, and when it does, Settings →
  Energy raises a named verdict with a one-tap invert — never a bare
  negative "consumption" number on screen in the meantime. See README's
  "House consumption, derived automatically" section and
  `TROUBLESHOOTING.md`.
- **Self-explanatory empty states, three cases instead of one silent
  blank.** (a) Rooms discovery finding nothing at all now shows a
  "Go to Areas" card regardless of *why* it's empty — widened from the old
  check (literally zero areas in the registry) to the actually-common cause
  (areas exist, entities were just never assigned to one). (b) A configured
  energy role pointing at an entity ID that no longer exists (the `missing`
  demo scenario's exact case — a sensor renamed by an integration update,
  the rest of the install still fine) now names the missing ID directly and
  links to the exact Settings → Energy row, instead of quietly rendering an
  unexplained ring full of dashes. (c) A module the user hid on purpose from
  the Settings visibility panel (v1.5.0) stays hidden with nothing shown at
  all — confirmed as already-correct behavior, not something this pass
  needed to add. Reproduce case (b) on demand with `?demo&scenario=missing`;
  case (a) has no demo scenario of its own — the demo backend's entities are
  all pre-assigned to areas, so there's no data patch that reproduces it
  there.
- **Seven forceable data scenarios in demo mode**
  (`?demo&scenario=export|import|night|partial|missing|odd-units`, plus
  `default`), each a pure data patch to `SEED`/`DEMO_CONFIG` in
  `ha-backend-demo.js` applied before the backend connects — no branching
  added anywhere else, so what runs under a scenario is exactly the code a
  real installation runs. A thin, deliberately non-neumorphic dark bar at
  the bottom of the demo (desktop and mobile) switches between them and
  writes the choice into the URL; `&bare` hides it for screenshots. `partial`
  and `missing` are the two that matter most: `partial` removes the export
  and battery entities from `SEED` itself (not just the config) so
  Diagnostica correctly reports them as "not configured" rather than
  "missing", and exercises the single-ring energy fallback that several past
  bugs (double unit suffixes, the `gridNote` mixing bug) lived in unseen;
  `missing` instead points `DEMO_CONFIG.energy` at entity IDs absent from
  `SEED`, producing the empty energy state and lighting up the Settings →
  Energia diagnostics indicators added in v1.5.3. See CLAUDE.md and
  `TROUBLESHOOTING.md` for the full scenario table.

### Fixed

- **The single-ring energy fallback's headline self-consumption line
  mixed an instantaneous production/consumption ratio into a card that's
  otherwise entirely about the day's totals** — sitting directly above a
  daily grid-import figure, so a demo with no configured export sensor
  could show "100% self-consumption" right next to "1.4 kWh from grid" (both
  true, about different things, presented as one statement). Same class of
  bug as the `energy.gridNote` fix in v1.5.4, just in the line above it,
  which is why it survived that pass. Now reads the same daily
  self-consumption percentage used everywhere else this label appears, and
  honestly shows "—" when the day's total isn't derivable — found by
  building the `partial` demo scenario above, which is the only path that
  reaches this fallback with live sensors still present.

## [1.5.4] - 2026-08-21

### Fixed

- **Live camera view was a black rectangle on RTSP/ONVIF/generic cameras —
  most of the installed base.** The live overlay built its stream URL by
  string-substituting the preview URL (`camera_proxy` -> `camera_proxy_stream`),
  which only ever serves MJPEG; cameras Home Assistant repackages through its
  `stream` component (RTSP, ONVIF, generic, the majority of real installs)
  don't expose that endpoint at all, so the preview worked (a different,
  universal endpoint) while the live tap didn't. Also fixed in the same
  pass: the old MJPEG stream's signed token expired after a few minutes with
  nothing on screen to explain the resulting black frame. Replaced with a
  three-layer strategy, first one that works wins, always silent on
  failure: (1) `camera/stream` in HLS format, played natively where the
  browser supports it (Safari/iOS); (2) the same stream via a vendored
  `hls.js` — the code path exists but no vendor file ships in this release
  (open question, see below); (3) fast `camera_proxy` still-image polling
  (2-3 fps, re-reading the signed token every cycle so it can't expire),
  labeled "anteprima aggiornata"/"preview refreshing" instead of "live" so
  it never pretends to be more than it is. The fast poll only runs while
  the camera detail is open and pauses with the tab, same as the existing
  preview timer.
- **Smart plugs read "accesa" as "in use" even when the appliance behind
  them was idle.** A `switch.*`'s relay state answers "is it energized",
  not "is the washer actually washing" — the appliances module already knew
  this distinction, but a plug that ended up in the generic room list
  (the common case for anyone without a `config.appliances` entry) never
  got it. Switches whose device also exposes a `device_class: power` sensor
  (true for most smart plugs) now read as three levels — off / active
  (relay closed, under a 3 W default threshold — energized but idle) /
  running (at or above threshold, shown with live wattage) — everywhere a
  switch state is shown: the room panel, the room summary line, and the
  "on now" list. The threshold is adjustable from Settings -> Energia. A
  switch with no power sensor on its device is unaffected, exactly the
  v1.5.3 behavior.
- **`energy.gridNote` (the note under the single-ring energy card) mixed an
  instantaneous grid-export reading into a sentence about the day's
  totals**, sitting right below a ring that's entirely daily — e.g. "1.4 kWh
  from grid · 0.85 kW exported". Now both halves are the same day's
  totals as the ring above them. Only reachable via the single-ring
  fallback (installs with partial daily energy data), which is why it went
  unnoticed for months.
- **Units baked into a translated template string instead of the
  formatted value** (`energy.periodNote`, which hardcoded " kWh" after an
  unlabeled number) — moved into the value the same way every other power/
  energy string in this codebase already does it, so a translator editing
  the sentence can never accidentally duplicate or drop a unit.

### Added

- **Alarm panel auto-discovery.** Previously the only module in this
  project with no auto-discovery at all — no `config.alarm`, no card,
  regardless of brand. Now the first `alarm_control_panel.*` entity Home
  Assistant reports shows up with zero configuration, the same way rooms/
  weather/people do; `config.alarm` still always wins when more than one
  panel exists and discovery's alphabetical pick isn't the right one.
- **Alarm PIN awareness.** An entity declaring `code_format` fails `failed
  to perform action` when armed/disarmed without a `code` — this dashboard
  has no PIN pad yet, so instead of calling the service blindly (and
  failing silently on screen) a gated action is now a no-op with an
  explicit note explaining a code is needed. `code_arm_required: false`
  installs are unaffected — arming still works with no code, as before.
  A full PIN keypad is follow-up work.
- **`ARM_CUSTOM_BYPASS` ("Personalizzato"/"Custom") alarm button**, the one
  `supported_features` bit the existing dynamic button logic didn't cover
  yet.
- **Three new Diagnostica rows**: per camera, which live-view layer
  actually activated and whether `camera/stream` itself succeeded; which
  energy ring is in use and, for the single-ring fallback, which daily
  value is missing; and the alarm entity, how it was found, its declared
  capabilities, and whether it requires a code.

### Open question

Whether to vendor `hls.js` (~180 KB) for the second live-view layer. The
code path is written and ready; the file itself isn't included in this
release — it would be the project's first third-party runtime dependency,
worth deciding with real data on how many installs stay on the fast-preview
fallback rather than up front. The new camera Diagnostica row is what lets
that be answered from real installs instead of guessed.

## [1.5.3] - 2026-08-20

### Fixed

- **Instantaneous power sensors reporting in W were silently treated as
  kW, showing a number 1000x too small.** Every power call site (the NOW
  tiles, the room-panel smart-plug wattage row, the Diagnostics panel's
  energy-instant rows, the grid-export note) forced a literal `kW`/`W`
  suffix instead of reading the sensor's own `unit_of_measurement` — a
  1.8kW inverter and an 1800W inverter from two different integrations
  showed the same "1.8" with no way to tell which unit it actually meant,
  and a W-only sensor rendered as "1.80 kW", wrong by three orders of
  magnitude with nothing on screen to suggest it. A new shared
  `powerVal()` helper reads the real unit (`W`/`kW`/`MW`, case-insensitive)
  and normalizes to watts before formatting; an unrecognized unit is shown
  as-is with its own label rather than silently converted, since an honest
  number in a strange unit beats a wrong one in the expected unit. Also
  fixed, found while touching this code: the grid-export sentence in the
  Energia tab was appending a literal " kW" after an already-unit-suffixed
  value, rendering "0.85 kW kW exporting".

### Added

- **Instantaneous power unit setting** (Settings -> Energy): **Auto**
  (under 1000 W shows as W with no decimals, at or above shows as kW with
  one decimal — the default and the same threshold the fix above already
  used), or force **W** or **kW** always. Decimals follow the unit and
  aren't a separate control — a second setting for a one-glance number
  would be a question with no real answer. Applies everywhere an
  instantaneous power value is shown (NOW tiles, Diagnostics panel,
  smart-plug wattage, both desktop and mobile); daily kWh totals — the
  ring, the bar chart — are untouched by this setting on purpose, since
  they're energy, not power, and a label says so under the control.
- **Settings panel navigation**: the panel had grown to five flat,
  continuously-scrolling sections (rooms, cameras, instant energy, daily
  energy, diagnostics) since v1.5.0/v1.5.1. It's now four tabs — **Stanze
  · Energia · Telecamere · Diagnostica** — in a horizontally-scrollable
  pill row (never abbreviated labels or icons-only, per the project's
  density rule), 44px targets throughout. Instant and daily energy diag
  share the Energia tab since they're the same subject looked at two ways.
  Rooms/Sections-visibility/Export/Reset live under Stanze, the closest
  thing this panel has to a general-structure tab. The active tab survives
  closing the panel for the session (not persisted across reloads or
  devices — it's navigation state, not a sticky preference). Because the
  settings panel is where someone goes when something's broken, any
  grouping that hides the broken field is a regression by definition, so
  two rules hold regardless: a small dot marks a tab with a real
  Diagnostics-verified issue (entity missing/unavailable, a kWh sensor in
  a power role, a lifetime counter mistaken for a daily one, a config load
  failure — the same verdicts the v1.5.1 Diagnostics panel already
  computes, reused rather than re-derived), and opening the panel while
  any tab has one jumps straight there, overriding the remembered tab —
  chasing a misconfigured sensor shouldn't require renavigating on every
  open.

## [1.5.2] - 2026-08-20

### Fixed

- **Cover position slider on touch: dragging could trigger the long-press
  "hide entity" menu and, intermittently, `Failed to perform action
  cover.set_cover_position`.** Two symptoms, one root cause: the long-press
  timer that opens the hide-entity menu (settings panel, v1.5.0) wasn't
  cancelled by finger movement, and a slow drag *is* a long-press — finger
  down, time passing, timer firing — it just doesn't show on desktop, where
  a mouse drag takes ~300ms. If it fired mid-drag, the entity's row could
  unmount before `pointerup`, so the event landed on a detached node,
  `e.target.value` was no longer meaningful, `Number()` produced `NaN`, and
  the service call went out with `position: NaN`.
  - The long-press timer now dies on `pointermove` past a 10px threshold
    from the `pointerdown` origin, and on `pointercancel` (which Android
    fires once it takes a gesture over for scrolling) — not just on
    `pointerup` as before.
  - The cover row no longer participates in long-press-to-hide at all: it's
    the dashboard's single most frequent continuous-drag control, so rather
    than merely guard the gesture, the shortcut is removed from it —
    hiding a cover was already one tap away in the settings panel (v1.5.0).
    Lights, switches, appliances, sensors, media, and extras keep the
    shortcut; only the row holding the slider drops it.
  - The position slider itself now sets `touch-action:none` and
    `user-select:none`, so a long press over it no longer triggers Android's
    own text-selection handles/context menu — a third symptom of the same
    gesture.
  - `set_cover_position` is now called at most once per drag: `onTouchEnd`
    was firing alongside `onPointerUp` on touch devices (pointer events
    already cover touch), sending the same command twice per release.
    `onKeyUp` was added so the slider stays operable with the arrow keys.
  - Two guards were added before the service call fires: a non-finite
    (`NaN`) value is dropped rather than sent, and a released value equal
    to the entity's already-known position is skipped, cutting spurious
    calls from tapping the slider without moving it.
  - The position slider is now shown only when the cover reports the
    `SET_POSITION` bit (4) in `supported_features`; covers that only
    support open/close/stop show just those three buttons, since
    `set_cover_position` legitimately fails on them and the previous
    behavior offered a control the device never had.
  - Verified: `set_position` (missing the `cover.` service prefix, and
    distinct from the correct `cover.set_cover_position`) does not appear
    anywhere in `public/` — the error in the original report was the
    long-press/`NaN` bug above, not a wrong service name.
  - `dash_neumo.html` and `dash_neumo_mobile.html` duplicate this gesture
    logic; both were fixed identically. No visual or configuration changes.

## [1.5.1] - 2026-08-16

### Added

- **Diagnostics panel**, the new last section of the settings panel (gear
  icon → Diagnostica) — prompted by a real support case: a user with a Shelly
  EM saw correct daily totals and ring but every instantaneous energy tile
  stuck on "—". Getting to the cause took six messages, because every clue
  the dashboard already computes — which `config.js` path loaded, which
  entity resolved for each energy role, from which source (config, Home
  Assistant's own Energy dashboard, or auto-discovery) — only ever reached
  `console.info`, and this project's actual audience is companion-app/wall-
  tablet users who have no console to open. This release adds no new
  configuration; it only explains what's already being decided:
  - **Config**: the exact path `config.js` loaded from, or "no config
    found" with every path tried, in order. Distinguishes a genuinely
    missing file (404) from the far more confusing case of a file that
    *is* being served but never runs — a syntax error still fires the
    `<script>` tag's `load` event, so that failure mode used to degrade
    silently into "just auto-discovery" with no hint why. Also flags when
    the page isn't running inside the Home Assistant panel at all, since
    then the `/local/` paths are never even attempted.
  - **Energy — instantaneous values**: one row per role (production,
    consumption, gridImport, gridExport, battery power/SoC, inverter
    status) with the configured entity ID, its live value, and one of four
    plain verdicts — ok, not configured (neutral, not an error), entity
    doesn't exist (almost always a typo), or unavailable. A fifth check
    layered on top flags the single most common mix-up: an energy-in-kWh
    sensor wired into a role that expects power in W/kW — a plausible-
    looking but wrong number.
  - **Energy — daily totals**: renders the same resolution the ring
    already computes (`_resolveEnergyDaily`), source spelled out in plain
    language ("from config.js" / "from Home Assistant's Energy dashboard"
    / "guessed from the sensor name" / "no source found"), and says so
    explicitly when `energy/get_prefs` itself failed. Also catches the
    exact bug that triggered this release: a `*Today` field pointed at a
    lifetime-cumulative sensor (`state_class: total_increasing` with no
    `last_reset`) instead of a real daily counter — it never resets at
    midnight, so "produced today" only ever grows.
  - **Environment**: version, active backend (panel/demo), whether the
    page is running inside the HA panel iframe, detected language, and
    area/entity/room/camera counts from discovery.
  - **Copy diagnostics**, a full-width button (not an icon) that puts all
    four blocks on the clipboard as plain text, with a selectable-text
    fallback for browsers/companion apps that deny clipboard access from
    an iframe — a bug report becomes a paste instead of six back-and-forth
    messages, with version, paths and entity IDs already included. Entity
    IDs are never truncated with an ellipsis, since the point is being
    able to paste them straight into Developer Tools.
  - Opens and renders even when discovery, the backend, or config loading
    failed entirely — that's exactly the situation it exists for. Works
    in demo mode from `file://` with the built-in fake data, same as the
    rest of the settings panel.
  - No new configuration keys, no entity resolution changes, no behavior
    changes — this release only surfaces what the dashboard already
    decides internally.

## [1.5.0] - 2026-08-16

### Added

- **Settings panel**, reached from a new gear icon next to the day/night
  toggle — two independent Facebook-group reports asked for the same thing:
  no way to hide/un-hide a room or an entity without editing `config.js`
  over SSH/Samba, and auto-discovery occasionally pulling in an irrelevant
  entity (a diagnostic sensor, say) alongside the real ones in a room. The
  panel never resolves *which* entity plays a role — `config.js` keeps that
  job entirely — it only decides what's *visible* and in what order, as a
  layer on top:
  - **Rooms**: show/hide, reorder with up/down arrows, and — the point of
    the exercise — a room `config.js` hides can be shown again from here,
    something a plain hidden-list could never do (needed a per-key
    true/false/unset override, not just an exclusion list).
  - **Entities**: tap into a room from the panel for the full list of
    everything it contributes, each with a pill naming *why* it's there
    (`domain light`, `device_class temperature`, ...) — the exact
    information needed to spot and hide the one that doesn't belong.
    A long-press (600ms) or right-click on any row directly in the
    dashboard does the same thing without opening the panel at all.
  - **Cameras**: hide entirely, or flip the existing "icon until tapped"
    privacy gate per camera.
  - **Sections**: turn Energy/Irrigation/Surveillance/Appliances/Vehicle
    off outright, independent of whether they'd otherwise have data to
    show.
  - Any row the panel overrides against what `config.js` says carries a
    "differs from config.js" pill with its own tap target to drop just
    that override.
  - **Export as config.js**: turns the current picks into a paste-ready
    `window.CASA_CONFIG` block, copied to the clipboard (falling back to
    selectable text where the Clipboard API isn't available), with an
    offer afterward to clear the now-redundant overrides.
  - Persists via Home Assistant's own per-user `frontend/set_user_data` —
    follows you from the wall tablet to your phone — with a `localStorage`
    fallback (demo mode, older Home Assistant, no permission), surfaced in
    the panel's own header instead of failing silently.
  - Desktop gets a 420px slide-over drawer with a second screen for a
    room's entity list; mobile gets a full-page view instead, matching how
    the two layouts already diverge for the room panel and camera view.
  - New optional `config.js` keys backing all of this — `entities.hide`,
    `cameras.hide`, `modules.hide` — same shape and spirit as the existing
    `rooms.hide`/`rooms.order`.
  - Not in this version, on purpose: free repositioning of cards, choosing
    which column a room lands in, a theme/color editor, new views. This
    panel filters and reorders what auto-discovery found; composing a
    layout from scratch is Lovelace's job, not this one's.

## [1.4.9] - 2026-08-16

### Fixed

- **The Casa view's Sorveglianza card always showed a single camera, even
  when the Sorveglianza tab itself listed several** — reported by a user on
  Reddit ("The surveillance tab shows all my cams but the home dash only
  one"). The card rendered `camList[0]` and stopped there, a reasonable
  default with one camera and the wrong one with four. It now adapts to the
  camera count: 1 stays the unchanged hero card; 2 become side-by-side
  tiles; 3 become two tiles on top and one spanning the full width below
  (instead of leaving the fourth grid cell empty); 4 fill a 2×2 grid; 5+
  show the top 3 plus a "+N altre"/"+N more" tile that opens the
  Sorveglianza tab. Tiles are sorted motion-first (stable, so the rest keeps
  `camList`'s existing order), carry the same accent outline + motion pill
  the tab already uses, and hidden cameras still show their icon instead of
  a snapshot — tapping any tile opens its stream exactly as before. Mobile
  gets the same motion-first logic but never a 2×2 grid: it caps at 2 tiles
  side by side, with the second becoming the "+N altre" counter past 2
  cameras. The snapshot refresh interval is unchanged — the Sorveglianza tab
  has already fired one simultaneous request per camera on the same timer
  since cameras shipped, so up to 4 parallel requests from the home card is
  smaller than what the tab already does routinely, not a new ceiling.

## [1.4.8] - 2026-08-16

### Fixed

- **Room tiles stretched to fill the leftover column height instead of
  sizing to their own content** — reported by a user on Reddit, alongside
  a side-by-side comparison against Dwains Dashboard: a room with one light
  ended up the same 190px-tall tile as one with six devices. `[data-r="rooms"]`
  now sizes each row to `min-content` instead of splitting the flex
  container's leftover space across rows; the column scrolls once it's
  full. `rooms.max` (an explicit config value always wins) defaults to 12
  instead of 8, since rows no longer need a fixed height to look
  intentional.

### Added

- **Rooms now discover seven more domains**: `humidifier`, `lock`,
  `water_heater`, `valve`, `lawn_mower`, `siren` — each with its own icon,
  room-panel toggle row, and busy/active semantics (a lock is "active" when
  unlocked, a valve when open, a siren when sounding — not the on/off
  inverse of that).
- **Room cards show status pills** for `binary_sensor` device classes that
  say something worth knowing: door/window/opening/garage_door (open),
  motion/occupancy/presence, and moisture/smoke/gas — the last shown in
  the accent color. A closed door or an empty room produces no pill, same
  as before; presence counts toward a room being "active", an open
  door/window on its own doesn't.
- **Three more sensor pills**: `illuminance`, `carbon_dioxide`, `pm25`, and
  a `battery` pill that only appears under 20% — a charged battery isn't
  news. Room cards cap at four pills, in priority order (alarms, openings,
  presence, temperature, humidity, everything else); the room panel shows
  the rest.
- **A switch on the same device as a `device_class: power` sensor shows its
  instantaneous wattage inline in the room panel** (e.g. "BroadlinkSP4L ·
  42 W") — same device→entity relationship already used for cameras and
  their motion sensor. Voltage, current and energy/counter sensors are
  still deliberately never shown, on a switch's row or anywhere else — see
  the README's "Known limits" for the full discovered-domains list.

## [1.4.7] - 2026-08-15

### Fixed

- **On a zero-config install (HA's own Energy dashboard auto-discovered,
  no `config.energy` block), the Energy tab opened on four empty cells
  even though the home screen's Fotovoltaico card worked fine** —
  reported by a user on Reddit ("On the homescreen I see the solar but
  not on the energy tab"). Those instant-power (kW) cells only ever
  come from `config.energy` — `energy/get_prefs` and auto-discovery
  both work in energy (kWh) counters, not power — so an install relying
  on either of those two now sees the same double-ring and daily
  totals the home screen already resolved, instead of a broken-looking
  blank header. Installs with power sensors configured see no change.
- **The trend chart drew a flat row of zero-height bars when there was
  no history yet**, which reads as "you produce nothing" rather than
  "no data yet" — a zero-config install never gets chart history either
  (the same `config.energy` gap above), so this was almost certainly
  part of what the reporting user saw. Replaced with a plain message
  when the chosen period has no data for any series.

## [1.4.6] - 2026-08-15

### Fixed

- **Card shadows were visibly cut off at the four edges of the page**,
  reported by a user on Reddit. The root container's padding (16px
  top/bottom, 18px left/right) was smaller than the neumorphic shadow's
  own reach (up to 22px), so any card sitting flush against the page
  edge had its shadow clipped by the root's `overflow:hidden` instead
  of fading out — most visible exactly where the gradient should have
  been softest. Padding is now 22px/24px, matching the shadow's reach;
  nothing else changed (gaps, card padding, and the scrollable inner
  areas — where a clipped edge reads as scrolling, not a defect — are
  untouched). Mobile wasn't affected: its page isn't clipped in the
  first place, so there was nothing to fix there.

## [1.4.5] - 2026-08-15

### Fixed

- **The three home-screen energy values (self-consumption, grid, fed to
  grid) were invisible whenever surveillance cameras were also
  configured.** The compact Fotovoltaico card — the layout used on any
  install with cameras, so the normal case — swapped the three-line
  legend for a one-line summary instead of dropping the values
  somewhere else; they simply weren't in the markup. Replaced with
  three small tiles under the ring, showing the same numbers the
  full-size card already had, with a shortened summary line underneath.
- **The Energy view's chart colored production and grid import the
  opposite way from the home-screen ring** — sage meant solar there and
  terracotta meant grid, but the chart had them backwards. Fixed
  alongside adding the fed-to-grid bar (see below), since correcting
  one without the other would have left the two views agreeing on
  nothing.

### Added

- **A third bar for energy fed back to the grid**, next to production
  and grid import, in both the desktop chart and the mobile
  stick-chart — the daily total the ring already tracks but the trend
  chart never showed. Installs without an export sensor mapped keep
  the original two-bar layout; no sensor means no bar, not a bar stuck
  at zero.

## [1.4.4] - 2026-08-15

### Fixed

- **On mobile, every appliance (Lavatrice, Asciugatrice) was rendered
  twice inside its room card.** `dash_neumo_mobile.html` had two
  identical loops over the appliance list — a copy-paste leftover the
  desktop layout never had. The duplicate loop is gone; each appliance
  now appears once, same as desktop.

### Changed

- **Removed the "N min remaining" text shown next to a running
  appliance.** Home Assistant integrations report a washer/dryer's
  remaining-time sensor inconsistently enough (units, absolute vs.
  relative values) that it could render nonsense on some installs — a
  running Lavatrice showing "2026 min remaining" on one setup, for
  example. Rather than add per-integration guessing, the appliance card
  now just shows its state label (e.g. "Lavaggio") while running; the
  optional `remaining` config field, its i18n string, and the demo
  sensor for it are removed. `energyToday` (shown while idle) is
  unaffected.

## [1.4.3] - 2026-08-14

### Fixed

- **On installs with a single grid meter, the Energy ring showed
  production but never prelievo (grid import) or immissione (grid
  export), even though Home Assistant's own Energy dashboard had both.**
  Home Assistant reports a grid source's import/export sensors two
  different ways depending on the install: some list them under
  `flow_from`/`flow_to` (handled since 1.4.1), others put them directly
  on the source — the shape this project hadn't handled at all until
  now. Both are read equally now, and if an install somehow reports a
  sensor both ways, it's only counted once rather than doubled.
- If a future install reports its grid or solar source in a shape this
  page still doesn't recognize, the diagnostic log (`[live_dashboard]
  energia`, printed on every load) now also lists the field names it
  did find on that source — enough to tell at a glance what's different,
  instead of just "not found".

## [1.4.2] - 2026-08-14

### Fixed

- **Every page load logged a red console error for each icon and camera
  image the page hadn't loaded data for yet — 15+ of them, plus one for
  the irrigation sparkline chart.** These looked like broken requests
  (`GET /local/.../%7B%7B%20m.icon%20%7D%7D 404`) because they were: the
  browser's own HTML parser fetches an `<img src>` or `<use href>` the
  instant it sees the tag, before this page's own code has run at all, and
  it doesn't know `{{ m.icon }}` is a placeholder waiting for real data —
  it just tries to load that text as a URL. Confirmed happening within
  ~30ms of navigation start, well before anything on the page could
  reasonably have set a real value yet. Every one of these is now set
  after the fact, once real data exists, instead of being written directly
  into the page.
- The same root cause made the irrigation soil-moisture chart occasionally
  log `<polyline> attribute points: Expected number` — fixed the same way.
- A separate, unrelated issue produced console warnings like `{{
  S.onNow }} never resolved` on every load, for text that in fact always
  ended up correct on screen — the page's very first render (before any
  real data has loaded at all) used to leave a gap where some labels
  briefly had no value yet, which is normal, but was being logged as if it
  were permanent. That first render now resolves to nothing shown, rather
  than to a warning, with no change to what appears once real data loads a
  moment later.
- Fixed a related timing gap from 1.4.0: whether a card like Energy or the
  no-areas-assigned message showed up could very briefly disagree with
  whether its text was ready, depending on exactly when Home Assistant's
  next update arrived during startup. Both now always become ready
  together.

## [1.4.1] - 2026-08-14

### Fixed

- The Fotovoltaico ring's auto-discovery from Home Assistant's Energy
  dashboard (`energy/get_prefs`, added in 1.4.0) could resolve production
  but not grid import/export on real installs with more than one solar
  array or more than one grid meter/contract — the mapping only ever kept
  the first entry for each role and silently dropped the rest. It now sums
  every entry HA reports for a role, which is what installs with a second
  array or a second contract actually need.
- A near-zero segment (e.g. an install feeding back a fraction of a percent
  to the grid) could draw a small stray dot on the ring at the segment
  boundary instead of just not showing, because `stroke-linecap: round`
  still paints a dot for a zero-length dash. Segments this small now use
  `stroke-linecap: butt` instead, which draws nothing for zero length, same
  as intended.

### Added

- A `console.info` at boot naming, for each of production/grid-import/
  grid-export: which tier resolved it (`config.js`, HA's Energy dashboard,
  or auto-discovery), which entity/statistic it resolved to, and the value
  read. A ring showing a wrong or missing number was previously
  indistinguishable from one that couldn't find its sensors at all — this
  makes the difference visible in the console without guessing.
- A real `energy/get_prefs` failure (unsupported command, permissions) is
  now logged with `console.warn` instead of being silently treated the same
  as "no Energy dashboard configured" — the two cases were previously
  indistinguishable from the console.

## [1.4.0] - 2026-08-14

### Changed

- **The Fotovoltaico ring is now two concentric rings, and the number in
  the middle means something different than before.** The previous ring
  compared today's solar production against today's grid import — two
  numbers that were never meant to sum to anything, so the percentage it
  showed didn't correspond to a real quantity. The new ring shows two real
  totals instead: the outer ring is today's house consumption (self-used
  solar + grid import), the inner ring is today's solar production
  (self-used solar + fed back to the grid). The self-used-solar segment is
  the same color and the same starting point in both, since it's the one
  number shared between them. If you've been reading the old percentage
  for a while, expect it to look different now — this isn't a restyle of
  the same math, it's different math. See the README's "Enabling Energy"
  section for the two identities behind it.
- **Energy setup is optional if you've already configured it in Home
  Assistant.** The ring now reads your solar/grid sensor mapping straight
  from HA's own Energy dashboard (Settings -> Dashboards -> Energy) when
  you have one set up, and falls back to a best-effort guess from
  `device_class: energy` sensors when you don't — `config.js`'s `energy`
  block is only needed to override either of those, not to see the ring at
  all. Explicit `config.js` values still always win when set.
- With no grid-export sensor available anywhere, the ring falls back to the
  previous single-ring view rather than guessing or showing an empty inner
  ring — see the README for the full set of fallback rules.

### Added

- `config.energy.gridExportToday` and `config.energy.consumptionToday`,
  both optional, for installs that want to point the new ring at specific
  sensors rather than let it derive or auto-discover them.
- A install-time self-check for the single most common HACS/manual install
  mistake: `panel_custom`'s `name:` not matching the folder the dashboard
  is actually running from. Previously this produced a blank/black panel
  with nothing in the console to explain why. It now prints a
  `console.error` naming the `name:` it expected, and shows the same
  message on the page itself for anyone who doesn't open dev tools.

### Fixed

- The README's manual-install section showed a "second copy side by side"
  pattern (`casa` / `casa2`, picking your own `name:` per copy) that only
  ever applied to manual installs — nothing marked it as such, so it read
  as generally applicable and could lead a HACS install to a `name:`
  mismatch (the exact failure the self-check above now catches). Both the
  manual and HACS sections now say explicitly that HACS's folder — and
  therefore its `name:` — isn't a per-install choice.

## [1.3.1] - 2026-08-14

### Fixed

- The shipped example config file is renamed `live_dashboard_config.example.js`
  (was `live_dashboard_config.js` in 1.3.0). It always was inert on its own —
  the config lookup only ever checks for `config.js` or
  `live_dashboard_config.js`, never a `.example.js` file — but sharing its
  name with the file you're supposed to create in `config/www/` was an easy
  trap: someone editing it in place, inside the plugin's own folder, would
  see it work right up until the next update overwrote it.

## [1.3.0] - 2026-08-14

### Added

- **HACS support.** The dashboard can now be installed and updated through
  HACS as a custom repository, category **Dashboard**, alongside the
  existing manual install method — see the README's "Via HACS" section.
- **A config location that HACS updates can't erase.** Your `config.js`
  overrides can now live at `config/www/live_dashboard_config.js`. This is
  the new recommended spot, because it sits outside the folder a HACS
  update overwrites — previous versions only supported placing it next to
  the dashboard's own files, which meant an update would wipe it out on a
  HACS install. If you already have a working `config.js` from a manual
  install, it's picked up exactly as before — nothing to change, nothing
  breaks.

## [1.2.0] - 2026-08-14

### Added

- Weather station (optional, `config.weatherStation`): outdoor
  temperature/humidity in the weather widget and its detail card can now
  prefer a local weather station's own sensors over the `weather:`
  entity's current-conditions attributes, plus wind, rain, irradiance,
  ET₀, feels-like, and dew point — none of which a `weather.*` entity
  reliably exposes. Reuses `irrigation.weather`/`irrigation.et0` when
  already set, so an install with irrigation configured only has to add
  `feelsLike`/`dewPoint`, which have no other field to live in. Entirely
  optional and additive — with nothing configured, behavior is unchanged.

### Changed

- The weather detail card no longer lists per-zone soil moisture as
  duplicate pills (it already has its own numbers in the Irrigation tab);
  the existing "go to irrigation" link with a one-line summary covers that
  instead of repeating the same figures in two places.

## [1.1.2] - 2026-08-14

### Fixed

- An entity already wired into a specialized module — an appliance's
  `powerSwitch`, an irrigation zone's `valve`, the weather-station sensors
  used for ET0 — could also show up as a plain generic control or room
  "environment" pill if it happened to be assigned to an area, duplicating
  it with unrelated context. Found on a real installation: a weather
  station's outdoor temperature/humidity (already driving irrigation math)
  was cluttering its area's room card as a generic sensor reading, right
  alongside genuinely unrelated numbers like an inverter's internal
  temperature. `discoverRooms()` now excludes any entity referenced
  anywhere in `config.js`, not just appliance switches, from the generic
  per-room lists — one config-schema-agnostic exclusion instead of a
  hardcoded field list to keep in sync as modules grow.

## [1.1.1] - 2026-08-14

### Fixed

- `dash_neumo.html`/`dash_neumo_mobile.html` cache-bust `?v=` only ever
  covered the page itself (via the iframe src) — the scripts it loads in
  turn (`discovery.js`, `config.js`, the i18n/backend files) had no
  cache-bust at all, so a browser could keep a stale `discovery.js` (missing
  a recent fix or feature) even after a fresh deploy and a full HA restart,
  with no visible sign anything was wrong. Found validating Appliances
  (1.1.0) against a real installation: the page was demonstrably fresh
  (correct `ASSET_VERSION` in the iframe URL) but behavior still matched
  the pre-1.1.0 code. Every `loadScript()` call now reuses the same `?v=`
  the page itself was loaded with, so one `ASSET_VERSION` bump busts the
  whole chain, not just the page.

## [1.1.0] - 2026-08-14

### Added

- Appliances (optional, `config.appliances`): washer/dryer-style status —
  running state, remaining minutes, energy today — for setups where a plain
  switch isn't enough to show whether something is actually running. Like
  Vehicle, this is explicit config since no Home Assistant domain
  standardizes it. Appliances appear in the Casa "on right now" list, the
  room summary, and a dedicated card in the room panel; a `powerSwitch` set
  on one stops being auto-discovered as a plain toggle in its room, so it
  isn't shown twice.

### Fixed

- Desktop's "on right now" list had a few labels hardcoded in Italian
  instead of going through translation — invisible until `hass.language`
  (or a browser set to English) actually requested English. Mobile already
  did this correctly; desktop now matches it.

## [1.0.1] - 2026-08-14

### Fixed

- The "selected" state (`[data-sel="true"]`) — modes, tabs, alarm buttons,
  range pickers, light/switch toggle chips — was completely inert
  wherever a button's own inline `style` also set `background`/
  `box-shadow`/`color`, which inline styles always win over a plain
  stylesheet rule regardless of specificity. On mobile's mode buttons this
  meant zero visible difference between the active mode and the others —
  not subtle, literally no difference in computed style. Fixed with
  `!important` on the override (verified against every affected surface on
  both layouts) and, while touching it, made the state itself easier to
  read at a glance: a soft tinted background alongside the existing
  inset-shadow and accent-color change, instead of the shadow alone.

## [1.0.0] - 2026-08-13

Validated end to end against a real Home Assistant installation, running
alongside its original hand-built dashboard, not just the demo dataset.

### Added

- Empty-state guidance when zero Home Assistant areas exist: a message and
  a direct link to Settings → Areas instead of a silently blank Stanze
  section — this is the single most likely reason a fresh install would
  look broken on first load.
- Inline tooltip on the Fotovoltaico card's "grid" figure (dotted
  underline, hover/tap) clarifying it's energy imported from the grid, not
  total house consumption — in the dashboard itself, not only the README,
  since someone who clones the repo may never open it.

### Fixed

- Mobile's Energia tab showed a tile labeled "Consumo casa" that actually
  duplicated the grid-import value — the same number as the adjacent,
  correctly-labeled "Dalla rete" tile. Found while adding the tooltip
  above. The mislabeled tile is removed.

## [0.3.0] - 2026-08-13

### Added

- Irrigation zones can now run timed watering through `buttons` — one
  `input_button.*` per duration — as an alternative to `valve` +
  `durations`. Found while validating against a real installation whose
  zones are opened by a script/automation already owning the timing, with
  no switch entity for the dashboard to drive directly; `valve` alone
  couldn't represent that setup. `buttons` takes over from `valve` when
  both are set.

## [0.2.1] - 2026-08-13

### Fixed

- `panel.js` registered its custom element under a hardcoded `casa-panel`
  tag regardless of the folder it was deployed to or the `name:` set in
  `configuration.yaml`. Any install using a different `panel_custom.name`
  (a renamed folder, or a second install running side by side with a
  working one to try the public build without touching it) loaded as a
  blank/black panel with no error in the console, because Home Assistant
  created an element nothing had ever registered. The tag is now derived
  from the module's own deploy folder (`config/www/<folder>/panel.js`
  registers `<folder>-panel`), so `name:` just has to match the folder —
  and two installs can now run side by side without a
  `customElements.define()` collision. Documented in README.md/README.it.md
  and TROUBLESHOOTING.md, along with the separate (and easy to conflate)
  failure mode of a missing/stale `?v=` cache-bust on `module_url`.

## [0.2.0] - 2026-08-12

### Added

- Cameras (optional, auto-discovered): a "Sorveglianza"/"Surveillance" tab
  (from 2+ cameras), a featured-camera card in Casa, snapshot previews that
  refresh on a timer (paused while the page isn't visible), a tap-to-live
  MJPEG fullscreen overlay with a 2-minute auto-close, and a `hideUntilTap`
  privacy mode for indoor cameras. Motion is read from any `binary_sensor`
  with `device_class: motion` on the same device as the camera. The
  Fotovoltaico card in Casa compacts itself when cameras are present, to
  keep the fixed 1200×800 no-scroll layout.

## [0.1.0] - 2026-08-12

### Added

- First public release. Auto-discovery of rooms, people, weather, alarm and
  quick actions from Home Assistant's area/device/entity registries.
- Optional modules, each hidden until configured: Energy (any inverter/meter
  integration via role mapping), Irrigation (per-zone, degrades gracefully),
  Vehicle (explicit sensor mapping, no generic HA domain for this exists).
- Demo mode with a fully invented dataset — opens from `file://` or with
  `?demo`, no Home Assistant required.
- Italian and English UI, chosen from `hass.language` with a `config.js`
  override and an English fallback.
- `panel_custom` installation only for this release (see README).
