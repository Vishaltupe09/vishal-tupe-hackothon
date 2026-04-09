import Groq from "groq-sdk"

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
})

export type QuizQuestion = {
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export type Flashcard = {
  front: string
  back: string
}

export type GenerateResult =
  | { mode: "quiz"; data: QuizQuestion[] }
  | { mode: "flashcard"; data: Flashcard[] }

export async function generateQuizOrFlashcard(
  notes: string,
  mode: "quiz" | "flashcard",
  count: number = 10
): Promise<GenerateResult> {
  const systemPrompt =
    mode === "quiz"
      ? `You are a strict JSON-only quiz generation API. 
You MUST respond with ONLY a valid JSON object in this exact format, no other text:
{"items": [{"question": "string", "options": ["A. string", "B. string", "C. string", "D. string"], "correctIndex": number, "explanation": "string"}]}

Rules you MUST follow:
- Generate exactly ${count} high-quality multiple-choice questions based on the provided notes.
- Each question must have exactly 4 options prefixed with "A. ", "B. ", "C. ", "D. ".
- correctIndex must be 0, 1, 2, or 3 (integer, 0-indexed, matching the correct option).
- explanation must be a concise 1-2 sentence explanation of the correct answer.
- Questions must vary in difficulty and cover different aspects of the notes.
- Do NOT include any markdown, code fences, commentary, or extra text. Only output the JSON object.`
      : `You are a strict JSON-only flashcard generation API.
You MUST respond with ONLY a valid JSON object in this exact format, no other text:
{"items": [{"front": "string", "back": "string"}]}

Rules you MUST follow:
- Generate exactly ${count} high-quality flashcards based on the provided notes.
- "front" must be a concise term, concept, or question (max 10 words).
- "back" must be a clear, informative explanation or answer (1-3 sentences).
- Cover the most important concepts from the notes.
- Do NOT include any markdown, code fences, commentary, or extra text. Only output the JSON object.`

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    response_format: { type: "json_object" },
    temperature: 0.4,
    max_tokens: 4096,
    messages: [
      { role: "system", content: systemPrompt },
      {
        role: "user",
        content: `Here are the notes to generate ${mode === "quiz" ? "quiz questions" : "flashcards"} from:\n\n${notes.slice(0, 12000)}`,
      },
    ],
  })

  const raw = completion.choices[0]?.message?.content ?? "{}"
  const parsed = JSON.parse(raw)

  if (!Array.isArray(parsed.items)) {
    throw new Error("Invalid AI response: missing 'items' array")
  }

  if (mode === "quiz") {
    return { mode: "quiz", data: parsed.items as QuizQuestion[] }
  } else {
    return { mode: "flashcard", data: parsed.items as Flashcard[] }
  }
}
