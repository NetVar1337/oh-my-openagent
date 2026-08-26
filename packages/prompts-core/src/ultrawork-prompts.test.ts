import { describe, expect, test } from "bun:test"
import { readFileSync } from "node:fs"
import { codexUltraworkPromptVariants, ultraworkPromptVariants } from "./index"

describe("ultrawork prompt variants", () => {
  test("#given package surface #when inspected #then OpenCode and Codex ultrawork variants are exported", () => {
    // given
    const codexPromptPath = "packages/prompts-core/prompts/ultrawork/codex.md"

    // when
    const ultraworkVariantNames = Object.keys(ultraworkPromptVariants)
    const codexVariant = codexUltraworkPromptVariants.codex

    // then
    expect(ultraworkVariantNames).toEqual(["planner", "gpt", "gemini", "glm", "default"])
    expect(codexVariant.kind).toBe("bundled")
    expect(codexVariant.filePath).toBe(codexPromptPath)
    expect(codexVariant.content).toBe(readFileSync(codexPromptPath, "utf8"))
  })

  test("#given GLM ultrawork prompt #when loaded #then it uses the compact tight-execution contract", () => {
    const glmPrompt = ultraworkPromptVariants.glm.content

    expect(glmPrompt).toContain("## TIGHT EXECUTION")
    expect(glmPrompt).toContain("Completion: at most four bullets: result, changed paths, verification, blocker.")
    expect(glmPrompt).not.toContain("ULTRAWORK MODE ENABLED!")
  })
})
