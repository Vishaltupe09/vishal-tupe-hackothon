import { Skeleton } from "@/components/ui/skeleton"

export default function LoadingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 space-y-8 animate-in fade-in duration-500">
      <div className="relative size-32">
        <div className="absolute inset-0 rounded-full border-4 border-primary/20 animate-[spin_3s_linear_infinite]" />
        <div className="absolute inset-0 rounded-full border-t-4 border-primary animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="size-16 rounded-2xl bg-primary/10 animate-pulse flex items-center justify-center">
            <span className="text-2xl font-bold text-primary">Q</span>
          </div>
        </div>
      </div>
      
      <div className="w-full max-w-md space-y-4">
        <Skeleton className="h-8 w-3/4 mx-auto rounded-lg" />
        <Skeleton className="h-4 w-1/2 mx-auto rounded-lg" />
        
        <div className="pt-8 space-y-3">
          <Skeleton className="h-20 w-full rounded-2xl" />
          <div className="grid grid-cols-2 gap-3">
            <Skeleton className="h-14 rounded-xl" />
            <Skeleton className="h-14 rounded-xl" />
          </div>
        </div>
      </div>
      
      <p className="text-sm font-medium text-muted-foreground animate-pulse">
        AI is generating your learning content...
      </p>
    </div>
  )
}
