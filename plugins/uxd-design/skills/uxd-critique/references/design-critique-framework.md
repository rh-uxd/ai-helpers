# Design Critique Framework

Canonical source for **Presenter Preparation**, **feedback quality** (what good feedback looks like), and optional **I Like / I Wish / What If**.

Stage Focus/Avoid and presenter / reviewer / facilitator role behavior live in [norms.md](norms.md) — do not duplicate them here.

Do **not** paste this file into user-facing critique notes. Use it to collect context and shape findings; emit the scannable critique template from `SKILL.md`.

## Before the Critique

Ask these questions when context is missing. Do not invent answers. Do not run a full critique until they are answered or explicitly deferred.

If the presenter skips prep (or answers only partially) and you still need context to critique well, ask **once more** — short, only the missing items, with why you need them. After that second ask, if they still defer or say continue, proceed without inventing answers.

### Presenter Preparation

1. **State the context**
   - What problem are you solving?
   - Who is the target user?
   - What constraints exist? (Legal rules, brand standards, and technical limits that cannot change — plus any other hard bounds.)

2. **Define the scope**
   - What stage is this work?
   - What feedback do you need?
   - What's out of scope?

3. **Share materials in advance**
   - Design files or prototypes
   - User research findings
   - Business requirements

### Clarifying questions

If context is still thin:
- "What happens when...?"
- "How did you decide...?"
- "What alternatives did you consider?"

## Sharing Feedback

### Do
- Read and scan fully before responding
- Ask clarifying questions (when needed) before hallucinating a response
- Follow up on actions

### Don't
- Defend every decision
- Explain away feedback
- Take it personally
- Ignore patterns in feedback

## Types of Feedback

### Actionable vs. Preferential

**Actionable (Give this)**  
"The contrast ratio on this button is 2.8:1, which fails WCAG AA. Increase the contrast to at least 4.5:1."

**Preferential (Avoid this)**  
"I don't like the blue. Try green instead."

### Specific vs. Vague

**Specific (Give this)**  
"The form has 12 fields. Consider progressive disclosure to reduce cognitive load."

**Vague (Avoid this)**  
"This feels overwhelming."

### The Observation Method

Think **Observation → Impact → Suggestion**, then write it as short plain prose in the critique notes (no labeled fields).

"I notice the CTA is below the fold. This might reduce conversions. Consider testing it above the fold."

**Keep it readable**
- Everyday words. Name the UI you see (“the blue top bar on the AI Agent card”), not abstract labels.
- One idea per finding. Short sentences.
- Mid/early stage: offer options (“What if we…”) rather than sounding like a final verdict.

Also honor presenter **constraints** (see `SKILL.md`) and stage Focus/Avoid in [norms.md](norms.md).

## Optional Feedback Format

Ask whether the user wants **"I Like, I Wish, What If"**. Include that section only if they say yes.

### The "I Like, I Wish, What If" Method

**I Like...** — What's working well  
"I like how the onboarding flow reduces friction."

**I Wish...** — Opportunities for improvement  
"I wish the error states were more helpful."

**What If...** — Ideas to explore  
"What if we added a progress indicator?"
