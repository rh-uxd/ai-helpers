# Gap Identification — Detailed Examples

## Scenario: Mobile Performance Dashboard (Continued)

### From extracted claims, identify gaps

**Unsupported claims identified:**

```
UNSUPPORTED CLAIM: "Field engineers need quick access to metrics while on-site"
- Severity: High
- Section: Problem Statement
- Next Steps: User interviews with field engineers; understand current on-site troubleshooting workflows, what information they need, how often they need it, and why returning to office is problematic
- Impact: Foundational to problem validation. Without this, we're building based on internal assumption, not user need.

UNSUPPORTED CLAIM: "Top-5 metrics are sufficient for on-site troubleshooting"
- Severity: High
- Section: Success Criteria
- Next Steps: Task analysis with field engineers during on-site visits; observe what information they consult, in what order, for different troubleshooting scenarios
- Impact: Directly informs information architecture and feature scope. If 8+ metrics are actually needed, the success criteria is wrong.

UNSUPPORTED CLAIM: "2-second load time is acceptable"
- Severity: Medium
- Section: Success Criteria
- Next Steps: Usability testing or comparative testing against current mobile experience; validate what load time feels "fast" vs. "slow" in field context
- Impact: Affects success measurement and performance targets. Can be validated in testing.
```

### Missing Information Identified

```
MISSING: Which specific metrics are most critical for field engineers' troubleshooting workflows?
- Category: User Context & Mental Models
- Severity: High
- Current state: RFE assumes top-5 metrics; doesn't specify which metrics or why these are most useful
- Next Steps: User interviews and task analysis; ask "when you're troubleshooting on-site, which information do you check first? In what order? Why?"
- Impact: Directly informs dashboard layout and metric prioritization. Without this, the "top-5" is an internal guess, not user-validated.

MISSING: What is the current on-site troubleshooting workflow and decision points?
- Category: User Workflows & Scenarios
- Severity: High
- Current state: Problem mentions "30-minute delay" but doesn't describe what engineers do or decide while waiting
- Next Steps: Contextual inquiry or on-site observation; shadow field engineers during troubleshooting to understand workflow, information needs, and decision points
- Impact: Reveals whether mobile dashboard is the right solution or if the problem is elsewhere (e.g., lack of diagnostic tools, unclear metric interpretation).

MISSING: How do different equipment types or failure modes affect metric prioritization?
- Category: User Scenarios & Mental Models
- Severity: Medium
- Current state: RFE assumes all engineers use same metrics; doesn't mention variations
- Next Steps: User interviews across different equipment specialties; understand if sensor failures, power issues, and thermal issues require different metric sets
- Impact: Prevents over-designing for a single scenario. If metric priorities vary by failure type, dashboard needs flexibility.

MISSING: Validation that reduced troubleshooting time translates to customer value
- Category: Success from User Perspective
- Severity: Medium
- Current state: RFE assumes 30-minute delay reduction is valuable; doesn't measure impact
- Next Steps: Determine how troubleshooting speed affects customer SLAs, incident severity, or recovery time. Establish baseline metrics for current workflow speed.
- Impact: Needed to validate success post-launch. Can you measure improvement in MTTR (mean time to repair)?

MISSING: Are there accessibility needs for mobile use in harsh field environments?
- Category: Inclusivity & Access
- Severity: Low
- Current state: No mention of accessibility, one-handed use, glove compatibility, or outdoor visibility
- Next Steps: User testing with field engineers in real environments; check for one-handed use, screen readability in sunlight, accessibility with work gloves
- Impact: Prevents accessibility regressions. Can be validated in design review or prototype testing.
```

---

## Gaps Summary Table

| Gap | Category | Severity | Recommended Research |
|---|---|---|---|
| Which metrics are most critical? | User Context | High | Task analysis with field engineers |
| Current on-site workflow and decisions | User Workflows | High | Contextual inquiry, on-site observation |
| Metric variations by equipment/failure type | User Scenarios | Medium | User interviews across specialties |
| Impact on customer SLAs/MTTR | Success | Medium | Usage analytics, customer support data |
| Accessibility in field environments | Inclusivity | Low | User testing in real conditions, design audit |

**Total Gaps:** 5 (High: 2, Medium: 2, Low: 1)

---

## Research Roadmap

**High-priority research (address before design commitment):**
- Which metrics are most critical for field troubleshooting — Task analysis with field engineers during on-site visits; observe information needs and decision-making
- Current on-site troubleshooting workflow — Contextual inquiry to validate problem scope and workflow

**Medium-priority research (proceed in parallel with design):**
- Metric prioritization variations by equipment type — User interviews across different specialties; validate that one "top-5" covers all scenarios
- Troubleshooting time impact on customer SLAs — Analyze support ticket data, MTTR metrics; establish baseline

**Low-priority research (backlog):**
- Accessibility in field environments — User testing with engineers using the prototype in real conditions; validate one-handed use, glove compatibility, outdoor visibility

---

## Key Principles

### 1. Be Specific
✓ "Which metrics do field engineers consult when troubleshooting a sensor failure?"  
✗ "What do field engineers need?"

### 2. Connect to Impact
✓ "Understanding metric priorities directly informs dashboard layout"  
✗ "It would be nice to know what metrics are important"

### 3. Recommend Concrete Research
✓ "Task analysis with field engineers during on-site troubleshooting"  
✗ "Research field engineer needs"

### 4. Distinguish Severity Correctly
- **High:** Changes understanding of the problem or informs core design decisions
- **Medium:** Strengthens design confidence but doesn't block design
- **Low:** Nice-to-have; can be validated in testing or post-launch

### 5. Use Research Type to Classify
- **Manual:** Needs direct user insight (interviews, observation)
- **Agentic:** Answerable through data or existing documentation

---

## Common Mistakes

**Mistake 1: Flagging tactical details as gaps**  
❌ "What should the dashboard be called?"  
✓ "What mental models do field engineers have for 'dashboard' vs. 'summary' vs. 'report'?"

**Mistake 2: Flagging strategy as research gaps**  
❌ "Is this more important than other work?"  
✓ "Do field engineers perceive this as a high-friction problem?"

**Mistake 3: Over-flagging low-severity items**  
❌ "What terminology do users prefer?" (flag as Medium or Low, not High)  
✓ Reserve High for foundational assumptions that inform core design

**Mistake 4: Vague next steps**  
❌ "Research field engineer workflows"  
✓ "Conduct 1:1 interviews with 5–8 field engineers from different specialties; ask about on-site troubleshooting workflows and information needs"
