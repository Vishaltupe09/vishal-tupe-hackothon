"use client"

import { History, User, PlusCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

const MOCK_HISTORY = [
  "Photosynthesis Basics",
  "Quantum Mechanics Intro",
  "French Revolution",
  "React Hooks Guide",
  "Cell Biology 101",
]

export function Sidebar() {
  return (
    <div className="hidden md:flex h-screen w-64 flex-col border-r bg-card/50 backdrop-blur-sm transition-all duration-300">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <div className="size-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
            Q
          </div>
          Quizzy AI
        </Link>
      </div>

      <div className="flex-1 px-4 py-2 overflow-hidden flex flex-col gap-4">
        <Button variant="outline" className="w-full justify-start gap-2 border-dashed">
          <PlusCircle className="size-4" />
          New Generation
        </Button>

        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 px-2 text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            <History className="size-3" />
            History
          </div>
          <ScrollArea className="h-[calc(100vh-280px)]">
            <div className="flex flex-col gap-1 pr-4">
              {MOCK_HISTORY.map((item, i) => (
                <Button
                  key={i}
                  variant="ghost"
                  className="w-full justify-start text-sm font-normal truncate hover:bg-accent/50 group"
                >
                  <span className="truncate">{item}</span>
                </Button>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>

      <div className="p-4 mt-auto">
        <Separator className="mb-4" />
        <Button variant="ghost" className="w-full justify-start gap-3 px-2 h-12">
          <div className="size-8 rounded-full bg-secondary flex items-center justify-center">
            <User className="size-4" />
          </div>
          <div className="flex flex-col items-start overflow-hidden">
            <span className="text-sm font-medium">Guest User</span>
            <span className="text-xs text-muted-foreground truncate w-full">guest@quizzy.ai</span>
          </div>
        </Button>
      </div>
    </div>
  )
}
