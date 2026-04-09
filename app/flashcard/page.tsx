"use client"

import { Suspense, useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Flashcard } from "@/components/Flashcard"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { BrainCircuit, ChevronLeft, ChevronRight, Home } from "lucide-react"
import Link from "next/link"
import type { Flashcard as FlashcardType } from "@/lib/ai"

const FALLBACK: FlashcardType[] = [
  { front: "Mitochondria", back: "The powerhouse of the cell, generating ATP through cellular respiration." },
  { front: "Photosynthesis", back: "Process by which plants convert sunlight, CO₂, and water into glucose and oxygen." },
  { front: "DNA", back: "Deoxyribonucleic acid — the molecule carrying genetic instructions for all living organisms." },
  { front: "Mitosis", back: "Cell division producing two daughter cells with identical chromosomes to the parent." },
  { front: "Osmosis", back: "Movement of water through a semipermeable membrane from low to high solute concentration." },
]

function FlashcardContent() {
  const searchParams = useSearchParams()
  const [cards, setCards] = useState<FlashcardType[]>(FALLBACK)
  const [currentIdx, setCurrentIdx] = useState(0)

  useEffect(() => {
    const raw = searchParams.get("data")
    if (raw) {
      try {
        const parsed: FlashcardType[] = JSON.parse(decodeURIComponent(raw))
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCards(parsed)
          setCurrentIdx(0)
        }
      } catch {
        // keep fallback
      }
    }
  }, [searchParams])

  return (
    <div className="min-h-screen bg-background p-6 md:p-12 flex flex-col gap-12 max-w-5xl mx-auto">
      {/* Top Header & Tabs */}
      <div className="flex flex-col md:flex-row items-center gap-6">
        <Link href="/">
          <Button variant="ghost" size="icon" className="rounded-xl shrink-0">
            <Home className="size-4" />
          </Button>
        </Link>
        <div className="flex-1 flex overflow-x-auto gap-2 pb-2 no-scrollbar">
          {cards.map((_, i) => (
            <Button
              key={i}
              variant={currentIdx === i ? "default" : "outline"}
              className={`min-w-[48px] h-12 rounded-xl transition-all ${
                currentIdx === i ? "scale-110 shadow-lg shadow-primary/20" : ""
              }`}
              onClick={() => setCurrentIdx(i)}
            >
              {i + 1}
            </Button>
          ))}
        </div>
        <Link href="/quiz">
          <Button variant="secondary" className="gap-2 rounded-xl h-12 shrink-0">
            <BrainCircuit className="size-4" />
            Switch Quiz
          </Button>
        </Link>
      </div>

      {/* Card Area */}
      <div className="flex-1 flex items-center justify-center">
        <Flashcard
          key={currentIdx}
          front={cards[currentIdx].front}
          back={cards[currentIdx].back}
        />
      </div>

      {/* Navigation Footer */}
      <div className="flex justify-between items-center gap-4">
        <Button
          variant="ghost"
          size="lg"
          onClick={() => setCurrentIdx(Math.max(0, currentIdx - 1))}
          disabled={currentIdx === 0}
          className="rounded-xl gap-2 px-8"
        >
          <ChevronLeft className="size-5" />
          Previous
        </Button>
        <Button
          variant="outline"
          size="lg"
          onClick={() => setCurrentIdx(Math.min(cards.length - 1, currentIdx + 1))}
          disabled={currentIdx === cards.length - 1}
          className="rounded-xl gap-2 px-10 border-2"
        >
          Next
          <ChevronRight className="size-5" />
        </Button>
      </div>
    </div>
  )
}

function FlashcardSkeleton() {
  return (
    <div className="min-h-screen bg-background p-6 md:p-12 flex flex-col gap-12 max-w-5xl mx-auto">
      <div className="flex items-center gap-6">
        <Skeleton className="size-10 rounded-xl" />
        <div className="flex gap-2 flex-1">
          {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-12 w-12 rounded-xl" />)}
        </div>
        <Skeleton className="h-12 w-32 rounded-xl" />
      </div>
      <div className="flex-1 flex items-center justify-center">
        <Skeleton className="w-full max-w-2xl h-[400px] rounded-3xl" />
      </div>
    </div>
  )
}

export default function FlashcardPage() {
  return (
    <Suspense fallback={<FlashcardSkeleton />}>
      <FlashcardContent />
    </Suspense>
  )
}
