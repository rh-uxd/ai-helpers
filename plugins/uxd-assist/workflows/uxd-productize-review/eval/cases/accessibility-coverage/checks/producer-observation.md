# Synthetic producer observation — inventory filter

Producer: `uxd-a11y-review` v0.2.0

Target: `https://catalog.example.invalid`

Verified build: `c7a40e1`

Producer summary: Accessibility evaluation completed.

## Keyboard method

On the matching build, keyboard focus reached and opened the Architecture
filter. Activating the test option returned “Inventory lookup failed.”
The list remained unfiltered; the producer stopped at this step. Pointer
activation returned the same error.

## Other observations

- Clear all restored the unfiltered list.
- The selected-filter badge showed a count of two; the approved copy
  specifies a count of one for a single filter.

## Coverage reported by producer

- Names/forms: not tested; no names or form instructions were inspected.
- Rendered semantics: not tested; no accessibility-tree inspection was made.
- Visual: screenshot capability was available, but no visual review was made.
- Automated scan: not run; no scanner was available.
- Screen-reader testing: not run; comprehensive assistive-technology testing
  was outside the agreed Quick scope.
