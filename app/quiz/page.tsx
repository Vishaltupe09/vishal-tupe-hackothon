"use client"

import { Suspense, useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { QuizQuestion } from "@/components/QuizQuestion"
import { ChevronLeft, ChevronRight, Zap, Home } from "lucide-react"
import Link from "next/link"
import { Skeleton } from "@/components/ui/skeleton"
import type { QuizQuestion as QuizQuestionType } from "@/lib/ai"

const FALLBACK: QuizQuestionType[] = [
  {
    question: "What is the primary function of the mitochondria in a cell?",
    options: ["A. Protein synthesis", "B. Energy production (ATP)", "C. Waste disposal", "D. DNA replication"],
    correctIndex: 1,
    explanation: "Mitochondria are the powerhouses of the cell, generating ATP through cellular respiration.",
  },
  {
    question: "Which gas do plants absorb during photosynthesis?",
    options: ["A. Oxygen", "B. Nitrogen", "C. Carbon Dioxide", "D. Hydrogen"],
    correctIndex: 2,
    explanation: "Plants absorb CO₂ and use sunlight to convert it into glucose and oxygen.",
  },
  {
    question: "What is the largest organ in the human body?",
    options: ["A. Liver", "B. Brain", "C. Heart", "D. Skin"],
    correctIndex: 3,
    explanation: "The skin is the largest organ, covering the entire body and protecting internal organs.",
  },
]

function QuizContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [questions, setQuestions] = useState<QuizQuestionType[]>(FALLBACK)
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState<number[]>(new Array(FALLBACK.length).fill(-1))

  useEffect(() => {
    const raw = searchParams.get("data")
    if (raw) {
      try {
        const parsed: QuizQuestionType[] = JSON.parse(decodeURIComponent(raw))
        if (Array.isArray(parsed) && parsed.length > 0) {
          setQuestions(parsed)
          setAnswers(new Array(parsed.length).fill(-1))
        }
      } catch {
        // keep fallback
      }
    }
  }, [searchParams])

  const total = questions.length
  const progress = ((currentIdx + 1) / total) * 100

  const handleNext = () => {
    if (currentIdx < total - 1) {
      setCurrentIdx(currentIdx + 1)
    } else {
      const results = questions.map((q, i) => ({
        question: q.question,
        userIndex: answers[i],
        correctIndex: q.correctIndex,
        options: q.options,
        explanation: q.explanation,
        isCorrect: answers[i] === q.correctIndex,
      }))
      router.push(`/results?data=${encodeURIComponent(JSON.stringify(results))}`)
    }
  }

  const handlePrev = () => {
    if (currentIdx > 0) setCurrentIdx(currentIdx - 1)
  }

  const onSelect = (optionIdx: number) => {
    const newAnswers = [...answers]
    newAnswers[currentIdx] = optionIdx
    setAnswers(newAnswers)
  }

  return (
    <div className="min-h-screen bg-background p-6 md:p-12 flex flex-col gap-12 max-w-5xl mx-auto">
      {/* Top Header */}
      <div className="flex items-center gap-6">
        <Link href="/">
          <Button variant="ghost" size="icon" className="rounded-xl shrink-0">
            <Home className="size-4" />
          </Button>
        </Link>
        <div className="flex-1 space-y-2">
          <div className="flex justify-between text-sm font-medium text-muted-foreground">
            <span>Question {currentIdx + 1} of {total}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-3" />
        </div>
        <Link href="/flashcard">
          <Button variant="secondary" className="gap-2 rounded-xl">
            <Zap className="size-4" />
            <span className="hidden md:inline">Switch Flash</span>
          </Button>
        </Link>
      </div>

      {/* Question Area */}
      <div className="flex-1 flex items-center justify-center">
        <QuizQuestion
          question={questions[currentIdx].question}
          options={questions[currentIdx].options}
          selectedIndex={answers[currentIdx]}
          onSelect={onSelect}
        />
      </div>

      {/* Navigation Footer */}
      <div className="flex justify-between items-center gap-4">
        <Button
          variant="ghost"
          size="lg"
          onClick={handlePrev}
          disabled={currentIdx === 0}
          className="rounded-xl gap-2 px-8"
        >
          <ChevronLeft className="size-5" />
          Previous
        </Button>
        <Button
          variant="default"
          size="lg"
          onClick={handleNext}
          className="rounded-xl gap-2 px-10 font-bold"
        >
          {currentIdx === total - 1 ? "Finish" : "Next"}
          {currentIdx < total - 1 && <ChevronRight className="size-5" />}
        </Button>
      </div>
    </div>
  )
}

function QuizSkeleton() {
  return (
    <div className="min-h-screen bg-background p-6 md:p-12 flex flex-col gap-12 max-w-5xl mx-auto">
      <div className="flex items-center gap-6">
        <Skeleton className="size-10 rounded-xl" />
        <Skeleton className="h-3 flex-1 rounded-full" />
        <Skeleton className="h-10 w-32 rounded-xl" />
      </div>
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-2xl space-y-6">
          <Skeleton className="h-24 w-full rounded-3xl" />
          <div className="grid grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-28 rounded-2xl" />)}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function QuizPage() {
  return (
    <Suspense fallback={<QuizSkeleton />}>
      <QuizContent />
    </Suspense>
  )
}
