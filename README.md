# Dropframe Lab

A plane releases a parcel over a lake. If the pilot immediately brakes, where does the parcel splash down?

[Try the lab](https://daliberr.github.io/dropframe-lab/) · [先选理由再投放](https://daliberr.github.io/dropframe-lab/?lang=zh&mode=class) · [Classroom mode](https://daliberr.github.io/dropframe-lab/?mode=class) · [Teacher guide](docs/teacher-guide.md)

![A plane flies over a lake. A movable flag marks a landing prediction on the shore ruler.](docs/cruise.jpg)

## A one-minute experiment

1. **Cruise.** Drag the flag to the release point at 0 m, select a confidence level and drop. Watch how far the parcel travels. Switch to **Plane** and replay. Why does the path look vertical here?
2. **[Brake](https://daliberr.github.io/dropframe-lab/?trial=brake).** Keep the initial speed and height the same. Predict 42 m. Look at the gap at 1, 2 and 3 seconds. Which object actually has brakes?
3. **[Rescue](https://daliberr.github.io/dropframe-lab/?trial=rescue).** This time, move the plane. Aim for the boat at the instant of impact. Try a new rescue with a left-moving boat.

<details>
<summary>See the same braking drop from both cameras</summary>

![The shore view and the moving plane view share a clock. After three seconds the plane is at 42 m and the parcel at 60 m.](docs/two-views.gif)

This synchronized comparison was rendered with the lab's own model and SVG scene. In the interactive lab the camera is switchable at any instant.
</details>

## Use it in a classroom

Append `?mode=class` to ask for a reason before release. The field guide then withholds the equations until the observation. Learners can revise a reason after replaying. **Lab notes → Save CSV** preserves the original and latest choices, including the timing of the first one. In free exploration the first reasoning question follows feedback. Use the [lesson, answer key and evaluation plan](docs/teacher-guide.md) to interpret the difference.

- English and simplified Chinese, switchable during a trial. Use `?lang=zh` to start in Chinese.
- Tap or drag in the scene, or use the slider's arrow keys. Pause, scrub, slow to half speed or replay. With reduced motion enabled, the first drop jumps to impact and still allows manual playback.
- To use offline, download [index.html](https://raw.githubusercontent.com/DaliBerr/dropframe-lab/main/index.html), save it as an HTML file and open it in a modern browser. All fonts, drawings and app logic are embedded. The lesson runs without a network connection.
- No sign-in, tracking scripts or server-side records. Hosting providers can receive ordinary web requests when visiting the site. Attempts stay in this browser profile on this origin. If local storage is unavailable they last only until reload. Export before leaving and clear notes between learners on a shared device.

## What is modelled

Metres and seconds, no air drag, zero initial vertical velocity, level flight and a rounded gravitational acceleration of 10 m/s². At release the parcel has the horizontal speed of the plane. With fall time `T = √(2h/g)` the parcel moves `vT` horizontally. The plane moves `vT + aT²/2`. If a boat starts at `b` and moves with signed velocity `u`, the release position for interception is `b + (u − v)T`.

The shore ruler always shows world coordinates. In plane view each point in the trail subtracts the plane's position **at that point's time**. The backdrop uses decorative parallax. The horizontal and vertical scales are independent, and sprites are symbolic. Read distances from the ruler or numerical readouts.

## Reproduce the build

A web server is optional. Only the optional DOM checks use a development package. Tested with Node.js 24.

```sh
node build.cjs
node build.cjs --check
node --test tests/physics.test.cjs
```

```sh
npm install --no-save --ignore-scripts --package-lock=false jsdom@27.4.0
node --test checks/browser-flow.cjs
```

The model checks cover 81,180 sampled states, all 366 discrete rescue settings, the braking invariant, time clamping and feedback categories. The DOM checks exercise the built page, both languages, pre-release reasoning, revisions, CSV, storage failure, the six transfers and replay deduplication. They use simulated browser APIs and do not measure learning. Visual and interaction checks were also carried out in a Chromium-based browser at phone and desktop sizes.

## Sources and authorship

- McCloskey, Washburn & Felch (1983), [Intuitive physics: the straight-down belief and its origin](https://pubmed.ncbi.nlm.nih.gov/6227681/), motivated the contrasting viewpoints. [OpenStax College Physics `3.4](https://openstax.org/books/college-physics/pages/3-4-projectile-motion) provides background on the independent components of motion.
- DM Sans, Fraunces and IBM Plex Mono are distributed through Fontsource. The [bundled font licenses](src/fonts/) are also embedded in the offline file.
- Created for ConstructEd 2026 as a solo, AI-assisted project. OpenAI Codex was used extensively for the concept, instructional text, translations, JavaScript, vector artwork, tests, debugging, demonstration materials and documentation. No classroom results or learner testimonials are claimed.
