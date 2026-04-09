"use server"

import { redirect } from "next/navigation"
import { generateQuizOrFlashcard } from "@/lib/ai"

export async function generateContent(formData: FormData) {
  const notes = formData.get("notes") as string
  const mode = formData.get("mode") as "quiz" | "flashcard"

  if (!notes || notes.trim().length < 20) {
    throw new Error("Please provide at least 20 characters of notes.")
  }
  if (mode !== "quiz" && mode !== "flashcard") {
    throw new Error("Invalid mode selected.")
  }

  const result = await generateQuizOrFlashcard(notes, mode, 10)
  const encoded = encodeURIComponent(JSON.stringify(result.data))

  if (mode === "quiz") {
    redirect(`/quiz?data=${encoded}`)
  } else {
    redirect(`/flashcard?data=${encoded}`)
  }
}

export async function extractTextFromFile(formData: FormData): Promise<string> {
  const file = formData.get("file") as File

  if (!file || file.size === 0) {
    throw new Error("No file provided.")
  }

  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)
  const fileName = file.name.toLowerCase()

  if (fileName.endsWith(".txt") || fileName.endsWith(".md")) {
    return buffer.toString("utf-8")
  }

  if (fileName.endsWith(".pdf")) {
    const PDFParser = (await import("pdf2json")).default
    return new Promise((resolve, reject) => {
      const pdfParser = new PDFParser(null, 1)
      pdfParser.on("pdfParser_dataReady", () => {
        // @ts-expect-error getRawTextContent is present on the instance
        resolve(pdfParser.getRawTextContent())
      })
      pdfParser.on("pdfParser_dataError", (err: { parserError: Error }) => {
        reject(err.parserError)
      })
      pdfParser.parseBuffer(buffer)
    })
  }

  if (fileName.endsWith(".docx")) {
    const mammoth = await import("mammoth")
    const result = await mammoth.extractRawText({ buffer })
    return result.value
  }

  throw new Error("Unsupported file type. Please upload a .pdf, .docx, or .txt file.")
}
