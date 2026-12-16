# Smart Mirror

A Home Assistant dashboard layout and card set for smart mirrors, based on the [looking-glass](https://github.com/glasslabs/looking-glass) page layout and its clock, weather and calendar modules, plus a configurable gauge and a floorplan. Everything uses standard Home Assistant entities, and the cards can be configured from the UI.

![Layout](docs/images/layout.png)

## Install

Add this repository to HACS as a custom repository (type: Dashboard), or copy `dist/smart-mirror.js` to `config/www` and add it as a dashboard resource (type: JavaScript module).

## Layout

`custom:smart-mirror-layout` is a view type with a black background, no cursor and seven regions. Card borders, backgrounds and shadows are removed.

```
top-left       top-center       top-right

              middle-center

bottom-left   bottom-center   bottom-right
```

Set the view type, then assign each card a region with `view_layout.region`. Cards without a region, or with an unknown one, go to `middle-center`.

```yaml
views:
  - type: custom:smart-mirror-layout
    cards:
      - type: custom:smart-mirror-clock
        view_layout:
          region: top-left
```

The view type is set in YAML (or the dashboard raw editor). The region is stored per card as `view_layout.region`.

### Editing

In edit mode the view shows every region as a labelled, dashed drop zone inside a scaled preview of the mirror (toggle landscape/portrait with the button above the preview; the choice is remembered in the browser).

- Drag a card to reorder it within a region or move it to another region.
- Use the **+** button in a region to add a card directly to it.
- The edit, move and delete controls on each card work as in other views.

See [examples/mirror.yaml](examples/mirror.yaml) for a complete view.

## Cards

### Clock

![Clock](docs/images/clock.png)

```yaml
type: custom:smart-mirror-clock
time_format: HH:mm
date_format: dddd, MMMM D
```

| Option        | Default         | Description                                      |
| ------------- | --------------- | ------------------------------------------------ |
| `time_format` | `HH:mm`         | Time format.                                     |
| `date_format` | `dddd, MMMM D`  | Date format.                                     |
| `time_zone`   | Browser setting | IANA time zone, for example `Europe/Amsterdam`.  |

Formats use these tokens: `YYYY YY MMMM MMM MM M dddd ddd DD D HH H hh h mm m ss s A a`. Wrap literal text in square brackets, for example `[Week] D`.

### Weather

![Weather](docs/images/weather.png)

```yaml
type: custom:smart-mirror-weather
entity: weather.home
forecast_days: 3
show_details: true
```

| Option          | Default    | Description                                   |
| --------------- | ---------- | --------------------------------------------- |
| `entity`        | (required) | A `weather` entity.                           |
| `forecast_days` | `3`        | Number of upcoming days to show.              |
| `show_details`  | `true`     | Show today's max, min and rain next to the temperature. |

The daily forecast is read from the entity using the `weather/subscribe_forecast` subscription, falling back to the `forecast` attribute for older integrations.

### Calendar

![Calendar](docs/images/calendar.png)

```yaml
type: custom:smart-mirror-calendar
entities:
  - calendar.family
  - calendar.work
max_days: 5
max_events: 20
```

| Option       | Default    | Description                                      |
| ------------ | ---------- | ------------------------------------------------ |
| `entities`   | (required) | One or more `calendar` entities, merged by start time. |
| `max_days`   | `5`        | How many days ahead to look.                     |
| `max_events` | `20`       | Maximum number of events to show.                |

Events refresh every 30 minutes. Today's events use a larger weekday label.

### Gauge

![Water gauge](docs/images/gauge-water.svg) ![Solar gauge](docs/images/gauge-solar.svg)

A configurable arc gauge with multiple stacked bars, a zero/centre origin, a centre display, condition-based colours and an optional secondary bar with an icon. It renders at its natural size and shrinks to fit narrower regions. See [examples/gauge-water.yaml](examples/gauge-water.yaml) and [examples/gauge-solar.yaml](examples/gauge-solar.yaml).

```yaml
type: custom:smart-mirror-gauge
gauge:
  radius: 100         # track radius
  width: 20           # track width
  gap: 80             # degrees left open at the bottom
  rotation: 0         # rotates the opening clockwise
  spacing: 10         # distance between stacked bars
  linecap: round      # round | butt | square
  color: "#282828"
  color_rules: []
bars:                 # first bar is outermost
  - entity: sensor.x
    attribute: ~
    min: 0
    max: 100
    origin: min       # min | centre | <number>
    reverse: false    # flip the direction of the axis
    clamp: true
    width: 5
    color: "#5794f2"
    color_rules: []
secondary:            # fills the opening of the track
  entity: sensor.y
  padding: 10         # degrees kept free on each side
  inset: 3            # gap between bar and track edge; sets the default bar width
  width: ~            # bar width, defaults to track width - 2 x inset
  track: { width: 15, color: "#1e1e1e" }
  icon: { icon: mdi:water-pump }
  label: { size: 15, unit: "%" }
center:
  entity: sensor.x    # defaults to the first bar
  scale: 1
  decimals: 0
  rounding: floor     # floor | round
  unit: "%"
  segments:           # integer | fraction | unit | text; shift raises the text
    - { type: integer, size: 60 }
    - { type: unit, size: 20, shift: 33 }
indicators:           # icons shown while `when` holds (needs an entity)
  - icon: mdi:alert
    when: { entity: binary_sensor.z, state: "off" }
tap_action: { action: more-info }
```

Colour rules are evaluated in order and the first match wins. `when` accepts `gt`, `gte`, `lt`, `lte`, `eq`, `between`, `outside`, `state`, `state_not` and `unavailable`, optionally with `entity` and `attribute` (they default to the bar's own).

Positions of `icon`, `label` and indicators default to the middle of the track opening. Explicit `x`/`y` are offsets from the gauge centre.

The visual editor covers the gauge, bars, secondary bar and centre. Rules, indicators, icons and segments are edited in the code editor.

### Floorplan

![Floorplan](docs/images/floorplan.png)

`smart-mirror-floorplan` draws markers (lights, doors, windows, alerts) and highlighted rooms over a plain house drawing. The house SVG only holds walls; entities are placed by coordinate, so the drawing never needs editing. Host it under `/config/www` and refer to it as `/local/house.svg` ([example](examples/house.svg)).

```yaml
type: custom:smart-mirror-floorplan
floorplan: /local/house.svg
rooms:
  - name: Lounge
    kind: occupancy
    points: [[24, 24], [196, 24], [196, 136], [24, 136]]
    entities: [binary_sensor.lounge_motion]
  - name: Kitchen
    kind: occupancy
    points: [[204, 24], [376, 24], [376, 136], [204, 136]]
    area: kitchen
markers:
  - entity: light.lounge
    x: 110
    y: 80
  - entity: binary_sensor.front_door
    x: 200
    y: 20
    kind: door
    shape: rect
    width: 40
    height: 8
```

Coordinates use the SVG's `viewBox`. `width` and `height` set the rendered size in pixels (set one to keep the aspect ratio).

- Marker `kind`: `light`, `door`, `window`, `occupancy`, `alert` or `custom`. `shape` is `circle` or `rect`; `size` sets both dimensions, or use `width`/`height`. `color` and `color_rules` (as in the gauge) apply while on.
- States `on`, `open`, `home` and `occupied` count as on; `unavailable` and `unknown` show as unavailable. Off markers are dimmed.
- A room is only highlighted when on. List `entities` or give an `area`, which picks the area's sensors that suit the `kind` (for example motion sensors for `occupancy`). `mode: any` (default) or `all` controls aggregation.
- Taps open more-info, or use `tap_action`.
- Colours can be themed with `--smart-mirror-floorplan-{light,door,window,occupancy,alert,custom,off,unavailable}`.

The visual editor shows the house and lets you place markers, drag them, and draw rooms corner by corner. Colour rules and tap actions are edited in the code editor.

## Fonts

The cards use Roboto and Roboto Condensed when they are available, and fall back to common system fonts. Fonts are not bundled. Override them with the `--smart-mirror-time-font` and `--smart-mirror-date-font` CSS variables, for example with a [card-mod](https://github.com/thomasloven/lovelace-card-mod) style or a theme.

## Development

```
npm install
npm run typecheck
npm test
npm run build   # dist/smart-mirror.js
npm run docs    # regenerate the gauge images in docs/images
```

`dist/smart-mirror.js` is committed, and CI fails if it is out of date, so run `npm run build` before committing.
