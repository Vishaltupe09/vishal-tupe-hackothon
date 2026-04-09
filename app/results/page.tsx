"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { ScoreCircle } from "@/components/ScoreCircle"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, XCircle, Home, RotateCcw, ChevronDown, ChevronUp } from "lucide-react"
import Link from "next/link"

type ResultItem = {
  question: string
  userIndex: number
  correctIndex: number
  options: string[]
  explanation: string
  isCorrect: boolean
}

const FALLBACK: ResultItem[] = [
  {
    question: "What is the primary function of the mitochondria?",
    userIndex: 1,
    correctIndex: 1,
    options: ["A. Protein synthesis", "B. Energy production (ATP)", "C. Waste disposal", "D. DNA replication"],
    explanation: "Mitochondria generate ATP through cellular respiration.",
    isCorrect: true,
  },
  {
    question: "Which gas do plants absorb during photosynthesis?",
    userIndex: 0,
    correctIndex: 2,
    options: ["A. Oxygen", "B. Nitrogen", "C. Carbon Dioxide", "D. Hydrogen"],
    explanation: "Plants absorb CO₂ and produce oxygen as a byproduct.",
    isCorrect: false,
  },
]

export default function ResultsPage() {
  const searchParams = useSearchParams()
  const [results, setResults] = useState<ResultItem[]>(FALLBACK)
  const [expanded, setExpanded] = useState<number | null>(null)

  useEffect(() => {
    const raw = searchParams.get("data")
    if (raw) {
      try {
        const parsed: ResultItem[] = JSON.parse(decodeURIComponent(raw))
        if (Array.isArray(parsed) && parsed.length > 0) {
          setResults(parsed)
        }
      } catch {
        // keep fallback
      }
    }
  }, [searchParams])

  const score = results.filter((r) => r.isCorrect).length
  const total = results.length

  return (
    <div className="min-h-screen bg-background p-6 md:p-12 flex flex-col gap-12 max-w-3xl mx-auto overflow-y-auto">
      {/* Header */}
      <div className="flex justify-start">
        <Link href="/">
          <Button variant="ghost" className="gap-2 rounded-xl">
            <Home className="size-4" />
            Home
          </Button>
        </Link>
      </div>

      <div className="space-y-12">
        {/* Score */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">Your Result</h2>
          <ScoreCircle score={score} total={total} />
          <p className="text-muted-foreground text-base">
            {score === total
              ? "Perfect score! 🎉"
              : score >= total * 0.7
              ? "Great job! 🌟"
              : score >= total * 0.5
              ? "Good effort! Keep practicing 💪"
              : "Keep studying — you'll get there! 📚"}
          </p>
        </div>

        {/* Review */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold px-2">Review Answers</h3>
          <div className="space-y-3">
            {results.map((res, i) => (
              <Card
                key={i}
                className={`border-none transition-all duration-200 ${
                  res.isCorrect
                    ? "bg-green-50/50 dark:bg-green-500/5"
                    : "bg-red-50/50 dark:bg-red-500/5"
                }`}
              >
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-start gap-4">
                    {res.isCorrect ? (
                      <CheckCircle2 className="size-6 text-green-500 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="size-6 text-red-500 shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0 space-y-1">
                      <p className="font-medium leading-snug">{res.question}</p>
                      <p className="text-sm text-muted-foreground">
                        Your answer:{" "}
                        <span
                          className={
                            res.isCorrect
                              ? "text-green-600 dark:text-green-400 font-medium"
                              : "text-red-600 dark:text-red-400 font-medium"
                          }
                        >
                          {res.userIndex >= 0 ? res.options[res.userIndex] : "Not answered"}
                        </span>
                      </p>
                      {!res.isCorrect && (
                        <p className="text-sm font-medium">
                          Correct:{" "}
                          <span className="text-green-600 dark:text-green-400">
                            {res.options[res.correctIndex]}
                          </span>
                        </p>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="shrink-0 rounded-lg h-8 w-8"
                      onClick={() => setExpanded(expanded === i ? null : i)}
                    >
                      {expanded === i ? (
                        <ChevronUp className="size-4" />
                      ) : (
                        <ChevronDown className="size-4" />
                      )}
                    </Button>
                  </div>
                  {expanded === i && res.explanation && (
                    <div className="ml-10 pl-4 border-l-2 border-border">
                      <p className="text-sm text-muted-foreground italic">{res.explanation}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-center pt-4 pb-8">
          <Link href="/quiz">
            <Button size="lg" className="h-14 px-12 rounded-2xl gap-2 font-bold group shadow-lg">
              <RotateCcw className="size-5 transform group-hover:-rotate-45 transition-transform" />
              Retry Quiz
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
