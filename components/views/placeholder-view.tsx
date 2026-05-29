import { Construction } from "lucide-react"

interface PlaceholderViewProps {
  title: string
}

export function PlaceholderView({ title }: PlaceholderViewProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-72 text-center gap-4">
      <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center">
        <Construction className="w-7 h-7 text-accent-foreground" />
      </div>
      <div>
        <h2 className="text-base font-semibold text-foreground">{title}</h2>
        <p className="text-sm text-muted-foreground mt-1">Halaman ini sedang dalam pengembangan.</p>
      </div>
    </div>
  )
}
