# Do the brakes travel with the parcel?

**Audience** · An introductory physics class familiar with speed and distance. Allow about 12 minutes and one browser per learner or pair. A calculator is optional.

**Goal** · Explain why a falling parcel can be directly below the plane in one trial and ahead of it in another. Then plan an interception using the same fall time for the boat and the parcel.

[Start a classroom run](https://daliberr.github.io/dropframe-lab/?mode=class) · [中文课堂版](https://daliberr.github.io/dropframe-lab/?lang=zh&mode=class)

## A sequence to try

| Time | Prompt | What to look for |
|---|---|---|
| 0–2 min | Stand on the shore in your imagination. Place the flag before pressing **Give a reason**. How confident are you? | A pin at zero can suggest loss of forward speed. Ask the learner to explain their mark. |
| 2–4 min | Freeze Cruise at 1 s. Change only the camera. Does the parcel move relative to the shore? Relative to the pilot? | The shore reads 20 m for both. The horizontal gap is zero. |
| 4–7 min | Choose Brake. If only the plane slows, what does the clock do? Compare the gap at 1, 2 and 3 s. | Same fall time and parcel travel. The gap grows from 2 to 8 to 18 m. |
| 7–10 min | Choose Rescue. Mark the intended release point and explain which boat position counts. Try the next boat with the opposite direction. | An 8 m release in the first rescue targets the boat's starting point. Ask where the boat will be after four seconds. |
| 10–12 min | Ask the exit question below on paper. Export or print notes, then clear them before switching learners. | Can the learner explain a new situation without a replay? |

**Exit question.** A plane at 20 m height flies right at 15 m/s. A boat starts at 65 m and travels left at 5 m/s. Choose the release position. Would the answer change if the plane started slowing just as the parcel was released? Explain.

## Teacher key

Use idealised horizontal release and g = 10 m/s². Only vertical motion determines flight time. The exit item has T = 2 s. The boat reaches 55 m, and the parcel travels 30 m. Release at 25 m. After release the plane's braking force acts on the plane alone.

Cruise and Brake both land at 60 m in 3 s. The plane reaches 60 m and 42 m respectively. Correct reasons are B, A and C for Cruise, Brake and Rescue. A choice alone gives limited evidence. Ask for the force or a diagram as well.

| CSV variant | Height (m) | Plane speed (m/s) | Boat start (m) | Boat speed (m/s) | Time (s) | Release (m) | Meeting (m) |
|---|---:|---:|---:|---:|---:|---:|---:|
| 2 | 80 | 18 | 80 | +6 | 4 | 32 | 104 |
| 3 | 45 | 22 | 85 | −2 | 3 | 13 | 79 |
| 4 | 20 | 16 | 74 | +4 | 2 | 50 | 82 |
| 5 | 45 | 24 | 87 | +5 | 3 | 30 | 102 |
| 6 | 80 | 17 | 96 | −3 | 4 | 16 | 84 |
| 7 | 20 | 19 | 69 | −4 | 2 | 23 | 61 |

## How to read the evidence

Each row starts at touchdown. Scrubbing back and replaying the same drop keeps that row. **Try again** creates a fresh attempt at the next touchdown. Use the first row for each variant when comparing independent predictions. A blank confidence or reason means it was skipped.

- `decision` records whether the learner predicted a landing or set a release point. `signed_error_m` is chosen minus ideal. A negative value is to the left. The ±2 m window allows for touch placement.
- `first_reason_timing` records `before` for classroom choices and `after` for free-exploration choices after seeing feedback. Keep them separate. `last_reason` includes revisions and may reflect the hint. The CSV uses English labels in both languages.
- An accurate position with a different reason is worth a conversation. A confident miss can guide the next demonstration. Neither alone establishes a misconception.

## Proposed pilot

No classroom data have been collected. In a first pilot, start with a short anonymous written prediction about a carried object. Alternate which pairs see the two-camera replay first and which start with the shore view alone. Use the same time allowance and prompts. Collect the exit item before giving everyone access to both views. Check a fresh example a week later if practical.

Score the explanation independently of the arithmetic. Award one point each for equal fall time, retained horizontal speed and leading the moving target in the correct direction. Record who attempted each item and any missing answers. Compare first attempts, the number of confident errors and the distribution of explanation scores. If marks improve while explanations stay weak, add a force-diagram step and test again. Do not infer a causal effect from a small convenience sample.

Keep evidence local. The lab requests no names and adds no learner IDs or timestamps. A shared browser can mix attempts across learners. Use separate sessions or export, confirm the file and clear notes between groups. Follow the school's normal consent and retention practices for any study.
