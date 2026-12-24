# Reconcile | local tool v1

One calculation, two consumers: the public fictional walkthrough and a local command for supervised integrations. No provider account, listener, model or service credentials. Node 24. Run at the site repo root:

```sh
npm run reconcile:summary --silent < apps/reconcile/fixtures/placements.json
```

For a process integration invoke `node apps/reconcile/summary.mjs` directly using a fixed executable and arguments, no shell. The caller supplies a UTF-8 JSON document on standard input (maximum 1 MiB), closes it and reads a single JSON object on stdout. No filename or URL arguments. Exit 0 means comparison finished, not that records agree. Invalid input returns exit 1 and a static error without reflecting content.

- **Input** [example](fixtures/placements.json): exactly `schema: "visiblegap.mapped-rows.v1"`, `left` and `right`. Each side is a nonempty array of objects with a string `key` and a nonempty `values` array of strings. Every row must have the same number of values, in the same confirmed field order. A trusted local caller maps the rows, not a language model. No silent field selection.
- **Match**: whitespace-only keys are missing; other keys compare as exact text. Repeated keys on either side make the whole group ambiguous. No cartesian joins, guessing or selecting a winner. Only unique pairs are compared. Local evidence uses one-based record positions and differing value positions.
- **Output**: `schema: "visiblegap.comparison.v1"`, `matchRule: "exact_unique_nonblank_text"`, `hasExceptions` and fixed nonnegative integer `counts`. For each side, rows = unchangedPairs + changedPairs + that side's only, ambiguous and missingKey rows. ambiguousGroups counts distinct repeated keys, **not** records. The fixture yields one unchanged pair, one left-only record and one right missing key. No field names, values, row references or free-text instructions leave the command.
- **Use**: a briefing can say how many records need review. It cannot determine why a source is incomplete, invent a reference, authorize a payment, or trigger changes. If counts do not balance, reject the report. Keep a human-readable path alongside any integration.
- **Trust**: use synthetic inputs for evaluation. The command reads the raw mapped rows locally. If an AI host supplies the rows, that host already sees them. Do not feed files to an agent or put data into command lines, telemetry or transcripts. For future authorized work keep the trusted file reader outside the model and release only explicitly approved summaries. Even counts may be commercially sensitive.

## Later adapters, not implemented

Prefer a reviewed local export first. If a buyer can name the authorized host and workflow, an MCP adapter could expose one read-only `get_comparison_summary` tool for an already selected run. Only an opaque, bound run reference is input. No arbitrary file reading, messaging or writes. Validate input/output schemas, check the caller and approval every time and support revocation. See [MCP tools](https://modelcontextprotocol.io/specification/latest/server/tools).

If a separate application needs server access, describe an equivalent read operation in [OpenAPI](https://spec.openapis.org/oas/latest.html) before deploying. Require separate customer authorization and isolation, short-lived access, purpose limits, audit without contents, expiry/deletion, quotas and tests denying cross-customer reads, stale grants and replay. Do not use employee Supabase auth for customers. A local-only browser run is not remotely readable unless the user explicitly shares a result. Do not build both adapters on speculation.
