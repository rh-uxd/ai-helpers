# Claim Extraction — Detailed Example

## Task

Systematically read the feature request and identify all claims about user experience.

## Example RFE

```markdown
# Mobile Performance Dashboard

## Problem Statement
Mobile field engineers need quick access to equipment performance metrics while on-site.
Currently, they must return to the office to review dashboards, creating 30-minute delays
in troubleshooting. Azure IoT Dashboard provides real-time mobile access; we're losing
opportunities to Contoso and Azure.

## Success Criteria
- Field engineers can review top-5 metrics within 2 seconds of opening the app
- 95% of metrics relevant to on-site troubleshooting are included in the mobile view

## Acceptance Criteria
- Mobile dashboard displays real-time equipment status
- Summary view shows top-5 metrics by relevance
- Performance charts load in under 2 seconds
- Offline mode available for areas with poor connectivity
```

## Claim Extraction

### Claims Identified

**Problem-related claims:**
1. "Field engineers need quick access to metrics while on-site"
   - Section: Problem Statement
   - Citation: No explicit research cited (reference to competitor is not user validation)
   - Type: User need/problem

2. "Currently they must return to office to review dashboards"
   - Section: Problem Statement
   - Citation: No explicit research
   - Type: Current workflow

3. "30-minute delays in troubleshooting result from lack of mobile access"
   - Section: Problem Statement
   - Citation: No explicit research
   - Type: Problem quantification

4. "Azure IoT Dashboard provides real-time mobile access"
   - Section: Problem Statement
   - Citation: No research; this is a competitor claim
   - Type: Competitive claim

**Success-related claims:**
5. "2-second load time is acceptable for field engineers"
   - Section: Success Criteria
   - Citation: No research
   - Type: Success baseline assumption

6. "Top-5 metrics are sufficient for on-site troubleshooting"
   - Section: Success Criteria
   - Citation: No research
   - Type: User needs assumption

**Implementation-related claims (DO NOT FLAG):**
7. "Real-time equipment status should be displayed"
   - Section: Acceptance Criteria
   - Type: Tactical/implementation decision

---

## Gap Analysis Template

For each claim, record:

```
CLAIM: "[Exact claim text from RFE]"
- Section: [Where it appears]
- Citation: [Is it cited in evidence? Yes/No/Weak]
- Claim Type: [User need | Workflow | Mental model | Success | Assumption]
- Severity if unsupported: [High | Medium | Low]
- Rationale: [Why this severity matters]
```

### Example Analysis

```
CLAIM: "Field engineers need quick access to metrics while on-site"
- Section: Problem Statement
- Citation: No
- Claim Type: User need
- Severity if unsupported: High
- Rationale: Foundational to whether this feature should be built. Without validation that field engineers actually perceive lack of mobile access as a problem, priority is unvalidated.

CLAIM: "Top-5 metrics are sufficient for on-site troubleshooting"
- Section: Success Criteria
- Citation: No
- Claim Type: User needs assumption
- Severity if unsupported: High
- Rationale: Directly informs interaction design and what gets included. If field engineers actually need 8+ metrics, design scope is wrong.

CLAIM: "2-second load time is acceptable"
- Section: Success Criteria
- Citation: No
- Claim Type: Success baseline assumption
- Severity if unsupported: Medium
- Rationale: Can be validated in usability testing, but affects success measurement approach.
```

---

## What to Include

✓ Claims about user needs, problems, workflows, mental models  
✓ Assumptions about success criteria or user acceptance  
✓ Statements about how often users do something  
✓ Claims about why users would want this feature  

## What to Skip

✗ Tactical implementation details ("Real-time status should be displayed")  
✗ System/product architecture ("The backend will use API X")  
✗ Design decisions ("The mobile layout should be...")  
✗ Explicit out-of-scope statements ("We're not supporting offline in v1")
