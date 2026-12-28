# Design system

waardenburg.dev is a Dutch modernist factory. The page takes the bold signage of a factory floor and puts it in the architecture of two buildings:

- **Van Nelle Fabriek, Rotterdam (1931).** Daylight, steel and glass curtain walls, white spandrels, roof letters, and conveyor bridges that cross between the halls.
- **BINK36, The Hague.** Poured concrete bays, painted hall signs, and yellow floor markings.

The structure is the decoration. When a new element does not carry content or show construction, leave it out.

## Principles

1. **One band, one material.** The page is a walk through halls. Each band is full-width and has one ground colour.
2. **Signs are painted on the wall.** The HTML has each sign in its final state. A shutter opens over a sign one time, when the sign enters the screen.
3. **Yellow marks what matters.** It covers whole floors or whole rows. It is not a sprinkle of accents.
4. **Straight edges.** No rounded corners, no shadows, no gradients as decoration. Depth comes from rules and from the change of material.
5. **Facts only.** Plates and readouts show real values. An example, such as the scan report, says that it is an example.
6. **The factory works.** Motion is the motion of a machine: a shutter, a conveyor, a detent, an odometer, a split-flap board. Nothing bounces and nothing floats.

## Colour

The tokens are in `src/styles/globals.css`. Tailwind has no other colours, because the theme clears the defaults.

| Token      | Value     | Use                                                                        |
| ---------- | --------- | -------------------------------------------------------------------------- |
| `yellow`   | `#ffd60a` | Floor marking: hero, Fallow Cloud, career highlights, signs, hover of rows |
| `ink`      | `#0a0a0a` | Stencil black: text, rules, the thesis, the console, the dotJS plate       |
| `plaster`  | `#ffffff` | Fallow and Talks, spandrels in the factory drawing                         |
| `daylight` | `#f7f6f2` | The factory band and IsAgentReady                                          |
| `concrete` | `#e4e3dd` | Open source, career and clients                                            |
| `fault`    | `#e03a2e` | A caught defect: a finding in the terminal, a rejected crate in Blok 2     |

Do not put white text on yellow. Text on yellow is always `ink`.

### Roles

A component reads roles, not colours: `ground`, `fg`, `muted`, `line`, `rule` and `--focus`. The class `on-yellow`, `on-black`, `on-plaster`, `on-daylight` or `on-concrete` sets them all. Add `surface` to paint the ground and the text of a nested block, for example `on-black surface`.

### Contrast

Calculated with the WCAG 2.2 formula:

| Text            | Ground   | Ratio   |
| --------------- | -------- | ------- |
| ink             | yellow   | 14.02:1 |
| daylight        | ink      | 18.3:1  |
| muted `#b5b5ae` | ink      | 9.6:1   |
| muted `#45474a` | plaster  | 9.31:1  |
| muted `#45474a` | daylight | 8.61:1  |
| muted `#45474a` | concrete | 7.24:1  |
| fault (marker)  | ink      | 4.53:1  |

`line` is for construction lines only. It is too light for text and for the edge of a control.

## Type

| Face             | Weight     | Use                                                                 |
| ---------------- | ---------- | ------------------------------------------------------------------- |
| Barlow Condensed | 700, 800   | Headings, hall signs, plate values. Always uppercase                |
| Archivo          | 400 to 700 | Running text, links and buttons                                     |
| JetBrains Mono   | 400 to 600 | Code, tool names, tags, and the labels on plates. Not for body text |

- `display`: weight 800, line height 0.88, tracking `-0.02em`. For headings.
- `display-sm`: weight 700, line height 1. For signs, dates and values.
- `label`: mono, 12px, uppercase. Only above a value on a plate, never above a heading.
- `fit`: one word that fills the container. Set `--em` to the width of the word in em.

Large sizes use `cqw`, because each band is a size container.

## Layout

- The container is `bays`: 90rem wide, with a gutter of 1, 2 or 3rem.
- The container has 6 bays on a wide screen and 2 on a narrow one. `clerestory` draws the mullions on these lines.
- Rules are 3px between large parts, 2px between rows and 1px for construction lines.

## Components

- **`Band`**: a full-width floor. With a `sign`, it opens with a clerestory (a row of windows, or concrete panels with tie holes) and a hall sign. When the hall enters the screen, the sign drops on its stop and a beam of daylight crosses the glass.
- **Hall sign**: hangs from the top edge of the band, on the right. The signs are Dutch (`Hal 01`, `Podium`, `Archief`, `Receptie`) and have `lang="nl"`. They are wayfinding, not a label for the heading: the directory in the contact band lists the same signs. `halls` in `src/content.ts` holds them.
- **`RatingPlate`**: a machine plate with labels and values, as a `dl`. The gaps in the grid are the rules, so all cells must be filled. With `odometer`, each count stands on odometer wheels.
- **`Factory`**: the Van Nelle Fabriek in elevation, as three halls with roof letters. See "The factory drawing".
- **`Switchboard`**: the black console below the drawing. It has one key per hall and a readout of the thesis line of the hall that is on. `HallSwitchProvider` shares that hall with the `Thesis` rows above the drawing.
- **`Bridge`**: one `transportbrug`: a white roof slab, a glazed Warren truss, a roller conveyor with crates, and a dark girder. Steel collars hold both ends. The hero uses it too.
- **`Terminal`** and **`ScanReport`**: the two working machines on the page. Each has a key that plays it again ("Run again", "Scan again").
- **`ToolBank`**: the MCP tools of Fallow Cloud as a bank of keys. A press selects a key. The key under the pointer, or else the selected key, puts the call of its tool on a console line. The arguments and their defaults come from the input schema of the server.
- **Header**: the link of the hall that the visitor is in has a yellow bar. On a wide screen, a readout next to the name shows the sign of that hall. A hairline on the bottom edge shows the scroll position.
- **`CompanyLogo`**: a client logo in one colour, from the masks in `public/logos/mono`.
- **`btn`** and **`link`**: the only two controls. Hover swaps the ground and the text. A `btn` goes down 3px under the finger.
- **`row`**: a row that is a link. The floor marking and the text change together under the pointer. `row-sign` is the yellow sign of a row on a black band. `row-link` makes one link cover its row.
- **`ruled`**: a row with its top rule as a separate layer, so the reveal can draw the rule.
- **`stamp`**: the date of a row that is not a link. The pointer stamps the date and does not mark the row.
- **`key`** and **`lamp`**: a key of a switchboard, and the small square that shows that it is on.
- **`readout`**: a stack of texts in one place. Only the text with `data-on` is visible. A separate `aria-live` line tells screen readers about the change.

### The factory drawing

The drawing is geometry in SVG, in the colours of the palette. Shadows are flat ink. `plans.ts` has the measures of two drawings: `WIDE`, and `NARROW` for a screen below 48rem. All details scale with the height of one floor.

- **View.** The eye of the viewer is on the ground. The fronts are flat, the dark side walls turn away, and the underside of each roof is visible. `geometry.ts` holds these rules.
- **Line weights.** 3px for an outline, 1.5 to 2px for floors and girders, 0.8px for window steel, and 0.65px for datums and the frame behind the letters.
- **Blok 1, agents.** The tower of eight floors, with mushroom columns behind the glass, the stair drum, and the round tearoom on the roof.
- **Blok 2, checks.** The second floor is cut open. White crates come in from the agents. The scan line turns each crate yellow or red. Each second crate goes on. The others go down the glass chute to the hopper.
- **Blok 3, runtime.** The wide hall with the curved glass corner, the loading dock and the chimney. The checked crates run through its bright floor.
- **Plinth.** The bay labels, and the conduit that carries the telemetry of runtime back to the other halls.
- **Belts.** All belts have the same speed and phase, so a crate goes from one belt to the next without a jump. Keep `gate`, `chute` and `spacing` in step when you change a plan.
- **Switch.** Each hall is a switch: the pointer or a click turns all its lights on. One transparent shape makes the full hall a target, from the sky to the plinth.

## Motion

The CSS is in the last part of `src/styles/globals.css`. The components are in `src/components/Motion`.

### Rules

1. **The HTML has the end state.** An animation plays from a hidden state. It never waits in one. Without JavaScript, the page is complete and still.
2. **Only `transform`, `opacity` and `clip-path` move.** No animation changes the layout. A hover can also fade a colour.
3. **Reduced motion stops all of it.** All motion CSS is inside `prefers-reduced-motion: no-preference`. The JavaScript subscribes to live changes via `usePrefersReducedMotion()`. With `prefers-reduced-motion: reduce`, each element is in its end state from the start and stops immediately if toggled at runtime.
4. **What is on the screen when the page opens stands still.** Only the hero plays at that moment.
5. **One easing for an arrival, one for a detent.** `ease-out-expo` for an element that arrives. `ease-detent` for a short travel with a hard stop. No spring that bounces.

### Hover

1. **A hover is a CSS transition, not a keyframe animation.** A transition turns back from where it is. A keyframe animation starts again.
2. **In is 150 to 200ms, out is 110 to 140ms.** The active state sets the time in, and the base state sets the time out. The variables are `--swap` and `--swap-ease`.
3. **The text is readable in each frame.** Normal-text buttons, links and replay keys swap foreground and background atomically so contrast never dips on reversal. On a `row`, a large `key` or a `stamp`, only `--mark` has a transition: the ground fades with `--mark`, and the text switches in one discrete step via `round()` at the equal-contrast threshold (~3.78:1).
4. **Only an element that sets its own colour has a colour transition.** An element that inherits its colour follows without one.
5. **Nothing mounts or unmounts on hover.** The lights of the factory and the lines of a readout are always in the HTML.
6. **`onPointerLeave` is on the group.** Between two keys, two rows or two halls, nothing goes off.
7. **Only a control or a row answers the pointer.** A plate stands still.

### The reveal system

`MotionRoot` (in the layout) sets `data-motion` on the root element. It observes each element with `data-reveal` and sets `data-seen="in"` when the element enters the screen. The CSS plays the animation at that moment. Elements that enter together start 70ms after each other (`--d`). At the end of the page, `MotionRoot` shows each element that is left.

| `data-reveal` | Motion                                                             | Use                           |
| ------------- | ------------------------------------------------------------------ | ----------------------------- |
| `shutter`     | A shutter opens from the top                                       | Headings                      |
| `rise`        | The element comes up 1.1rem                                        | Text blocks                   |
| `wipe`        | The element is stamped from left to right                          | Plate cells, the dotJS poster |
| `row`         | The rule of a `ruled` row draws, then the content comes up         | Rows of a list                |
| `hall`        | The hall sign drops on its stop, and a beam crosses the clerestory | `Band`                        |
| `factory`     | Each hall rises floor by floor, then its bridge crosses            | `Factory`                     |
| `odometer`    | The wheels turn from zero to the value                             | `Odometer`                    |

`data-follow="shutter"` is for a part of a revealed element that opens a moment after it.

### Machines

- **Hero.** CSS only, so it does not wait for JavaScript. The lines of the headline come up behind a mask, the rule draws, the bridge comes in from the right, and the plate is stamped cell by cell. All of it ends in about 1.3 seconds.
- **Conveyor.** The crates in the bridges run on a CSS loop at one speed. `MotionRoot` adds the scroll speed to the loop (`useVelocity`, then `updatePlaybackRate`). A conveyor that is not on the screen stops.
- **Hero bridge.** While the hero scrolls away, the bridge moves a little slower than the headline (`useScroll`, `useTransform`).
- **Shift.** In the factory drawing, one light per hall switches every few seconds. The number of lit windows stays the same. The lights fade in 450ms.
- **`Odometer`.** Each digit is a wheel that stands on its digit in the HTML. A copy of the value in text is there for screen readers.
- **`SplitFlap`.** The flaps of a departure board turn to the text: the dates and events of the talks, and the hall readout in the header. The real text keeps the size, so nothing moves.
- **`useReplay`.** The terminal and the scan report play when they are seen, and again on their key.
- **Copy address.** The label of the button is one flap that falls over to the answer.

## Accessibility

- Focus is a solid 3px outline in `--focus`, with 3px of space.
- The first link on the page goes to the content.
- Text that types itself, counts up or turns on flaps is hidden from assistive technology. A complete copy is there for screen readers.
- The halls of the drawing react to the pointer. The keys of the `Switchboard` do the same for the keyboard.
- On a narrow screen, the header shows both rows while the keyboard focus is inside it.
- When the browser refuses a copy, a message shows the address to select by hand.
- There is no horizontal scroll at 320px and wider.

## Generated art

`scripts/art` has the sources of the icons and the social images as SVG, with outlined text. Run `pnpm generate:favicons` or `pnpm generate:social` after a change.
