"use client"

import { useState, useRef, useTransition } from "react"
import { Sidebar } from "@/components/Sidebar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  ArrowRight,
  Upload,
  BrainCircuit,
  Layers,
  Sparkles,
  FileText,
  Loader2,
  X,
} from "lucide-react"
import { generateContent, extractTextFromFile } from "@/app/actions"

export default function HomePage() {
  const [quizSize] = useState("10")
  const [mode, setMode] = useState<"quiz" | "flashcard">("quiz")
  const [notes, setNotes] = useState("")
  const [fileName, setFileName] = useState<string | null>(null)
  const [fileError, setFileError] = useState<string | null>(null)

  const [isExtracting, startExtraction] = useTransition()
  const [isGenerating, startGeneration] = useTransition()

  const fileInputRef = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const isPending = isExtracting || isGenerating

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setFileError(null)
    const allowed = [".pdf", ".docx", ".txt", ".md"]
    const ext = "." + file.name.split(".").pop()?.toLowerCase()
    if (!allowed.includes(ext)) {
      setFileError("Unsupported file. Use .pdf, .docx, .txt, or .md")
      return
    }

    const fd = new FormData()
    fd.append("file", file)

    startExtraction(async () => {
      try {
        const text = await extractTextFromFile(fd)
        setNotes(text)
        setFileName(file.name)
      } catch (err: unknown) {
        setFileError(err instanceof Error ? err.message : "Failed to extract text from file.")
        setFileName(null)
      }
    })
  }

  function clearFile() {
    setFileName(null)
    setNotes("")
    setFileError(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!notes.trim() || notes.trim().length < 20) return

    const fd = new FormData(formRef.current!)
    fd.set("notes", notes)
    fd.set("mode", mode)

    startGeneration(async () => {
      await generateContent(fd)
    })
  }

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar />

      <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-[-10%] right-[-10%] size-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-10%] size-96 bg-primary/5 rounded-full blur-3xl" />

        <div className="w-full max-w-3xl space-y-12 relative z-10 text-center">
          {/* Hero */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
              Quizzy AI
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-light flex items-center justify-center gap-2">
              Learn any topic with fun <Sparkles className="size-5 text-yellow-500" />
            </p>
          </div>

          {/* Card */}
          <Card className="border-none shadow-2xl bg-card/50 backdrop-blur-xl p-2 rounded-3xl">
            <CardContent className="p-6 md:p-10 space-y-8">
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
                {/* Input area */}
                <div className="relative group space-y-3">
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-primary/10 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200 pointer-events-none" />

                  <div className="relative border-2 border-dashed border-border rounded-2xl p-4 bg-background/50 transition-all duration-300 group-hover:border-primary/50 space-y-4">
                    {/* Textarea */}
                    <Textarea
                      name="notes"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Paste your notes, lecture content, or any text here..."
                      className="min-h-[160px] resize-none border-none bg-transparent shadow-none focus-visible:ring-0 text-base placeholder:text-muted-foreground/60 p-2"
                      disabled={isPending}
                    />

                    {/* File upload row */}
                    <div className="flex items-center justify-between border-t border-border/50 pt-3 gap-3">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        {isExtracting ? (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Loader2 className="size-4 animate-spin" />
                            Extracting text...
                          </div>
                        ) : fileName ? (
                          <div className="flex items-center gap-2 text-sm text-primary min-w-0">
                            <FileText className="size-4 shrink-0" />
                            <span className="truncate font-medium">{fileName}</span>
                            <button
                              type="button"
                              onClick={clearFile}
                              className="shrink-0 text-muted-foreground hover:text-destructive transition-colors"
                              aria-label="Remove file"
                            >
                              <X className="size-4" />
                            </button>
                          </div>
                        ) : (
                          <p className="text-xs text-muted-foreground">
                            Supports .pdf, .docx, .txt — Max 10MB
                          </p>
                        )}

                        {fileError && (
                          <p className="text-xs text-destructive truncate">{fileError}</p>
                        )}
                      </div>

                      <div>
                        <input
                          ref={fileInputRef}
                          type="file"
                          id="file-upload"
                          accept=".pdf,.docx,.txt,.md"
                          className="hidden"
                          onChange={handleFileChange}
                          disabled={isPending}
                        />
                        <Label
                          htmlFor="file-upload"
                          className={`inline-flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-xl bg-secondary text-secondary-foreground transition-colors hover:bg-secondary/80 select-none ${
                            isPending ? "opacity-50 cursor-not-allowed pointer-events-none" : "cursor-pointer"
                          }`}
                        >
                          <Upload className="size-4" />
                          Upload File
                        </Label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mode selection */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Button
                    type="button"
                    variant={mode === "quiz" ? "default" : "outline"}
                    className={`h-24 text-lg gap-3 rounded-2xl border-2 transition-all duration-300 ${
                      mode === "quiz"
                        ? "border-primary shadow-lg shadow-primary/20"
                        : "hover:border-primary/50"
                    }`}
                    onClick={() => setMode("quiz")}
                    disabled={isPending}
                  >
                    <BrainCircuit className="size-6" />
                    Quiz
                  </Button>
                  <Button
                    type="button"
                    variant={mode === "flashcard" ? "default" : "outline"}
                    className={`h-24 text-lg gap-3 rounded-2xl border-2 transition-all duration-300 ${
                      mode === "flashcard"
                        ? "border-primary shadow-lg shadow-primary/20"
                        : "hover:border-primary/50"
                    }`}
                    onClick={() => setMode("flashcard")}
                    disabled={isPending}
                  >
                    <Layers className="size-6" />
                    Flash card
                  </Button>
                </div>

                {/* Footer: quiz size + generate */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-4">
                  <div className="flex flex-col gap-3 w-full md:w-auto">
                    <Label className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                      Questions
                    </Label>
                    <div className="flex gap-2">
                      {["8", "10", "12"].map((size) => (
                        <Button
                          key={size}
                          type="button"
                          variant={quizSize === size ? "secondary" : "ghost"}
                          className={`w-12 h-12 rounded-xl border transition-all ${
                            quizSize === size
                              ? "border-primary bg-secondary"
                              : "border-transparent opacity-50"
                          }`}
                          disabled
                        >
                          {size}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isPending || notes.trim().length < 20}
                    className="w-full md:w-auto h-16 px-10 rounded-2xl text-xl font-bold group disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="mr-2 size-5 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        Generate
                        <ArrowRight className="ml-2 size-6 transform group-hover:translate-x-2 transition-transform" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
