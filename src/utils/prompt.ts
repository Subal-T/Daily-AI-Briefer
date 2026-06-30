/**
 * Generates the structured prompt for a given topic to be sent to Gemini.
 */
export function generateBriefPrompt(topic: string): string {
  return `You are an educational AI assistant.

Generate ONLY valid JSON.

Structure:

{
"title":"",
"keyPoints":[
"",
"",
""
],
"insight":"",
"actionStep":""
}

Topic:
${topic}

Rules:

Return ONLY JSON.

Title under 8 words.

Exactly 3 key points.

Each key point under 18 words.

Insight under 30 words.

Action Step under 25 words.

No markdown.

No explanation.

No code fences.`;
}
