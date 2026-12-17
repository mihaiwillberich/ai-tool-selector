# Release notes

## 1.0.1 (2026-12-14)

- Reject invalid scripted answers with status 2. Previously, a typo could start a prompt or silently change the ranking.
- Support piped quiz responses, retries, early end of input and `--help`.
- Treat malformed and out-of-range shared URL choices as unanswered.
- Document installation from source and how to serve the demo with its modules.

The scoring weights and product data are unchanged.
