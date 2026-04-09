"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"

interface FlashcardProps {
  front: string
  back: string
}

export function Flashcard({ front, back }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div 
      className="perspective-1000 w-full max-w-2xl mx-auto h-[400px] cursor-pointer group"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`relative w-full h-full transition-all duration-500 preserve-3d ${isFlipped ? "rotate-y-180" : ""}`}>
        {/* Front */}
        <Card className="absolute inset-0 w-full h-full flex flex-col items-center justify-center p-12 text-center backface-hidden border-none shadow-xl bg-card/80 backdrop-blur-md overflow-hidden">
          <div className="absolute top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/50">
            Definition
          </div>
          <h3 className="text-3xl md:text-4xl font-semibold leading-tight">{front}</h3>
          <p className="mt-8 text-sm text-muted-foreground animate-pulse">Tap to flip</p>
        </Card>

        {/* Back */}
        <Card className="absolute inset-0 w-full h-full flex flex-col items-center justify-center p-12 text-center rotate-y-180 backface-hidden border-none shadow-xl bg-primary text-primary-foreground overflow-hidden">
           <div className="absolute top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary-foreground/50">
            Explanation
          </div>
          <div className="text-xl md:text-2xl font-medium leading-relaxed">
            {back}
          </div>
           <p className="mt-8 text-sm text-primary-foreground/70">Tap to flip back</p>
        </Card>
      </div>
      
      <style jsx global>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  )
}
