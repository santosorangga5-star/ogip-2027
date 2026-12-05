---
name: reverse-engineering
description: Evidence-first software analysis, protocol and file-format inspection, architectural teardown, and clean-room behavior-checked reconstruction for learning, interoperability, and preservation.
---

# Reverse Engineering (Evidence-First Workflow)

Use this skill to analyze how an existing program, file format, protocol, or web/app feature works, document it with verifiable evidence, and—when requested—produce a clean-room, behavior-checked reimplementation.

## 1. Safety, Legal & Privacy Gate

Check these boundaries before inspecting any target:

- **Permitted uses only**: learning, architectural study, documentation, interoperability, legacy format preservation, and clean-room reimplementation of software or files the user owns or is authorized to inspect.
- **Refuse prohibited goals**: do not bypass licensing or DRM, do not extract or redistribute copyrighted assets or proprietary source code, and do not perform vulnerability discovery for exploitation.
- **Untrusted binaries**: never execute untrusted executables directly on the host. Perform static inspection only, or require an isolated container/VM with no network and read-only mounts.
- **Privacy**: tool outputs enter the model context. Redact credentials, API keys, tokens, and personal data before inspecting or summarizing captures and configs.

## 2. Core Principles (Lessons from REA Benchmarks)

1. **Targeted questions beat open-ended exploration**: define one concrete subsystem, feature, format, or protocol to understand before running tools. Broad "analyze everything" passes waste time and tokens.
2. **Lean CLI first, heavy MCP only when needed**: prefer lightweight local CLI inspection (`file`, `strings`, `readelf`/`objdump`/`otool`, `javap`, `asar`, hex/JSON/HAR parsers) before invoking heavy MCP orchestrators (such as `rea-agents` or headless Ghidra). Use full decompilers only when static surface tools cannot answer the question.
3. **Strict evidence discipline**: never guess silently. Every technical claim must carry a confidence tag:
   - **`PROVEN`**: directly observed in an artifact, with exact citation (`file:line`, symbol/function name, byte offset, or command output).
   - **`INFERRED`**: deduced from surrounding behavior or conventions; state the assumption and what would falsify it.
   - **`UNKNOWN`**: not visible from available evidence (e.g., server-side logic, packed/encrypted sections, missing runtime state).

## 3. Step-by-Step Workflow

### Phase 1 — Define Scope & Target
- State the exact question (e.g., "How does feature X serialize its `.foo` file?", "How does the preload bridge pass event Y?").
- Record target version, platform, and SHA-256 hash of inspected files so findings stay reproducible.

### Phase 2 — Surface Triage
Identify the target type and pick the lightest appropriate toolset:

| Target | First-Pass Tools | Deeper Analysis (if needed) |
| --- | --- | --- |
| **Web / Frontend / API** | HAR / network traces, bundle search, prettifier | AST inspection, state/event flow tracing |
| **Electron / Node.js** | `asar list` / `asar extract`, grep IPC channels | Trace renderer → preload → main process |
| **File Formats / DBs** | Magic bytes, hex dump, `sqlite3`, checksum checks | Byte-level struct spec & parser round-trip |
| **Protocols / Hardware** | Captured traffic (PCAP/USB/HID logs), framing diff | State-machine diagram & test vectors |
| **.NET / Java / Android** | `javap`, `ilspycmd`, manifest & resource inspection | JADX, CFR, Apktool |
| **Native Binaries** | `file`, `strings`, `nm`, `objdump`, `readelf`, `otool` | Ghidra (`analyzeHeadless`), IDA/Hopper, or `rea-agents` MCP |

### Phase 3 — Evidence-First Investigation
- Inspect only the slices relevant to the scoped question.
- Keep an evidence log mapping each finding to its source (`path`, `symbol`, `offset`, or `command`).
- Separate **observed facts** from **hypotheses**, and test hypotheses against the target where possible.

### Phase 4 — Specification (Before Writing Code)
Before implementing any parser, bridge, or rebuild, write a concise, implementation-independent spec:
- Data structures, field sizes, endianness, encoding, and invariants.
- Inputs, outputs, error conditions, and edge cases.
- Explicit list of `UNKNOWN` / out-of-scope behaviors.

### Phase 5 — Clean-Room & Behaviour-Checked Rebuild (Optional)
When the user asks to rebuild a feature, parser, or compatible alternative:
- **Implement strictly from the specification**, not by copying decompiled code or original assets.
- **Verify with differential tests**: compare the new implementation's outputs against recorded inputs/outputs, checksums, or golden test vectors from the target.
- Never claim full-app parity from a single verified function; state the exact coverage tested.

## 4. Handoff Format

Present results concisely with:
1. **Scope & Target**: what was inspected (name, version, hash if applicable).
2. **Findings**: grouped clearly, each tagged `PROVEN`, `INFERRED`, or `UNKNOWN` with citations.
3. **Specification / Output**: link to any spec, diagram, or clean-room code produced.
4. **Verification & Limits**: exact tests or checks run, what passed, and what remains unverified.
