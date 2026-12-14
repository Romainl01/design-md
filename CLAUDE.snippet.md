## DESIGN.md

Read DESIGN.md before any visual change, and follow its "How this file is kept" section for every update. A correction on one screen is a rule for the whole product: write it there in the same turn, fix the shared component, say which screens it touched.

A `design-md` lint error is a DESIGN.md rule. Fix it with the token or shared component it names. Disable it only on one line, with the reason in the same comment.

Before calling a screen done, screenshot it and run DESIGN.md's critique: P1 to P8, then the states (longest value, empty, loading, error, offline, dark, largest text, Reduce Motion).
