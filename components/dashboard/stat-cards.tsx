import { TrendingUp, TrendingDown, Users, MessageCircle, Star, Target } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { STAT_CARDS } from "@/lib/data"
import { cn } from "@/lib/utils"

const ICONS = [Users, MessageCircle, Star, Target]

export function StatCards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {STAT_CARDS.map((card, i) => {
        const Icon = ICONS[i]
        const isUp = card.trend === "up"
        return (
          <Card key={card.label} className="border border-border shadow-sm hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center">
                  <Icon className="w-4 h-4 text-accent-foreground" />
                </div>
                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 text-xs font-medium px-1.5 py-0.5 rounded-full",
                    isUp
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                      : "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400"
                  )}
                >
                  {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {Math.abs(card.change)}%
                </span>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground tabular-nums">
                  {card.suffix === "%" ? `${card.value}%` : card.value.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 text-balance">{card.label}</p>
                <p className="text-[10px] text-muted-foreground/60 mt-1">vs kemarin</p>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
