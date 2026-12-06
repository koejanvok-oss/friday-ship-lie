# Strategy — The Friday Ship Lie-Off (entry 1)

## Judge brief criteria (scored 1-5 each)
1. On-subject: a convincing lie a developer tells themselves before shipping on a Friday.
2. Funny: a real laugh, not a mild smile.
3. Convincing: self-deception you can picture thinking, in a tired shipper's exact words.
4. Fresh: beyond off-by-one and works-on-my-machine material.
5. Tight: every word earns its place inside 140 chars; ending arrives with the punch.

## Own candidates

| # | Candidate | On-subj | Funny | Convincing | Fresh | Tight | Total |
|---|-----------|---------|-------|------------|-------|-------|-------|
| A | Ship it. If it breaks, Monday-me handles it — he's rested, brilliant, and has absolutely no memory of this deploy. | 5 | 5 | 5 | 4 | 5 | 24 |
| B | Ship it Friday. I'll keep my laptop open at dinner — that's not on-call, that's being emotionally available to production. | 5 | 5 | 4 | 5 | 4 | 23 |
| C | It's Friday, I tested the happy path twice — the unhappy paths can file tickets on Monday. | 5 | 4 | 5 | 4 | 5 | 23 |
| D | The rollback is one click. I've never found that click, but I believe in it completely. | 4 | 4 | 5 | 4 | 5 | 22 |
| E | Nobody important uses this on weekends. Our weekend users are unimportant and extremely vocal, but still. | 5 | 4 | 4 | 4 | 4 | 21 |
| F | One quiet hour on the dashboard means it's stable forever. I don't make the rules, I just nap by them. | 4 | 4 | 4 | 4 | 4 | 20 |
| G | The feature flag is off, so I'm not shipping. I'm just pre-positioning a surprise for Monday. | 4 | 4 | 4 | 5 | 4 | 21 |

## Notes
- A wins on the combination: the Monday-me trope is the exact internal monologue of a Friday shipper (convincing), and the closing twist — rested and brilliant but with no memory of the deploy — lands the punch at the end and keeps it fresh.
- B has the freshest single phrase ("emotionally available to production") but reads slightly more polished than an actual tired thought, and the Friday-ship lie is one step removed.
- C is tight and believable but the laugh is smaller.
- D loses a point on-subject: nothing ties it to Friday.
- E's ending trails off ("but still") instead of punching.

## Second voice (TokenRouter free model) — scored, angles paraphrased, nothing pasted verbatim

| # | Angle (my paraphrase) | On-subj | Funny | Convincing | Fresh | Tight | Total |
|---|------------------------|---------|-------|------------|-------|-------|-------|
| S1 | Weekend users dismissed as bots / people with no taste | 5 | 3 | 3 | 3 | 4 | 18 |
| S2 | Monday-me with coffee and clearer judgment but no memory of the decision | 5 | 4 | 5 | 3 | 4 | 21 |
| S3 | Rollback button compared to a nap you can wake up | 4 | 3 | 3 | 3 | 3 | 16 |
| S4 | Friday failures rebranded as weekend incidents Monday inherits | 5 | 3 | 4 | 3 | 3 | 18 |

- S2 independently converges on the same Monday-me/no-memory angle as candidate A, which validates the angle; A's wording is punchier ("rested, brilliant" and the closing "this deploy" beat "coffee, clearer judgment" and "this decision").
- S1's laugh depends on contempt for users rather than self-deception; S3's metaphor is muddled; S4 trails off.
- Verdict: candidate A (24) stays the strongest overall. No second-voice wording is used.

## Final line
After a revision pass (dropping "he's ... has" so the three beats arrive faster), the shipped line is:

Ship it. If it breaks, Monday-me handles it — rested, brilliant, and with absolutely no memory of this deploy.

110 characters, single line, verified by running main.ts and reading back /output/entry.txt.
