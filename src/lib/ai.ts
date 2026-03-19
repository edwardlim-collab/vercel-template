import { createAnthropic } from "@ai-sdk/anthropic"

// Uses ANTHROPIC_API_KEY env var directly — does not route through Vercel AI Gateway
export const anthropic = createAnthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

// Default model — swap out as needed
export const defaultModel = anthropic("claude-sonnet-4-6")
