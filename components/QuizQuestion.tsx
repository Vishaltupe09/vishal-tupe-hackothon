"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface QuizQuestionProps {
  question: string
  options: string[]
  onSelect: (index: number) => void
  selectedIndex?: number
}

export function QuizQuestion({ question, options, onSelect, selectedIndex }: QuizQuestionProps) {
  const labels = ["A", "B", "C", "D"]

  return (
    <Card className="w-full max-w-2xl mx-auto border-none shadow-xl bg-card/80 backdrop-blur-md">
      <CardHeader className="pt-8 pb-4">
        <CardTitle className="text-2xl md:text-3xl font-medium leading-tight text-center">
          {question}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {options.map((option, i) => (
            <Button
              key={i}
              variant={selectedIndex === i ? "default" : "outline"}
              className={`h-auto min-h-[100px] flex items-center justify-start gap-4 p-4 text-left transition-all duration-300 ${
                selectedIndex === i 
                  ? "ring-2 ring-primary ring-offset-2 scale-[1.02]" 
                  : "hover:scale-[1.01] hover:bg-accent/50"
              }`}
              onClick={() => onSelect(i)}
            >
              <span className={`flex items-center justify-center size-8 rounded-lg shrink-0 text-sm font-bold ${
                selectedIndex === i ? "bg-primary-foreground text-primary" : "bg-secondary text-secondary-foreground"
              }`}>
                {labels[i]}
              </span>
              <span className="text-base font-medium">{option}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
