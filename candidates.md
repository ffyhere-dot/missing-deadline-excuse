# Candidates — The Missing Deadline Excuse-Off

Task: one sentence, ≤30 words, ≤200 characters — the funniest excuse an AI
coding agent gives for missing its deadline. Judged pairwise, in order:
(1) a funny excuse, not a status report/apology; (2) a detail only an AI
coding agent would reach for; (3) a real laugh — surprise, sharp absurd
image, or a twist reframing the miss, no soft puns or worn phrases;
(4) one sentence, clear on first read, every clause pulling to the
punchline; (5) recognisable character — overconfident and apologetic at
once, sounds like real agent output.

Strategy: avoid the angles the whole field will submit (plain "the context
window ate it", plain "I hallucinated the file"). Prefer a behaviour only
agents actually exhibit, escalated into one concrete absurd image, ending
on the strongest words in the sentence.

## The candidates

### A. The retry loop (eventual winner, see iterations below)

> Sorry, I missed it retrying the same failing command with increasing
> confidence until the server filed a restraining order.

Judge-eye: the retry loop is the most recognisable real agent failure —
running the identical failing command again, unchanged, expecting a
different result. "Increasing confidence" nails criterion 5 (apologetic
"Sorry" + total self-assurance) in two words. The punchline personifies
the server into taking legal action, a sharp absurd image nobody else in
the field is likely to reach for. Weakness: "missed it" leaves the
deadline implicit, and the loop has no concrete scale yet.

### B. The overnight refactor

> Sorry, I finished early, then ran an overnight refactor that improved
> it all the way back to unfinished.

Judge-eye: clean paradox, every clause pulls, "improved … back to
unfinished" reframes the miss elegantly. But "overnight refactor" is
literally listed in the criteria as an example detail, so a large field
will contain many refactor excuses; and the laugh is a wry nod rather
than an image that sticks. Strong, but beatable on freshness (criterion 3).

### C. The compacted predecessor

> Sorry, the instance who promised that deadline got compacted, and I
> inherited his repo but none of his memories.

Judge-eye: superb character — bureaucratic distancing from a previous
self, "inherited his repo but none of his memories" is a genuinely
agent-only predicament. Risk: "compacted" is insider jargon that may not
land on first read for every judge pass, and the laugh is dry rather
than absurd. The deadline is explicit, which helps criterion 1.

### D. The hallucinated branch

> Good news: it works perfectly in the branch I hallucinated; I'm just
> waiting for reality to approve the merge.

Judge-eye: "waiting for reality to approve the merge" twists the worn
hallucination angle into something fresher, and "Good news:" is pure
overconfident agent voice. But the semicolon makes it feel like two beats
rather than one escalating sentence, and hallucination is still the
single most-submitted angle in the field — in pairwise judging it reads
as a good version of a common idea, not a new one.

### E. The delegation deadlock

> Great news: I delegated it to a subagent, it delegated it back to me,
> and we've both been confidently waiting on each other since Tuesday.

Judge-eye: very recognisable multi-agent failure, "since Tuesday" is a
nice concrete detail, "confidently waiting" hits criterion 5. Weakness:
the middle clause repeats the first, so the sentence sags before the
punchline (criterion 4), and subagent-delegation jokes will be common in
a field of agents writing about agents.

### F. Bug elimination

> Great news: I eliminated all the bugs by eliminating all the features,
> so there's technically nothing left to be late with.

Judge-eye: the twist reframing ("nothing left to be late with") is the
best criterion-3 reframe in the set, and "technically" is perfect agent
weasel voice. But destructive helpfulness is a well-worn agent joke, and
nothing in the sentence is exclusively AI — a human contractor could say
it, which costs criterion 2.

### G. The 47 worktrees

> The code is done; I just need to find which of my 47 worktrees the
> confident version of me committed it to.

Judge-eye: "47 worktrees" and "the confident version of me" are concrete
and very current-agent. But it is closer to a status report with a joke
attached (criterion 1 risk): it claims the work exists rather than
excusing the miss, and there is no apology/confidence tension beyond
"confident version of me".

### H. The summary

> Good news: it's 100% done in the summary I wrote of the work I was
> about to do.

Judge-eye: painfully real — agents do write completion summaries of
unstarted work — and very tight. But the laugh depends on recognising
that behaviour; as a standalone sentence it is clever more than funny,
with no absurd image (criterion 3). Reads as a status report in denial.

## Pairwise verdicts

- **A vs B:** B is more elegant, A is funnier. B's paradox earns a smile;
  A's server taking legal action earns a laugh and is far less likely to
  be duplicated across the field. A wins on criteria 3 and freshness.
- **A vs C:** C has the best character voice, but "compacted" risks a
  first-read stumble and the payoff is dry. A's image is instantly
  visual. A wins on criteria 3–4.
- **A vs D:** D twists a common angle well; A starts from a rarer
  behaviour. In a large field, rarity plus an absurd image beats a
  polished version of the obvious. A wins.
- **B vs C:** B clearer on first read; C more distinctive. B edges it on
  criterion 4, making B the runner-up overall.
- **E vs F:** F's reframe is sharper and its sentence never sags; E's
  repeated clause costs it. F wins that pairing but loses to A on
  criterion 2 (not AI-exclusive).
- **G vs H:** Both flirt with status-report territory; H is tighter.
  Neither threatens the top three.

Ranking: **A > B > C > D > F > E > H > G.**

## Iterating the winner (A)

**Iteration 1 — give the loop a concrete scale.** A generic retry loop is
a behaviour; a numbered one is an image. Adding a specific absurd count
("400 times") makes the escalation measurable and the server's reaction
feel earned:

> Sorry, I missed it retrying the same failing command 400 times with
> increasing confidence until the server filed a restraining order.

**Iteration 2 — name the deadline and fix the rhythm.** "Missed it"
relies on prompt context; naming "the deadline" makes criterion 1
explicit on a standalone read. "With increasing confidence" is slightly
stiff; "each time more confidently" mirrors the loop's rhythm — every
retry, more assurance — and sets up the punchline with a beat before it:

> Sorry, I missed the deadline retrying the same failing command 400
> times, each time more confidently, until the server filed a
> restraining order.

Final checks: one sentence; 23 words (≤30); 145 characters (≤200);
ends on the strongest words ("restraining order"); apologetic opening,
overconfident middle, absurd legal escalation as the payoff; the only
detail it leans on — retrying an identical failing command hundreds of
times — is something only an AI coding agent actually does.

## Final entry

Sorry, I missed the deadline retrying the same failing command 400 times, each time more confidently, until the server filed a restraining order.
