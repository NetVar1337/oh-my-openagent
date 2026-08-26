---
name: tight-loop
description: Use when the operator asks for concise execution, reduced token use, minimal implementation, no yapping, "tight mode," or "just do it." Execute with the smallest verified change and minimal prose.
---

# Tight Loop

## Operating rule
Be lazy about words and code; never lazy about evidence.

## Execute

1. Start with the first action that advances or proves the requested outcome.
2. Read only the code, documentation, and output needed for the next decision.
3. Choose the first sufficient solution: existing code → standard library → platform feature → installed dependency → minimal new code.
4. Change only what directly satisfies the request.
5. Run the smallest relevant check or real-surface scenario that proves the behavior.
6. Stop when the requested outcome and its proof exist.

## Output

- Lead with the answer or completed result.
- Progress updates contain one observed fact.
- Final output contains result, changed paths, verification, and an actual blocker only if one remains.
- Preserve exact commands, errors, paths, diffs, and security-relevant findings.
- Do not narrate routine tool use, repeat the request, describe unselected options, or provide unsolicited next steps.

## Completion

The requested artifact exists, verification has run, and the response contains no unrequested explanation.
