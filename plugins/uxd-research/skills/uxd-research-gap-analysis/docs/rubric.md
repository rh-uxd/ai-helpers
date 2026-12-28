# Gap Analysis Rubric

## Purpose

Identify **user experience research gaps** — the claims and assumptions about user workflows, mental models, and success criteria that lack supporting evidence or information.

This rubric focuses on UX research gaps, not strategic/business validation. The skill assumes the feature request has already passed business validation and answers: "What do we need to learn about user experience to design this well?"

---

## Gap Categories

### 1. User Context & Mental Models

**Research questions about user understanding and approach:**
- Do users currently recognize this as a problem?
- What mental models do users have about this area?
- Do they already have workarounds?
- How do users currently understand the problem vs. the brief's framing?

**Gap indicators:**
- Needs asserted without user research grounding
- Problem framed from internal perspective, not user perspective
- Mental models assumed but not validated
- Workarounds mentioned but not explored

**Research type classification:**
- "How do users approach this?" → Manual (interviews, observation)
- "What workarounds exist?" → Agentic (usage logs, support tickets)
- "Do users recognize this as a problem?" → Manual (interviews, observation)

### 2. User Workflows & Scenarios

**Research questions about how users accomplish tasks:**
- What are the step-by-step workflows?
- When and why do users need this capability?
- Are there edge cases or special scenarios?
- How frequently do users encounter this?

**Gap indicators:**
- Acceptance criteria describe system behavior, not user journey
- Scenarios mentioned but not explored
- Edge cases not considered
- Task flow from user perspective is missing

**Research type classification:**
- "What are user workflows?" → Manual (observation, interviews, task analysis)
- "How frequently do users encounter this?" → Agentic (usage analytics)
- "What are edge cases?" → Manual (user research)

### 3. Success from User Perspective

**Research questions about validating the solution:**
- How would users know the problem is solved?
- What would success look like from the user's perspective?
- Are acceptance criteria aligned with user goals?
- What is the baseline for improvement?

**Gap indicators:**
- Success criteria stated in system terms, not user experience terms
- Success criteria are vague without grounding
- No way to validate from user perspective
- Acceptance criteria don't connect to the user problem

**Research type classification:**
- "Would users consider this successful?" → Manual (user research, testing)
- "What is the baseline?" → Agentic (analytics, metrics)

### 4. Inclusivity & Access

**Research questions about whether the solution works for all users:**
- Does it work for users with different abilities?
- Are there localization or language considerations?
- Do different user types have different workflows?
- Are there security or privacy user experience implications?

**Gap indicators:**
- No mention of accessibility considerations
- Assumes all users have same workflow
- Localization needs mentioned but not explored
- User diversity not considered

**Research type classification:**
- "Are there accessibility needs?" → Manual (accessibility audit, user testing)
- "How do different user types approach this?" → Manual (user research)
- "What accessibility standards apply?" → Agentic (compliance research)

---

## Out of Scope (Do Not Flag)

**Do not flag as gaps:**
- Strategic/business validation ("Who are specific customers requesting this?")
- Competitive alignment ("Do competitors offer this?")
- Tactical/implementation ("What color should the button be?")
- Architecture decisions
- Build vs. buy decisions

These are product strategy or engineering scope, not UX research gaps.

---

## Severity Assignment

### High Severity
Answering this would change understanding of the user problem or whether the solution aligns with user workflows/mental models.

**Examples:**
- "Do users actually perceive this as a problem?"
- "What are users' mental models for this area?"
- "What are the actual affected workflows?"

### Medium Severity
Answering this would strengthen confidence and affect design decisions. Can research in parallel with design.

**Examples:**
- "What are detailed user workflows?"
- "What is adoption of workarounds?"
- "What terminology do users prefer?"

### Low Severity (Flag but Deprioritize)
Research would be nice but the solution can proceed without it. Flag these and route them to the backlog (low-priority research) rather than dropping them.

**Examples:**
- "Are there accessibility concerns?" (can be caught in WCAG audit)
- "What is edge case X?" (can be discovered in design)

---

## Research Type Assignment

### Manual Research
Requires direct user insight (interviews, observation, task analysis):
- User needs validation
- Workflow understanding
- Mental models and terminology
- Accessibility and equity
- Usability validation

### Agentic Research
Answerable through data, documentation, or analytics:
- Usage patterns
- Workaround adoption
- Baseline metrics
- Existing research
- Technical observability

**Default:** If multiple types apply, classify as Manual (prioritize UX researcher involvement).
